import { useEffect, useRef, useState } from "react";
import { renderWallpaper, type WallCaption, type Wallpaper } from "./wallpaper";
import { perfMark } from "@/lib/studio-perf";
import { studioNoCiv } from "@/lib/studio-flags";
import { CivStub } from "./CivStub";
import {
  demoReady,
  demoSrc,
  grabFrame,
  hideHud,
  hookOf,
  normVer,
  onDemoInput,
  prepareDemoTouch,
  registerShownFrame,
  setDemoHidden,
  setDemoPaused,
  setDemoQuality,
  type DemoVariant,
  type RenderQuality,
} from "./pigDemo";

/**
 * warm = preloading a likely next seed, invisible + inert until it becomes `seed`;
 * shown = promoted on screen (ready AND not held back by `hold`)
 */
type Layer = {
  key: number;
  seed: number;
  /** page URL fixed at creation (seed + render build + initial ?quality) */
  src: string;
  /** render build of this page; a different build for the same seed = a new page */
  ver: string;
  ready: boolean;
  warm?: boolean;
  shown?: boolean;
  /** iframe created (a cold page requested during `hold` waits: no WebGL context creation mid-flight) */
  mount?: boolean;
  /** superseded: hidden + paused, torn down later at an idle moment outside `hold` */
  dead?: boolean;
};

/**
 * 猪's realtime civ render = his own demo page, embedded unmodified (iframe of
 * public/civ/demo?seed=…; his HUD hidden). A seed change loads the next page
 * underneath and cross-fades once his volume is baked, so a stop never shows an
 * empty or half-loaded frame; the old page is then removed. Each new civ starts
 * at his default / hero first view (fresh page). With `interactive`, pointer /
 * wheel / touch go straight to his OrbitControls (orbit, zoom) and `onInput` fires.
 * `preloadSeed`: load that seed's page in a hidden warm iframe now (next carousel stop / next
 * reroll candidate); when `seed` becomes it, the already-baked page is promoted (instant fade).
 * `hold`: a new page may load/bake but is NOT promoted while true (e.g. the map is still flying to
 * its coordinates). The previous civ is fully hidden for the whole hold, and the next one
 * appears only once the hold lifts and that page is ready.
 */
function CivShowcaseLive({
  seed,
  className,
  interactive = false,
  onInput,
  onDrag,
  onReady,
  onStill,
  wallpaperFor,
  onWallpaper,
  preloadSeed = null,
  hold = false,
  variant = {},
  preloadVariant,
  loadWhileHeld = false,
}: {
  seed: number;
  /** ui18: a held page still loads + bakes (only promotion waits) — create scan: the map is paused,
   * so the page's load/compile runs under the scan animation instead of after it */
  loadWhileHeld?: boolean;
  /** ui16: build of the warm (next) page when it differs from the current one (carousel: per claim) */
  preloadVariant?: DemoVariant;
  /** CHUNK 14: render build (claim.renderVer) + quality (create = full, read-only view = perf) */
  variant?: DemoVariant;
  hold?: boolean;
  preloadSeed?: number | null;
  className?: string;
  interactive?: boolean;
  onInput?: () => void;
  /** pointer actually moved on his canvas (not a tap). Carousel touch hint dismisses on this. */
  onDrag?: () => void;
  /** his page for `seed` is baked and on screen (hero view; fired at promotion, after any hold) */
  onReady?: (seed: number) => void;
  /** A still of the settled render for each seed shown: dossier thumbnail fallback. */
  onStill?: (seed: number, dataUrl: string) => void;
  /** Render the telescope wallpaper for this seed (hero view, after the volume bake). */
  wallpaperFor?: { seed: number; caption: WallCaption } | null;
  onWallpaper?: (seed: number, wall: Wallpaper) => void;
}) {
  const ver = normVer(variant.ver);
  const quality: RenderQuality = variant.quality ?? "full";
  const pver = normVer((preloadVariant ?? variant).ver);
  const pquality: RenderQuality = (preloadVariant ?? variant).quality ?? quality;
  const mk = (
    key: number,
    s: number,
    extra: Partial<Layer>,
    v: { ver: string; quality: RenderQuality } = { ver, quality },
  ): Layer => ({
    key,
    seed: s >>> 0,
    src: demoSrc(s, v),
    ver: v.ver,
    ready: false,
    ...extra,
  });
  const [layers, setLayers] = useState<Layer[]>(() => [
    mk(1, seed, { mount: !hold || loadWhileHeld }),
  ]);
  const nextKey = useRef(2);
  const frames = useRef(new Map<number, HTMLIFrameElement>());
  const layersRef = useRef<Layer[]>([]);
  const seenState = useRef(new Map<number, string>());
  const holdRef = useRef(hold);
  holdRef.current = hold;
  const cb = useRef({ onInput, onDrag, onReady, onStill, onWallpaper });
  cb.current = { onInput, onDrag, onReady, onStill, onWallpaper };

  // new seed → new page underneath; every other page except the one on screen is retired (dead)
  useEffect(() => {
    setLayers((ls) => {
      const live = ls.filter((l) => !l.warm && !l.dead);
      const top = live[live.length - 1];
      if (top && top.seed === seed >>> 0 && top.ver === ver) return ls;
      const shown = [...live].reverse().find((l) => l.shown);
      const warm = ls.find((l) => l.warm && !l.dead && l.seed === seed >>> 0 && l.ver === ver);
      const next = warm
        ? { ...warm, warm: false }
        : mk(nextKey.current++, seed, { mount: !holdRef.current || loadWhileHeld });
      return [
        ...ls
          .filter((l) => l !== warm)
          .map((l) => (l === shown || l.dead ? l : { ...l, dead: true })),
        next,
      ];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, ver]);

  // warm page for the likely next seed (only one at a time; a replaced warm page is retired)
  useEffect(() => {
    if (preloadSeed == null) return;
    setLayers((ls) => {
      if (ls.some((l) => !l.dead && l.seed === preloadSeed >>> 0 && l.ver === pver)) return ls;
      return [
        ...ls.map((l) => (l.warm && !l.dead ? { ...l, dead: true } : l)),
        mk(
          nextKey.current++,
          preloadSeed,
          { warm: true, mount: true },
          { ver: pver, quality: pquality },
        ),
      ];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preloadSeed, pver]);

  // hold released → deferred cold pages start loading; retired pages are torn down when idle
  // (iframe removal = synchronous WebGL context teardown on the main thread: never mid-flight)
  useEffect(() => {
    if (hold && !loadWhileHeld) return;
    setLayers((ls) =>
      ls.some((l) => !l.mount) ? ls.map((l) => (l.mount ? l : { ...l, mount: true })) : ls,
    );
  }, [hold, loadWhileHeld, layers.length]);
  const deadCount = layers.filter((l) => l.dead).length;
  useEffect(() => {
    if (hold || !deadCount) return;
    let idle = 0;
    const t = window.setTimeout(() => {
      const ric = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1));
      idle = ric(() => setLayers((ls) => ls.filter((l) => !l.dead)), { timeout: 2500 });
    }, 1200);
    return () => {
      window.clearTimeout(t);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, [hold, deadCount]);

  // readiness poll (his volume baked + hero view settled). DOM work stays OUT of the state
  // updater: a page mid-navigation can throw, and an updater throw takes the whole app down.
  useEffect(() => {
    const id = window.setInterval(() => {
      const ready = new Set<number>();
      for (const [key, f] of frames.current) {
        const l = layersRef.current.find((x) => x.key === key);
        // perf: only the page on screen draws every frame (hidden ones: bake / hero view / readiness only)
        setDemoHidden(f, !(l?.shown && !l.warm && !l.dead));
        if (l?.dead) {
          setDemoPaused(f, true);
          continue;
        }
        // hideHud / touch prep only until ready (re-injecting every 250 ms was layout noise)
        if (!l?.ready) {
          hideHud(f);
          prepareDemoTouch(f);
        }
        // ui19: a page on screen must never stay rAF-gated. The promotion effect resumes it, but a
        // poll landing between that resume and the shown=true re-render (layersRef still stale)
        // re-paused it — a frozen, never-presented canvas = black display. Self-heal every poll.
        if (l?.shown && !l.warm) {
          setDemoPaused(f, false);
          if (l.ready) continue;
        }
        if (demoReady(f)) {
          ready.add(key);
          // a warm / held page holds its hero view (his auto-rotate + render loop paused) until
          // it is promoted: a hidden page costs no GPU / main-thread time meanwhile
          if (l && (l.warm || !l.shown)) {
            const h = hookOf(f);
            if (h) h.controls.autoRotate = false;
            setDemoPaused(f, true);
          }
        }
      }
      if (!ready.size) return;
      setLayers((ls) => {
        let changed = false;
        const next = ls.map((l) => {
          if (l.ready || !ready.has(l.key)) return l;
          changed = true;
          return { ...l, ready: true };
        });
        return changed ? next : ls;
      });
    }, 100); // ui18: 250 → 100 ms (promotion latency)
    return () => window.clearInterval(id);
  }, []);

  layersRef.current = layers;
  const liveLayers = layers.filter((l) => !l.warm && !l.dead);
  const top = liveLayers[liveLayers.length - 1]!;
  const shownKey = [...liveLayers].reverse().find((l) => l.shown)?.key ?? -1;
  /** the newest page is waiting (loading, or ready but held): the previous civ dims meanwhile */
  const pending = !top.shown;
  useEffect(() => {
    for (const l of layers) {
      const st = `${l.mount ? "" : "deferred "}${l.ready ? "R" : ""}${l.shown ? "S" : ""}${l.warm ? "W" : ""}${l.dead ? "D" : ""}`;
      if (seenState.current.get(l.key) !== st) {
        seenState.current.set(l.key, st);
        perfMark(`civ:layer ${st || "new"}`, { key: l.key, seed: l.seed });
      }
    }
  });
  // promotion: the newest page is ready and not held → resumes + fades in; older pages retire after the fade
  useEffect(() => {
    if (!top.ready || top.shown || hold) return;
    setDemoHidden(frames.current.get(top.key) ?? null, false);
    setDemoPaused(frames.current.get(top.key) ?? null, false);
    // ui19: mark shown in the ref at once, so the readiness poll can't re-pause it before re-render
    layersRef.current = layersRef.current.map((l) =>
      l.key === top.key ? { ...l, shown: true } : l,
    );
    setLayers((ls) => ls.map((l) => (l.key === top.key ? { ...l, shown: true } : l)));
  }, [top.key, top.ready, top.shown, hold]);
  useEffect(() => {
    if (!top.shown) return;
    const f = frames.current.get(top.key) ?? null;
    if (f) prepareDemoTouch(f);
    registerShownFrame(top.seed, f);
    const h = hookOf(f);
    if (h) h.controls.autoRotate = true; // his default (a promoted page starts at its hero view)
    cb.current.onReady?.(top.seed);
    const id = window.setTimeout(
      () =>
        setLayers((ls) =>
          ls.some((l) => l.key < top.key && !l.warm && !l.dead)
            ? ls.map((l) => (l.key < top.key && !l.warm && !l.dead ? { ...l, dead: true } : l))
            : ls,
        ),
      900,
    );
    return () => {
      window.clearTimeout(id);
      registerShownFrame(top.seed, null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top.key, top.shown]);

  // quality: pages are created with ?quality=; a page reused across modes (same seed + build) is
  // switched in place through his runtime API (pc29q+ only; pc28 has no switch → no-op)
  useEffect(() => {
    for (const l of layersRef.current) {
      if (l.dead || l.ver === "pc28") continue;
      const f = frames.current.get(l.key) ?? null;
      if (l.ready && setDemoQuality(f, quality)) perfMark("civ:quality", { key: l.key, quality });
    }
  }, [quality, top.key, top.ready]);

  // dossier thumbnail fallback: one still per seed, a moment after it is shown
  useEffect(() => {
    if (!top.shown || !cb.current.onStill) return;
    let live = true;
    const id = window.setTimeout(() => {
      const f = frames.current.get(top.key);
      if (!f) return;
      grabFrame(f, 480).then((c) => {
        if (live && c) cb.current.onStill?.(top.seed, c.toDataURL("image/jpeg", 0.85));
      });
    }, 2500);
    return () => {
      live = false;
      window.clearTimeout(id);
    };
  }, [top.key, top.shown, top.seed]);

  // telescope wallpaper: a separate hidden page at 3840×2160, his hero view, after the bake
  const wantSeed = wallpaperFor && wallpaperFor.seed === top.seed && top.shown ? top.seed : null;
  const capRef = useRef(wallpaperFor?.caption);
  capRef.current = wallpaperFor?.caption;
  useEffect(() => {
    if (wantSeed == null) return;
    const ctl = new AbortController();
    const id = window.setTimeout(() => {
      renderWallpaper(wantSeed, capRef.current!, { signal: ctl.signal, ver })
        .then((w) => {
          if (w && !ctl.signal.aborted) cb.current.onWallpaper?.(wantSeed, w);
        })
        .catch((err) => console.warn("[civ] wallpaper failed", err));
    }, 3500);
    return () => {
      window.clearTimeout(id);
      ctl.abort();
    };
  }, [wantSeed]);

  return (
    // transparent until his page is ready (the map / panel stays visible while it loads + bakes)
    <div className={className ?? "absolute inset-0"}>
      {layers
        .filter((l) => l.mount)
        .map((l) => (
          <iframe
            key={l.key}
            title="civ"
            src={l.src}
            ref={(el) => {
              if (el) frames.current.set(l.key, el);
              else frames.current.delete(l.key);
            }}
            onLoad={(e) => {
              const f = e.currentTarget;
              setDemoHidden(f, !(l.shown && !l.warm && !l.dead));
              perfMark("civ:iframe load", { key: l.key, seed: l.seed });
              hideHud(f);
              prepareDemoTouch(f);
              onDemoInput(
                f,
                () => cb.current.onInput?.(),
                () => cb.current.onDrag?.(),
              );
            }}
            tabIndex={-1}
            className="absolute inset-0 block h-full w-full border-0 touch-none"
            style={{
              // Never blank to a black well: keep the last shown civ dimmed while the next
              // bakes / while hold is on; cross-fade to full once the new page is promoted.
              opacity: (() => {
                if (!l.shown || l.warm || l.dead) return 0;
                if (l.key === shownKey) return hold || pending ? 0.55 : 1;
                // older shown layer: dim only while waiting, else fade out after promotion
                return hold || pending ? 0.55 : 0;
              })(),
              transition:
                l.shown && !l.warm && !l.dead
                  ? "opacity 550ms ease-out"
                  : "none",
              pointerEvents: interactive && l.key === shownKey && !hold && !pending ? "auto" : "none",
              zIndex: l.key === shownKey ? 1 : 0,
              background: "transparent",
            }}
          />
        ))}
    </div>
  );
}

/** Public entry: `?nociv=1` → CSS stub (box); otherwise 猪's real iframe (GPU kiosk). */
export function CivShowcase(props: {
  seed: number;
  hold?: boolean;
  preloadSeed?: number | null;
  className?: string;
  interactive?: boolean;
  onInput?: () => void;
  onDrag?: () => void;
  onReady?: (seed: number) => void;
  onStill?: (seed: number, dataUrl: string) => void;
  wallpaperFor?: { seed: number; caption: WallCaption } | null;
  onWallpaper?: (seed: number, wall: Wallpaper) => void;
  variant?: DemoVariant;
  preloadVariant?: DemoVariant;
  loadWhileHeld?: boolean;
}) {
  if (studioNoCiv()) {
    return (
      <CivStub
        seed={props.seed}
        hold={props.hold}
        onReady={props.onReady}
        className={props.className}
      />
    );
  }
  return <CivShowcaseLive {...props} />;
}
