import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { GalaxyCanvas } from "@/components/galaxy/GalaxyCanvas";
import { DecodeText } from "@/components/hud/DecodeText";
import { Mark, PlateStroke } from "@/components/hud/PlateFrame";
import { useNav } from "@/lib/nav-store";
import { useShow } from "@/lib/show-store";
import { claimSeed, signClaim, listClaims, type Claim } from "@/lib/claims-api";
import { claimCard, viewClaim, type ClaimView } from "@/lib/claims";
import { nextSeed, pickFreeSlot } from "@/lib/civgen/v2";
import { probeWallpaper, type Wallpaper } from "@/components/civ/wallpaper";
import {
  ATTRACT_MAP_DPR,
  CAROUSEL_NEBULA_QUALITY,
  CREATE_NEBULA_QUALITY,
  TRIPO_CREDIT,
  VIEW_NEBULA_QUALITY,
} from "@/lib/studio-config";
import { grabFrame, RENDER_VER, shownFrame } from "@/components/civ/pigDemo";
import { storeArchiveCard } from "./archiveCardImage";
import { mapAnchor } from "@/lib/map-lite";
import { MapCard } from "./MapCard";
import { CarouselStage } from "./CarouselStage";
import { discoveryTime } from "./CivDossier";
import { Ceremony } from "./Ceremony";
import { TripoBadge, TripoCard } from "./TripoCredit";
import { Dock, DockTitle } from "./Dock";
import { CockpitHud } from "./CockpitHud";
import { CivPanel, DOCK_FRAC } from "./CivPanel";
import { perfMark } from "@/lib/studio-perf";
import { ignoreSecondaryPointer, lockStudioPageGestures } from "@/lib/studio-touch";
import { PanelStage } from "./PanelStage";
import { studioNoCiv } from "@/lib/studio-flags";

// On-screen keyboard (+ pinyin lexicon) only loads when a visitor opens 署名.
const TouchKeys = lazy(() => import("./TouchKeys").then((m) => ({ default: m.TouchKeys })));
const CivShowcase = lazy(() =>
  import("@/components/civ/CivShowcase").then((m) => ({ default: m.CivShowcase })),
);

// Timers kept from the old studio: attract dwell, idle → carousel; ui12 archive card dwell.
const DWELL_MS = 14000;
const IDLE_MS = 90000;
/** archive card on the map: stays this long (each touch restarts it), then back to the carousel */
const CARD_MS = 30000;
/** map orbit pauses the carousel; the dwell clock starts again after this much stillness */
const MAP_DRAG_IDLE_MS = 1400;
/** create view → map: the map canvas stops rendering once its fade-out has finished */
const MAP_FADE_MS = 700;
/** the map flight must have arrived AND held still this long before a new civ render is shown */
const FLIGHT_SETTLE_MS = 450;
/** safety: show the render anyway if the map never reports arrival (flights are ≤ 6.4 s + slow frames) */
const FLIGHT_CAP_MS = 20000;
/** box `?nociv=1`: map flights crawl under SwiftShader — promote sooner */
const FLIGHT_CAP_NOCIV_MS = 2800;
const SCAN_MS = 1500; // ui18: 2200 → 1500 (the page now loads under the scan, not after it)
/** a carousel card waits at most this long for its thumbnail decode after the flight settled */
/** decoded thumbnails (url → decoded image kept referenced) + in-flight decodes */
const DECODED = new Map<string, HTMLImageElement>();
const DECODING = new Set<string>();
/** ui18: create reveal → the reroll candidate's warm page starts sooner (was the old carousel warm delay) */
const WARM_CREATE_MS = 400; // ux: hit warm page on 再侦测 sooner (was 1000)
/**
 * ui12 layout. Carousel / archive card: the star map at full brightness (lite particle budget, no
 * dim, no veil) flies to each claimed civ; a map-anchored card shows its archived thumbnail (no
 * live 3D in the carousel). Create view (scan → reveal → sign): the map stops rendering entirely
 * (frameloop "never") behind a static deep-space backdrop; 猪's live civ is the only render, in
 * the centred console. 建档 → ceremony → the visitor's archive card (wallpaper QR) on the map.
 * MAP_SHIFT puts the marker left of centre so the card fits on its right.
 */
const MAP_SHIFT = { x: -0.14, y: -0.04 };
/** ui15 carousel: the map's target sits in the free left zone beside the big live 3D stage */
const STAGE_SHIFT = { x: -0.345, y: -0.02 };
/**
 * HUD reference width (ui14: the render itself is full-screen; this sizes the bottom dock =
 * DOCK_FRAC × PANEL_W and the Tripo / readout gutters). ui13: ×1.4 of the ui10 min(52vw, 86vh) (ui11 was ×1.2) — at
 * 1920×1080 / 2560×1440 the panel is ~68 % of the height; the dock still fits above the bottom
 * readouts, the Tripo credit sits right of the dock.
 */
const PANEL_W = "min(72.8vw, 120.4vh)";
/** view (进入观测): the live render is promoted only once the map has faded out + the panel is in */
const VIEW_GATE_MS = 760;
/**
 * HUD scale k = min(W / 1600, H / 900) (1920×1080 → 1.2, 2560×1440 → 1.6): px fonts and
 * hairline plates of the cockpit scale with the screen; the dock / callouts / Tripo credit are
 * transformed by --kt (see below) so the console reads the same on every desktop.
 */
function useHudScale(ref: { current: HTMLElement | null }) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => {
      const k = Math.max(
        0.8,
        Math.min(2.6, Math.min(window.innerWidth / 1600, window.innerHeight / 900)),
      );
      // rem already follows the screen (fluid html font-size), so transformed rem content uses
      // kt = k / (root / 16): 1.2 on every desktop ≥ 1920×1080, = ×1.2 of the pre-ui11 console
      const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      el.style.setProperty("--k", k.toFixed(4));
      el.style.setProperty("--kt", ((k * 16) / root).toFixed(4));
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, [ref]);
}
/**
 * The studio map is the full mainline map (quality tier, decorative layers) outside attract.
 * Attract, with a live full nebula, drops DPR (ATTRACT_MAP_DPR), skips the composer, and
 * caps the frame clock — see GalaxyCanvas `budget`. `?maplite=1` = QA-only lite map.
 * `?mapdpr=` overrides the pixel scale.
 */
const LITE_MAP =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("maplite") === "1";
/** ui12: the studio map is NOT dimmed (constant full brightness, no flight dim cycle, no veil) */
const MAP_DIM = 1;
/** ceremony camera flight (s): starts on the first beat, rests before the lock (CER.lock) */
const CER_FLIGHT_S = 3;
/** prefers-reduced-motion (ceremony → card at once) */
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
/** Carousel camera distance from the stop's civ: far enough that the map reads as the 宇宙脉络. */
const CAROUSEL_RANGE = 36;
/** "created": the visitor discovered a civ and created its encyclopedia dossier. */
/** "sign": the claim is saved (anonymous); optional discoverer signature before the dossier card. */
/** "view" (ui13): read-only live 3D of a claimed civ (进入观测 from a map card) */
type Mode = "attract" | "scan" | "reveal" | "sign" | "ceremony" | "card" | "view";
/** panel views: the map stops rendering (create: scan / reveal / sign; read-only view) */
const CREATE_MODES: Mode[] = ["scan", "reveal", "sign", "view"];

export function StudioDesk() {
  const [mode, setMode] = useState<Mode>("attract");
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loadedClaims, setLoadedClaims] = useState(false);
  const [cursor, setCursor] = useState(0);
  // Carousel preview is not the oldest claim. A new seed + free slot is drawn on
  // entry and again when detection returns to the carousel.
  const [guest, setGuest] = useState<ClaimView | null>(null);
  const claimsRef = useRef<Claim[]>([]);
  const guestSeedRef = useRef<number | null>(null);
  claimsRef.current = claims;
  const [candidate, setCandidate] = useState<ClaimView | null>(null);
  const [recent, setRecent] = useState<number[]>([]);
  const [nickname, setNickname] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [issued, setIssued] = useState<ClaimView | null>(null);
  /** 进入观测: the claim being viewed + where to return (carousel stop / the visitor's card) */
  const [viewing, setViewing] = useState<{ view: ClaimView; from: "attract" | "card" } | null>(
    null,
  );
  const poked = useRef(Date.now());
  const poke = () => {
    poked.current = Date.now();
  };

  const load = useCallback(() => {
    return listClaims()
      .then((list) => {
        setClaims(list);
        setLoadedClaims(true);
        return list;
      })
      .catch(() => {
        setLoadedClaims(true);
        return [] as Claim[];
      });
  }, []);

  const rollGuest = useCallback(() => {
    const taken = claimsRef.current;
    const seen = new Set(taken.map((c) => c.seed));
    if (guestSeedRef.current != null) seen.add(guestSeedRef.current);
    const seed = nextSeed(seen);
    const slot = pickFreeSlot(new Set(taken.map((c) => c.slot))) ?? 0;
    guestSeedRef.current = seed;
    setGuest(viewClaim({ seed, slot, genVersion: 2 }));
  }, []);

  const toAttract = useCallback(() => {
    setMode("attract");
    useNav.getState().setHighlight(null);
    setCandidate(null);
    setIssued(null);
    setViewing(null);
    setRecent([]);
    setNickname("");
    setBusy(false);
    setErr("");
    rollGuest();
  }, [rollGuest]);

  useEffect(() => {
    useShow.getState().disable();
    useNav.setState({
      phase: "overview",
      selectedId: null,
      selectedArchive: null,
      canvasReady: true,
      guide: false,
      cruise: false,
    });
    load();
  }, [load]);

  // Entering the page: once the claim list is in, draw a seed that is not that list.
  useEffect(() => {
    if (!loadedClaims) return;
    rollGuest();
    // only the first time the list arrives; later returns go through toAttract
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedClaims]);

  // kiosk multi-touch: block browser pinch-zoom of the page. The civ iframe and, in
  // attract / card, the backdrop map still receive orbit gestures (Three, not the browser).
  const deskRef = useRef<HTMLElement | null>(null);
  useHudScale(deskRef);
  useEffect(() => {
    const el = deskRef.current;
    if (!el) return;
    return lockStudioPageGestures(el);
  }, []);

  // attract: carousel over claimed civs (14 s per stop; `?dwell=<s>` is a QA-only override for
  // slow software-GL captures)
  const [dwellMs] = useState(() => {
    if (typeof window === "undefined") return DWELL_MS;
    const v = Number(new URLSearchParams(window.location.search).get("dwell"));
    return v >= 4 && v <= 900 ? v * 1000 : DWELL_MS;
  });
  // touching the panel civ (orbit / zoom in 猪's page) restarts the stop's 14 s
  const [touchTick, setTouchTick] = useState(0);
  // backdrop map orbit: first grab stops idle spin; while dragging, carousel / card dwell holds
  const [mapAimed, setMapAimed] = useState(false);
  const [mapDrag, setMapDrag] = useState(false);
  const [nebulaHint, setNebulaHint] = useState(true);
  const endNebulaHint = useCallback(() => setNebulaHint(false), []);
  const dragIdle = useRef(0);
  const mapDragging = useRef(false);
  const onMapOrbit = useCallback(() => {
    mapDragging.current = true;
    window.clearTimeout(dragIdle.current);
    setMapAimed(true);
    setMapDrag(true);
  }, []);
  const onMapOrbitEnd = useCallback(() => {
    if (!mapDragging.current) return;
    mapDragging.current = false;
    window.clearTimeout(dragIdle.current);
    dragIdle.current = window.setTimeout(() => setMapDrag(false), MAP_DRAG_IDLE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(dragIdle.current), []);
  // leaving the backdrop (create / ceremony) — the next attract visit may idle-spin again
  useEffect(() => {
    if (mode === "attract" || mode === "card") return;
    setMapAimed(false);
    setMapDrag(false);
  }, [mode]);
  const lastTouch = useRef(0);
  const onPanelInput = useCallback(() => {
    poked.current = Date.now();
    if (Date.now() - lastTouch.current < 400) return;
    lastTouch.current = Date.now();
    setTouchTick((n) => n + 1);
  }, []);

  const spot = mode === "attract" ? guest : null;
  const spotCode = spot?.code ?? null;
  // the create view's live civ is on screen (his page baked) for this seed
  const [shownSeed, setShownSeed] = useState<number | null>(null);
  // Tripo card open → the carousel / archive card holds; closing restarts the dwell
  const [tripoOpen, setTripoOpen] = useState(false);
  useEffect(() => {
    if (!spot) return;
    mapAnchor.target = spot.position;
    useNav.getState().flyToArchive(claimCard(spot), { range: CAROUSEL_RANGE });
    // light the stop's marker up on the background map once the camera arrives
    useNav
      .getState()
      .setHighlight({ code: spot.code, slot: spot.slot, name: spot.code, at: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spotCode]);

  // idle → back to the carousel (same 90 s as the old studio; `?idle=<s>` is a QA-only override
  // for software-GL captures, where a single screenshot can take longer than 90 s)
  const [idleMs] = useState(() => {
    if (typeof window === "undefined") return IDLE_MS;
    const v = Number(new URLSearchParams(window.location.search).get("idle"));
    return v >= 10 && v <= 1800 ? v * 1000 : IDLE_MS;
  });
  useEffect(() => {
    if (mode === "attract") return;
    poke();
    const id = window.setInterval(() => {
      if (Date.now() - poked.current > idleMs) toAttract();
    }, 2000);
    return () => window.clearInterval(id);
  }, [mode, toAttract, idleMs]);

  /**
   * Explore: 猪's own reroll seed (only an exact duplicate is redrawn — no look-alike
   * filter), and, independently, a random free map coordinate from a separate stream.
   */
  const preSeedRef = useRef<number | null>(null);
  const scan = useCallback((taken: Claim[], hist: number[]) => {
    perfMark("scan:start", { warm: preSeedRef.current });
    const seen = new Set([...taken.map((c) => c.seed), ...hist]);
    // the reroll candidate pre-drawn (and pre-loaded in a warm page) during the reveal, if still new
    const pre = preSeedRef.current;
    preSeedRef.current = null;
    const seed = pre != null && !seen.has(pre) ? pre : nextSeed(seen);
    const slot = pickFreeSlot(new Set(taken.map((c) => c.slot))) ?? 0;
    const view = viewClaim({ seed, slot, genVersion: 2 });
    setCandidate(view);
    setRecent([...hist, seed]);
    setMode("scan"); // create view: the map is paused — no flight until the 建档 ceremony
    window.setTimeout(() => {
      setMode((m) => (m === "scan" ? "reveal" : m));
    }, SCAN_MS);
  }, []);

  const start = () => {
    poke();
    setErr("");
    setViewing(null);
    scan(claims, []);
  };

  const reroll = useCallback(() => {
    poke();
    if (mode !== "reveal" || busy) return;
    setErr("");
    scan(claims, recent);
  }, [mode, busy, scan, claims, recent]);

  /**
   * 建立档案: the discovery is written right here (seed, slot, time; discoverer anonymous), so an
   * idle timeout during the signature step can never lose it. The signature then only sets the
   * nickname on that saved claim (signClaim: once, still-anonymous, within 15 min).
   */
  const createDossier = async () => {
    poke();
    if (!candidate || busy) return;
    setBusy(true);
    setErr("");
    try {
      const res = await claimSeed({
        data: {
          seed: candidate.seed,
          slot: candidate.slot,
        },
      });
      if (res.ok) {
        const v = viewClaim(res.claim);
        setIssued(v);
        setNickname("");
        setMode("sign");
        load();
      } else {
        setErr(res.reason === "full" ? "星图已满" : "这颗刚被其他人发现，换一个");
        const list = await load();
        scan(list, recent);
      }
    } catch {
      setErr("档案没有写入，请再试一次");
    } finally {
      setBusy(false);
    }
  };

  /** 署名 step → 档案已创建 (skip / empty = 匿名观测者). */
  const finishSign = async (sign: boolean) => {
    poke();
    if (!issued || busy) return;
    const nick = nickname.trim();
    // ui17 archive card image: grab the visitor's civ from the full-quality create page NOW (native
    // canvas resolution, before the ceremony folds the page away); compose + store in background
    const frame = shownFrame(issued.seed);
    const shot = frame ? await grabFrame(frame) : null;
    const base = issued;
    if (sign && nick) {
      setBusy(true);
      setErr("");
      try {
        const res = await signClaim({ data: { code: issued.code, nickname: nick } });
        if (res.ok) {
          setIssued(viewClaim(res.claim));
          load();
        }
      } catch {
        /* keep the anonymous claim */
      } finally {
        setBusy(false);
      }
    }
    startCeremony();
    const who = (sign && nick) || base.nickname?.trim() || "匿名观测者";
    void storeArchiveCard({
      code: base.code,
      coords: base.coords,
      who,
      when: discoveryTime(base.createdAt) || discoveryTime(new Date().toISOString()) || "",
      render: shot,
    })
      .then((url) => {
        if (url) setCards((m) => ({ ...m, [base.code]: `${url}?v=${Date.now()}` }));
      })
      .catch((e) => console.warn("[card] compose/store failed", e));
  };

  // R = reroll (no sliders anywhere)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      poke();
      if (mode !== "reveal") return;
      if (e.key === "r" || e.key === "R") reroll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reroll, mode]);

  // Exactly one realtime civ, only in the create view's panel: the candidate, then the new
  // dossier's civ (same page) through 署名 and the start of the ceremony. Carousel = thumbnails.
  /** ui17: stored archive-card image per claim code (same-origin path) */
  const [cards, setCards] = useState<Record<string, string>>({});
  const [cerCollapsed, setCerCollapsed] = useState(false);
  const [cerMapOn, setCerMapOn] = useState(false);
  const [cerOrigin, setCerOrigin] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null,
  );
  const showcaseSeed =
    (mode === "scan" || mode === "reveal") && candidate
      ? candidate.seed
      : (mode === "sign" || (mode === "ceremony" && !cerCollapsed)) && issued
        ? issued.seed
        : mode === "view" && viewing
          ? viewing.view.seed
          : null;
  // Warm page (CivShowcase preloadSeed): reveal → a pre-drawn reroll candidate (猪's same reroll
  // draw, just made earlier). The carousel no longer loads live pages at all (ui12).
  const [preSeed, setPreSeed] = useState<number | null>(null);
  const candSeed = candidate?.seed ?? null;
  useEffect(() => {
    if (mode !== "reveal" || candSeed == null || shownSeed !== candSeed) {
      if (mode !== "reveal") setPreSeed(null);
      return;
    }
    const s = nextSeed(new Set([...claims.map((c) => c.seed), ...recent]));
    preSeedRef.current = s;
    setPreSeed(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, candSeed, shownSeed]);
  // the warm page is created only WARM_CREATE_MS after the panel's civ is on screen, in idle time:
  // creating his page (WebGL context, bundle parse, volume upload) is main-thread work that must
  // not land on a fade-in or the reveal card's entrance
  const [warmOkSeed, setWarmOkSeed] = useState<number | null>(null);
  useEffect(() => {
    if (shownSeed == null) return;
    let idle = 0;
    const t = window.setTimeout(() => {
      const ric = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1));
      idle = ric(() => setWarmOkSeed(shownSeed), { timeout: 800 });
    }, WARM_CREATE_MS);
    return () => {
      window.clearTimeout(t);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, [shownSeed]);
  const warmOk = warmOkSeed != null && warmOkSeed === shownSeed;
  const preloadSeed = warmOk && mode === "reveal" ? preSeed : null;

  // ui15 carousel stage: one live full-quality civ. The next stop is NOT warm-preloaded —
  // a second full raymarch (even paused) is the attract-mode cost we cut. It loads when
  // the stop advances and stays held until the map flight settles (hold = !spotReady).

  // ux: idle/return to attract tears down create-view showcase + warm state so the next
  // carousel does not inherit a second WebGL context from the previous session.
  useEffect(() => {
    if (mode !== "attract") return;
    setShownSeed(null);
    setPreSeed(null);
    preSeedRef.current = null;
    setWarmOkSeed(null);
    setCerCollapsed(false);
    setCerMapOn(false);
    setCerOrigin(null);
  }, [mode]);

  // archive thumbnails: stills captured from the live render (fallback before the wallpaper exists)
  const [stills, setStills] = useState<Record<number, string>>({});
  const keepStill = useCallback((seed: number, url: string) => {
    setStills((prev) => {
      const next: Record<number, string> = { ...prev, [seed]: url };
      const keys = Object.keys(next);
      if (keys.length > 16) delete next[Number(keys[0])];
      return next;
    });
  }, []);
  /** viewer stills (perf quality) only fill a gap — never replace a still from the create view */
  const keepStillIfNew = useCallback(
    (seed: number, url: string) =>
      setStills((prev) => (prev[seed] ? prev : { ...prev, [seed]: url })),
    [],
  );

  // archived thumbnails by seed: the cached hero-wallpaper thumb (/api/wallpaper/<seed>.thumb.jpg,
  // read-only — wallpaper generation is on hold, ui12) else a still captured from the live render
  const [walls, setWalls] = useState<Record<number, Wallpaper | "none">>({});
  const cardView = mode === "attract" ? spot : mode === "card" ? issued : null;
  const cardSeed = cardView?.seed ?? null;
  const wallsRef = useRef(walls);
  wallsRef.current = walls;
  useEffect(() => {
    if (cardSeed == null || wallsRef.current[cardSeed]) return;
    let live = true;
    probeWallpaper(cardSeed).then((w) => {
      if (live) setWalls((prev) => (prev[cardSeed] ? prev : { ...prev, [cardSeed]: w ?? "none" }));
    });
    return () => {
      live = false;
    };
  }, [cardSeed]);
  // preload the next carousel stop's thumbnail (tiny image, no live page)
  useEffect(() => {
    if (mode !== "attract" || claims.length < 2) return;
    const next = claims[(cursor + 1) % claims.length]!;
    if (wallsRef.current[next.seed]) return;
    probeWallpaper(next.seed).then((w) => {
      setWalls((prev) => (prev[next.seed] ? prev : { ...prev, [next.seed]: w ?? "none" }));
      if (w) predecode(w.thumb); // decoded off the main thread before its stop comes up
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, cursor, claims]);
  const thumbOf = (seed: number) => {
    const w = walls[seed];
    return w && typeof w === "object" ? w.thumb : (stills[seed] ?? null);
  };
  // ui13: thumbnails are decoded (img.decode(), off the main thread) BEFORE their card mounts — a
  // card never pays a synchronous JPEG decode + upload on its entrance frame
  const [, setDecodedTick] = useState(0);
  const predecode = useCallback((url: string | null) => {
    if (!url || DECODED.has(url) || DECODING.has(url)) return;
    DECODING.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    img
      .decode()
      .catch(() => undefined)
      .finally(() => {
        DECODING.delete(url);
        DECODED.set(url, img); // keep a reference: the decoded bitmap stays cached
        if (DECODED.size > 24) DECODED.delete(DECODED.keys().next().value!);
        setDecodedTick((n) => n + 1);
      });
  }, []);
  const cardThumb = cardSeed != null ? thumbOf(cardSeed) : null;
  useEffect(() => predecode(cardThumb), [cardThumb, predecode]);

  // carousel: the map flies to each stop; its card (thumbnail) is revealed only once the flight has
  // arrived and settled (CameraRig → nav.arrive(code)) — flight-gated reveal; the stop's dwell
  // counts from the reveal. FLIGHT_CAP_MS covers a map that never reports arrival.
  const targetCode = mode === "attract" ? (spot?.code ?? null) : null;
  const navArrived = useNav((s) => (s.phase === "arrived" ? s.selectedId : null));
  const [settledCode, setSettledCode] = useState<string | null>(null);
  useEffect(() => {
    if (!navArrived) {
      setSettledCode(null); // a new flight started
      return;
    }
    const id = window.setTimeout(() => setSettledCode(navArrived), FLIGHT_SETTLE_MS);
    return () => window.clearTimeout(id);
  }, [navArrived]);
  const [capCode, setCapCode] = useState<string | null>(null);
  const flightCapMs = studioNoCiv() ? FLIGHT_CAP_NOCIV_MS : FLIGHT_CAP_MS;
  useEffect(() => {
    if (!targetCode) return;
    const id = window.setTimeout(() => setCapCode(targetCode), flightCapMs);
    return () => window.clearTimeout(id);
  }, [targetCode, flightCapMs]);
  useEffect(() => perfMark(navArrived ? "map:arrived" : "map:transit", navArrived), [navArrived]);
  useEffect(() => perfMark(`mode:${mode}`), [mode]);
  const flightSettled =
    targetCode != null && navArrived === targetCode && settledCode === targetCode;
  const spotReady = spot != null && (flightSettled || capCode === spot.code);
  useEffect(() => {
    if (mode !== "attract" || tripoOpen || mapDrag || (spot != null && !spotReady)) return;
    const id = window.setTimeout(() => setCursor((n) => n + 1), dwellMs);
    return () => window.clearTimeout(id);
  }, [mode, dwellMs, cursor, touchTick, spotReady, spot, tripoOpen, mapDrag]);
  // create view (console + live civ) vs map (carousel / ceremony / archive card)
  // QA only (`?mapdpr=0.4`): overrides the attract budget scale and the full-map scale.
  const [mapDprParam] = useState(() => {
    if (typeof window === "undefined") return null;
    const raw = new URLSearchParams(window.location.search).get("mapdpr");
    if (raw == null || raw === "") return null;
    const v = Number(raw);
    return v >= 0.25 && v <= 1 ? v : null;
  });
  const createView = CREATE_MODES.includes(mode);
  const mapOn = !createView && (mode !== "ceremony" || cerMapOn);
  // attract keeps a live full nebula, so the map yields fill-rate. Card / ceremony have no nebula.
  const attractMap = mode === "attract";
  const mapDprScale = mapDprParam ?? (attractMap ? ATTRACT_MAP_DPR : 1);
  // the map renders again from the first ceremony beat (still invisible) so the camera flight to
  // the new coordinates is well under way when the map fades in at CER.map
  const mapLive = !createView;
  const [mapPaused, setMapPaused] = useState(false);
  useEffect(() => {
    if (mapLive) {
      setMapPaused(false);
      return;
    }
    const id = window.setTimeout(() => setMapPaused(true), MAP_FADE_MS);
    return () => window.clearTimeout(id);
  }, [mapLive]);
  useEffect(() => perfMark(`map:${mapPaused ? "paused" : "on"}`), [mapPaused]);
  // backdrop visitors can explore: attract carousel and the archive card. Ceremony stays on the flight.
  const mapInteractive = mapOn && !mapPaused && (mode === "attract" || mode === "card");
  // OrbitControls 'start' misses a grab that lands while a flight has the camera. Pointer
  // events on the map itself still count, and never include the civ stage or 探索新文明.
  useEffect(() => {
    if (!mapInteractive) return;
    const down = (e: PointerEvent) => {
      const t = e.target;
      const el = t instanceof Element ? t : t instanceof Node ? t.parentElement : null;
      if (!el?.closest(".studio-map")) return;
      onMapOrbit();
    };
    const up = () => onMapOrbitEnd();
    window.addEventListener("pointerdown", down, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
    return () => {
      window.removeEventListener("pointerdown", down, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
    };
  }, [mapInteractive, onMapOrbit, onMapOrbitEnd]);

  const panelView =
    mode === "scan" || mode === "reveal"
      ? candidate
      : mode === "sign" || (mode === "ceremony" && !cerCollapsed)
        ? issued
        : mode === "view"
          ? (viewing?.view ?? null)
          : null;
  const panel = panelView != null;
  // view: flight-gated like the carousel was — the live page may load at once, but it is promoted
  // only after the map has faded out and the panel frame is in (VIEW_GATE_MS)
  const [viewGate, setViewGate] = useState<string | null>(null);
  const viewCode = mode === "view" ? (viewing?.view.code ?? null) : null;
  useEffect(() => {
    if (!viewCode) return;
    const id = window.setTimeout(() => setViewGate(viewCode), VIEW_GATE_MS);
    return () => window.clearTimeout(id);
  }, [viewCode]);
  const holdRender = mode === "scan" || (viewCode != null && viewGate !== viewCode);
  useEffect(() => perfMark(`hold:${holdRender}`), [holdRender]);
  /** the panel's civ is not on screen yet (his page still loading) */
  const panelPending = panelView != null && shownSeed !== panelView.seed;

  /** 建档 ceremony: freeze the panel rect, then the Ceremony component drives the clock */
  const panelRef = useRef<HTMLDivElement>(null);
  const startCeremony = () => {
    const r = panelRef.current?.getBoundingClientRect();
    setCerOrigin(
      r
        ? { x: r.x, y: r.y, w: r.width, h: r.height }
        : {
            x: window.innerWidth * 0.2,
            y: window.innerHeight * 0.1,
            w: window.innerWidth * 0.6,
            h: window.innerHeight * 0.55,
          },
    );
    setCerCollapsed(false);
    setCerMapOn(false);
    setMode("ceremony");
    const v = issued;
    if (v) {
      mapAnchor.target = v.position;
      // lands at CER_FLIGHT_S, before the lock beat (CER.lock 3.3 s)
      useNav
        .getState()
        .flyToArchive(claimCard(v), { range: CAROUSEL_RANGE, duration: CER_FLIGHT_S });
    }
  };
  const issuedRef = useRef(issued);
  issuedRef.current = issued;
  const ceremonyMapOn = useCallback(() => {
    setCerMapOn(true);
    const v = issuedRef.current;
    if (!v) return;
    mapAnchor.target = v.position; // flight already requested in startCeremony
    // light the new node up on the map as the data arrives (ClaimedCivs entrance animation)
    useNav.getState().setFreshClaim({ code: v.code, slot: v.slot, name: v.code, at: Date.now() });
    useNav.getState().setHighlight({ code: v.code, slot: v.slot, name: v.code, at: Date.now() });
  }, []);
  const ceremonyDone = useCallback(() => {
    setCerCollapsed(true);
    setMode((m) => (m === "ceremony" ? "card" : m));
  }, []);
  // archive card dwell: CARD_MS (touches on the card restart it; the Tripo card holds it)
  const [cardTouch, setCardTouch] = useState(0);
  const [cardDwellMs] = useState(() => {
    if (typeof window === "undefined") return CARD_MS;
    const v = Number(new URLSearchParams(window.location.search).get("carddwell"));
    return v >= 5 && v <= 1800 ? v * 1000 : CARD_MS;
  });
  useEffect(() => {
    if (mode !== "card" || tripoOpen || mapDrag) return;
    const id = window.setTimeout(toAttract, cardDwellMs);
    return () => window.clearTimeout(id);
  }, [mode, cardTouch, tripoOpen, toAttract, cardDwellMs, mapDrag]);
  useEffect(() => {
    if (mode === "attract" && !spot) mapAnchor.target = null;
  }, [mode, spot]);

  const showcase =
    showcaseSeed != null ? (
      <Suspense fallback={null}>
        <CivShowcase
          seed={showcaseSeed}
          preloadSeed={preloadSeed}
          hold={holdRender}
          loadWhileHeld={mode === "scan" || mode === "reveal"}
          interactive
          onInput={onPanelInput}
          onReady={setShownSeed}
          variant={
            mode === "view" && viewing
              ? { ver: viewing.view.renderVer, quality: VIEW_NEBULA_QUALITY }
              : { ver: RENDER_VER, quality: CREATE_NEBULA_QUALITY }
          }
          onStill={mode === "view" ? keepStillIfNew : keepStill}
        />
      </Suspense>
    ) : null;
  const closeView = () => {
    poke();
    const from = viewing?.from ?? "attract";
    setViewing(null);
    if (from === "card" && issued) {
      setMode("card");
      setCardTouch((n) => n + 1);
    } else {
      setMode("attract");
      setTouchTick((n) => n + 1);
    }
  };
  const openTripo = () => {
    poke();
    setTripoOpen(true);
  };

  return (
    <main
      ref={deskRef}
      className="studio-kiosk relative h-dvh w-full overflow-hidden bg-void text-ivory"
      data-view={createView ? "create" : mode === "ceremony" ? "ceremony" : "map"}
      onPointerDown={poke}
    >
      {/* create view backdrop: static deep space (no canvas, no animation) */}
      <div aria-hidden className={`studio-void absolute inset-0 ${mapOn ? "" : "is-on"}`} />
      <div
        className={`studio-map absolute inset-0 z-0 ${mapOn ? "is-on" : ""} ${mapInteractive ? "is-orbit" : "pointer-events-none"}`}
        data-paused={mapPaused ? "1" : "0"}
        data-orbit={mapInteractive ? "1" : "0"}
      >
        <GalaxyCanvas
          lite={LITE_MAP}
          anchor
          locked={!mapInteractive}
          gestures={false}
          budget={attractMap && !mapPaused}
          optics={!attractMap && mapLive}
          idleSpin={mapInteractive && !mapAimed}
          onUserOrbit={onMapOrbit}
          onOrbitEnd={onMapOrbitEnd}
          paused={mapPaused}
          viewShift={mode === "attract" ? STAGE_SHIFT : MAP_SHIFT}
          dimLock={MAP_DIM}
          dprScale={mapDprScale}
        />
      </div>
      {mode !== "ceremony" ? (
        <CockpitHud
          target={(cardView ?? panelView)?.coords ?? null}
          dockFrac={DOCK_FRAC}
          panelW={PANEL_W}
        />
      ) : null}
      {tripoOpen ? (
        <TripoCard
          onTouch={poke}
          onClose={() => {
            poke();
            setTripoOpen(false);
            setTouchTick((n) => n + 1);
            setCardTouch((n) => n + 1);
          }}
        />
      ) : null}

      {/* ui15 carousel: big live 3D stage beside the flying map, leader from the stop's marker */}
      {mode === "attract" && spot ? (
        <CarouselStage
          view={spot}
          ready={spotReady}
          panelW={PANEL_W}
          onExplore={start}
          hint={nebulaHint}
          onHintEnd={endNebulaHint}
          tripo={TRIPO_CREDIT.show ? <TripoBadge onOpen={openTripo} /> : null}
        >
          <Suspense fallback={null}>
            <CivShowcase
              seed={spot.seed}
              hold={!spotReady}
              interactive
              onInput={onPanelInput}
              onDrag={endNebulaHint}
              onStill={keepStillIfNew}
              variant={{ ver: spot.renderVer, quality: CAROUSEL_NEBULA_QUALITY }}
            />
          </Suspense>
        </CarouselStage>
      ) : null}

      {/* the visitor's archive card at its coordinate (wallpaper QR on hold: empty slot) */}
      {mode === "card" && issued ? (
        <MapCard
          key={`a-${issued.code}`}
          view={issued}
          variant="archive"
          thumb={thumbOf(issued.seed)}
          cardImg={cards[issued.code] ?? null}
          onTouch={() => setCardTouch((n) => n + 1)}
          onClose={toAttract}
        />
      ) : null}

      {/* bottom row (map views): 探索新文明 + the Tripo credit */}
      {mode === "card" ? (
        <div className="studio-maprow pointer-events-none absolute bottom-[2.4vh] left-1/2 z-[8] flex -translate-x-1/2 items-center gap-[2.2vw]">
          {TRIPO_CREDIT.show ? (
            <div className="studio-tripo-row pointer-events-none" data-slot="tripo-slot">
              <TripoBadge onOpen={openTripo} />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* create view: ONE centered console — civ panel + the card docked under it */}
      {panel ? (
        <div
          className={`studio-console is-full pointer-events-none absolute inset-0 z-[7] ${mode === "ceremony" ? "is-ceremony" : ""} ${mode === "sign" || mode === "ceremony" ? "is-compact" : ""}`}
          style={{ ["--panel-w" as string]: PANEL_W }}
        >
          {/* ui14: the civ render is FULL-SCREEN (no framed window); HUD overlays the edges */}
          <div ref={panelRef} className="studio-panel absolute inset-0" data-civ-touch-surface>
            <CivPanel view={panelView} bare>
              {showcase}
              {mode !== "scan" && mode !== "ceremony" && panelPending ? (
                <PanelStage
                  kind="linking"
                  line={`${panelView!.coords.l} ${panelView!.coords.b} · ${panelView!.coords.dist}`}
                  lineKey="l"
                />
              ) : null}
              {mode === "scan" && candidate ? (
                <PanelStage
                  kind="scan"
                  line={`${candidate.coords.l} ${candidate.coords.b} · ${candidate.coords.dist}`}
                  lineKey={candidate.seed}
                />
              ) : null}
            </CivPanel>

            {/* Tripo credit (ui11): caption slot under the viewport's bottom-right corner */}
            {TRIPO_CREDIT.show && mode !== "ceremony" ? (
              <div
                className="studio-tripo pointer-events-none absolute z-10"
                data-slot="tripo-slot"
                style={{
                  left: `calc(50% + ${DOCK_FRAC / 2} * ${PANEL_W} + 22px * var(--kt, 1.2))`,
                  bottom: "calc(5vh + 64px * var(--kt, 1.2))",
                }}
              >
                <TripoBadge onOpen={openTripo} />
              </div>
            ) : null}

            {/* dock: bottom-centre overlay on the full-screen render, laid out at 1/k width and
                scaled by k from its bottom centre */}
            <div
              className="studio-dock-slot absolute bottom-[4.4vh] left-1/2 z-10"
              style={{ width: `calc(${DOCK_FRAC} * ${PANEL_W} / var(--kt, 1.2))` }}
            >
              {mode === "scan" && candidate ? (
                <Dock key={`s-${candidate.seed}`}>
                  <div className="flex items-baseline justify-between gap-4">
                    <DockTitle tone="cyan">侦测中 · SCANNING</DockTitle>
                    <p className="font-mono text-xs tracking-[0.16em] text-cyan">
                      <DecodeText
                        text={`${candidate.coords.l} ${candidate.coords.b}`}
                        duration={1400}
                      />
                    </p>
                  </div>
                </Dock>
              ) : null}

              {mode === "reveal" && candidate ? (
                <Dock key={`r-${candidate.seed}`}>
                  <div className="studio-reveal-grid grid gap-5">
                    <div className="min-w-0">
                      <DockTitle>侦测到信号</DockTitle>
                      <dl className="mt-3 grid grid-cols-[3.5rem_1fr] gap-x-3 font-mono text-xs tracking-[0.12em]">
                        <dt className="text-muted">坐标</dt>
                        <dd className="text-cyan">
                          <DecodeText
                            text={`${candidate.coords.l} ${candidate.coords.b}`}
                            delay={260}
                          />
                        </dd>
                      </dl>
                      <button
                        type="button"
                        onClick={toAttract}
                        data-primary-tap
                        onPointerDownCapture={ignoreSecondaryPointer}
                        className="mt-3 inline-flex h-11 min-w-[7.5rem] items-center px-3 font-display text-micro tracking-[0.16em] text-muted touch-manipulation hover:text-ivory focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#9fc9da]/70"
                      >
                        返回轮播
                      </button>
                    </div>
                    <div className="min-w-0">
                      <SignalStats seed={candidate.seed} />
                      {err ? (
                        <p className="mt-2 font-sans text-xs text-danger" role="alert">
                          {err}
                        </p>
                      ) : null}
                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={reroll}
                          disabled={busy}
                          data-primary-tap
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn h-11 min-w-0 flex-1 touch-manipulation font-display text-2xs tracking-[0.14em] text-cyan disabled:opacity-40"
                        >
                          再侦测一次
                        </button>
                        <button
                          type="button"
                          onClick={createDossier}
                          disabled={busy}
                          data-primary-tap
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn is-on h-11 min-w-0 flex-1 touch-manipulation font-display text-2xs tracking-[0.18em] text-cyan-hot disabled:opacity-40"
                        >
                          {busy ? "写入中" : "建立档案"}
                        </button>
                      </div>
                    </div>
                  </div>
                </Dock>
              ) : null}

              {mode === "sign" && issued ? (
                <Dock key={`g-${issued.code}`}>
                  <div className="studio-sign-grid grid gap-5">
                    <div className="flex min-w-0 flex-col">
                      <DockTitle>档案已写入 · 署名</DockTitle>
                      <p className="mt-3 font-sans text-xs leading-relaxed tracking-[0.1em] text-muted">
                        留下发现者署名（可选）。跳过则记为 匿名观测者。
                      </p>
                      <div className="mt-auto flex flex-col gap-2 pt-3">
                        <button
                          type="button"
                          onClick={() => void finishSign(true)}
                          disabled={busy || !nickname.trim()}
                          data-primary-tap
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn is-on h-10 touch-manipulation font-display text-2xs tracking-[0.18em] text-cyan-hot disabled:opacity-40"
                        >
                          {busy ? "写入中" : "确认署名"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void finishSign(false)}
                          disabled={busy}
                          data-primary-tap
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn h-10 touch-manipulation font-display text-2xs tracking-[0.14em] text-muted disabled:opacity-40"
                        >
                          跳过
                        </button>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <Suspense fallback={null}>
                        <TouchKeys
                          value={nickname}
                          cap={12}
                          placeholder="发现者署名"
                          onChange={(next) => {
                            poke();
                            setNickname(next);
                          }}
                        />
                      </Suspense>
                    </div>
                  </div>
                </Dock>
              ) : null}

              {mode === "view" && viewing ? (
                <Dock key={`v-${viewing.view.code}`}>
                  <div className="studio-view-grid grid gap-5" data-slot="view-dock">
                    <div className="min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <DockTitle tone="cyan">文明档案 · 实时观测</DockTitle>
                        <p className="font-mono text-[0.625rem] tracking-[0.2em] text-[#9fc9da]/55">
                          {viewing.view.code}
                        </p>
                      </div>
                      <dl className="mt-3 grid grid-cols-[3.5rem_1fr] gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em]">
                        <dt className="text-muted">坐标</dt>
                        <dd className="whitespace-nowrap text-cyan">
                          <DecodeText
                            text={`${viewing.view.coords.l} ${viewing.view.coords.b}`}
                            delay={200}
                          />{" "}
                          <span className="text-muted">{viewing.view.coords.dist}</span>
                        </dd>
                        <dt className="text-muted">发现者</dt>
                        <dd className="font-sans tracking-[0.1em] text-ivory">
                          {viewing.view.nickname?.trim() || "匿名观测者"}
                        </dd>
                        {discoveryTime(viewing.view.createdAt) ? (
                          <>
                            <dt className="text-muted">发现于</dt>
                            <dd className="text-cyan/90">
                              {discoveryTime(viewing.view.createdAt)}
                            </dd>
                          </>
                        ) : null}
                      </dl>
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <p className="font-display text-micro tracking-[0.18em] text-[#9fc9da]/60">
                        只读观测 · 拖动旋转 · 双指缩放
                      </p>
                      <div className="mt-auto flex gap-2 pt-3">
                        <button
                          type="button"
                          onClick={closeView}
                          data-primary-tap
                          data-slot="view-back"
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn h-12 min-w-0 flex-1 touch-manipulation font-display text-2xs tracking-[0.16em] text-cyan"
                        >
                          {viewing.from === "card" ? "返回档案卡" : "返回星图"}
                        </button>
                        <button
                          type="button"
                          onClick={start}
                          data-primary-tap
                          data-slot="view-explore"
                          onPointerDownCapture={ignoreSecondaryPointer}
                          className="hud-btn is-amber h-12 min-w-0 flex-[1.25] touch-manipulation flex-col !items-start justify-center px-4 text-left"
                        >
                          <span className="block font-display text-micro tracking-[0.16em] text-cyan">
                            轻触开始
                          </span>
                          <span className="block font-sans text-sm tracking-[0.08em] text-ivory">
                            探索新文明
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Dock>
              ) : null}

              {mode === "ceremony" && issued ? (
                <Dock key={`c-${issued.code}`} amber>
                  <div className="flex items-baseline justify-between gap-4">
                    <DockTitle>档案写入 · 归集至星图</DockTitle>
                    <p className="font-mono text-xs tracking-[0.16em] text-path-hot">
                      {`${issued.coords.l} ${issued.coords.b} · ${issued.coords.dist}`}
                    </p>
                  </div>
                </Dock>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {mode === "ceremony" && issued && cerOrigin ? (
        <Ceremony
          view={issued}
          origin={cerOrigin}
          reduced={!!reducedMotion()}
          arrived={navArrived === issued.code}
          onMapOn={ceremonyMapOn}
          onCollapsed={() => setCerCollapsed(true)}
          onDone={ceremonyDone}
        />
      ) : null}

      {mode === "attract" && loadedClaims && !spot ? (
        <div
          className="studio-console pointer-events-none absolute left-1/2 top-[22vh] z-[7] -translate-x-1/2"
          style={{ ["--panel-w" as string]: PANEL_W }}
        >
          <div className="studio-empty relative mx-auto w-full px-10 pb-8 pt-9">
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
                <rect
                  x="0"
                  y="0"
                  width="100"
                  height="100"
                  stroke="#9fc9da"
                  strokeOpacity="0.28"
                  vectorEffect="non-scaling-stroke"
                  className="dk-draw"
                />
                <path
                  d="M0 12V0h8M92 0h8v12M100 88v12h-8M8 100H0V88"
                  stroke="#d3e0e7"
                  strokeOpacity="0.7"
                  vectorEffect="non-scaling-stroke"
                  className="dk-draw dk-d2"
                />
                <path
                  d="M8 0h18"
                  stroke="#e2a463"
                  vectorEffect="non-scaling-stroke"
                  className="dk-draw dk-d3"
                />
              </g>
            </svg>
            <p className="relative font-display text-micro tracking-[0.2em] text-path">
              文明档案 · 空星图
            </p>
            <span className="relative mt-1 block h-px w-14 bg-[#e2a463]" />
            <p className="relative mt-5 font-sans text-base tracking-[0.08em] text-ivory/85">
              星图上还没有被发现的文明。
            </p>
            <p className="relative mt-2 font-mono text-[0.625rem] tracking-[0.22em] text-[#9fc9da]/45">
              READY · AWAIT FIRST CONTACT
            </p>
            <button
              type="button"
              onClick={start}
              data-primary-tap
              onPointerDownCapture={ignoreSecondaryPointer}
              className="create-call slant pointer-events-auto relative z-10 mt-7 min-h-[5.5rem] w-[16rem] px-6 pb-4 pt-5 text-left touch-manipulation focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f0b878]/80"
            >
              <PlateStroke amber />
              <Mark kind="chevron" />
              <p className="font-display text-micro tracking-[0.16em] text-cyan">轻触开始</p>
              <p className="mt-1 font-sans text-lg tracking-[0.06em] text-ivory">探索新文明</p>
              <span className="mt-2 block h-px w-14 bg-[#e2a463]" />
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}

/** Decorative hairline signal readouts for the reveal card (seed-stable numbers, no meaning claimed). */
function SignalStats({ seed }: { seed: number }) {
  let h = (seed ^ 0x9e3779b9) >>> 0;
  const r = () => {
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
    h = (h ^ (h >>> 12)) >>> 0;
    return h / 4294967296;
  };
  const cells = [
    ["SNR", `${(18 + r() * 14).toFixed(1)} dB`],
    ["Δν", `${r() < 0.5 ? "−" : "+"}${(r() * 0.004).toFixed(4)}`],
    ["POL", `${Math.round(r() * 180)}°`],
    ["EPOCH", `J${(2026 + r()).toFixed(2)}`],
  ];
  return (
    <div
      className="signal-stats mt-4 grid grid-cols-4 gap-2 border-t border-[#9fc9da]/15 pt-3 font-mono text-[0.625rem] tracking-[0.16em]"
      aria-hidden
    >
      {cells.map(([k, v], i) => (
        <div key={k} className="min-w-0">
          <p className="text-[0.5625rem] tracking-[0.24em] text-[#9fc9da]/45">{k}</p>
          <span className="mt-1 block h-px w-4 bg-[#9fc9da]/25" />
          <p className="mt-1 whitespace-nowrap text-ivory/75">
            <DecodeText text={v!} delay={420 + i * 90} />
          </p>
        </div>
      ))}
    </div>
  );
}
