/**
 * Bridge to 猪's own demo page, embedded as-is (public/civ/demo, built from
 * vendor/nebula-demo with his toolchain). We never edit his code: the page gets
 * `?seed=` (his own URL param), his HUD is hidden with an injected stylesheet,
 * and everything else is read through his debug hook `window.__nebulaDemo`.
 */
import { GLYPH_SEGMENTS } from "@/lib/studio-config";
import { perfOn } from "@/lib/studio-perf";

export const DEMO_URL = "/civ/demo/index.html";

/** His HUD panels / status line / drop zone — hidden in the kiosk (no sliders, no debug text). */
const HIDE_CSS = "#hud-controls,#hud-perf,#status,#drop-zone,#perf-hud-pp{display:none!important}";
/** Kiosk multi-touch: canvas owns pinch/orbit; browser must not zoom the iframe page. */
const TOUCH_CSS =
  "html,body,#c{touch-action:none;overscroll-behavior:none;-ms-touch-action:none}" +
  "html,body{margin:0;overflow:hidden;width:100%;height:100%}" +
  "#c{position:fixed;inset:0;width:100%;height:100%;touch-action:none}";
/** THREE.TOUCH — ONE = rotate, TWO = pinch-zoom + two-finger pan (OrbitControls default). */
const TOUCH_ONE = 0; // ROTATE
const TOUCH_TWO = 2; // DOLLY_PAN

export type DemoHook = {
  camera: {
    position: { set: (x: number, y: number, z: number) => void; copy: (v: unknown) => void };
    fov: number;
    updateProjectionMatrix: () => void;
  };
  controls: {
    target: { set: (x: number, y: number, z: number) => void; copy: (v: unknown) => void };
    update: () => void;
    autoRotate: boolean;
    enabled: boolean;
    enablePan?: boolean;
    enableZoom?: boolean;
    /** THREE.TOUCH map — ONE finger / TWO fingers */
    touches?: { ONE: number; TWO: number };
  };
  getNebula: () => unknown;
  getConfig: () => unknown;
  /** pc28+: deterministic unoccluded first view per seed */
  getHeroView?: () => {
    position: [number, number, number] | { x: number; y: number; z: number };
    target: [number, number, number] | { x: number; y: number; z: number };
    fov?: number;
  } | null;
  /** pc28+: metadata of the hero view his page applied (null before it ran) */
  getHeroMeta?: () => unknown;
};
type DemoWindow = Window & { __nebulaDemo?: DemoHook };

/**
 * Render versions of his page (CHUNK 14). Claims store the version they were archived under
 * (claims.render_ver); an archived civ is always re-rendered with ITS build so it never silently
 * changes. "pc28" = frozen release-pc28 build (/civ/demo-pc28/, no quality switch);
 * "pc29q" = current build (/civ/demo/: jwst13 dust + companion forms + ?quality=perf|full).
 */
export type RenderVer = "pc28" | "pc29q";
export const RENDER_VER: RenderVer = "pc29q";
export type RenderQuality = "full" | "perf";
export type DemoVariant = { ver?: RenderVer | string | null; quality?: RenderQuality };
const DEMO_DIRS: Record<RenderVer, string> = { pc28: "/civ/demo-pc28/index.html", pc29q: DEMO_URL };
/**
 * ui17 (user decision): pc28-archived claims are displayed with the CURRENT build too (rows keep
 * render_ver = 'pc28'; /civ/demo-pc28 stays in the build but is no longer routed to). Set true to
 * route pc28 claims back to the frozen build.
 */
export const ROUTE_PC28 = false;
export const normVer = (v?: string | null): RenderVer =>
  ROUTE_PC28 && v === "pc28" ? "pc28" : RENDER_VER;
/** quality only exists from pc29q on (pc28 ignores it anyway; we don't append it there) */
/**
 * perf A/B (studio-claim, PC fps test): `/studio?civab=before` embeds the pre-fix demo bundle (/civ/demo-before/, frozen
 * copy of the build before the perf work) instead of /civ/demo/ — same seeds, same studio — so before/after fps can be
 * compared on the same machine. The before page ignores the studio's hidden-page throttle (it predates it).
 */
const CIV_AB_BEFORE = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("civab") === "before";
export const demoSrc = (seed: number, v: DemoVariant = {}) => {
  const ver = normVer(v.ver);
  if (CIV_AB_BEFORE && ver !== "pc28") {
    const q = v.quality ? `&quality=${v.quality}` : "";
    return `/civ/demo-before/index.html?seed=${seed >>> 0}${q}${GLYPH_SEGMENTS ? "&glyphseg=1" : ""}${perfOn ? "&perf=1" : ""}`;
  }
  const q = ver !== "pc28" && v.quality ? `&quality=${v.quality}` : "";
  const gs = ver !== "pc28" && GLYPH_SEGMENTS ? "&glyphseg=1" : ""; // GLYPHSEG tiles (studio-config GLYPH_SEGMENTS)
  const pf = perfOn && ver !== "pc28" ? "&perf=1" : ""; // studio ?perf=1 → the civ page's frame probe (its HUD is hidden; the studio HUD shows it)
  return `${DEMO_DIRS[ver]}?seed=${seed >>> 0}${q}${gs}${pf}`;
};
type QualityNebula = {
  setRenderQuality?: (q: RenderQuality) => void;
  getRenderQuality?: () => RenderQuality;
};
/** Runtime switch on an already-loaded pc29q page (his `nebula.setRenderQuality`); false if unavailable. */
export function setDemoQuality(frame: HTMLIFrameElement | null, q: RenderQuality): boolean {
  try {
    const neb = hookOf(frame)?.getNebula?.() as QualityNebula | null | undefined;
    if (!neb?.setRenderQuality) return false;
    if (neb.getRenderQuality?.() !== q) neb.setRenderQuality(q);
    return true;
  } catch {
    return false;
  }
}

export function hideHud(frame: HTMLIFrameElement) {
  try {
    const doc = frame.contentDocument;
    const root = doc?.head || doc?.documentElement; // null while a page is being swapped in
    if (!doc || !root || doc.getElementById("kiosk-hide")) return;
    const st = doc.createElement("style");
    st.id = "kiosk-hide";
    st.textContent = HIDE_CSS;
    root.appendChild(st);
  } catch {
    /* page mid-navigation: next poll */
  }
}

export const hookOf = (frame: HTMLIFrameElement | null): DemoHook | null =>
  ((frame?.contentWindow as DemoWindow | null)?.__nebulaDemo as DemoHook | undefined) ?? null;

/** Frames his page must render after the bake before we show it: pc28's heroTick re-scores the
 *  hero view 8 frames after the bake (deterministic final first view) — wait a little longer. */
const SETTLE_FRAMES = 12;

/**
 * Ready = his volume is loaded AND baked (status line `.ready`, `uBaked`), plus SETTLE_FRAMES of
 * his frames so pc28 has already moved the camera to its final hero view (no visible jump).
 */
export function demoReady(frame: HTMLIFrameElement | null): boolean {
  try {
    return demoReadyUnsafe(frame);
  } catch {
    return false;
  }
}
function demoReadyUnsafe(frame: HTMLIFrameElement | null): boolean {
  const h = hookOf(frame);
  const neb = h?.getNebula?.() as { uniforms?: { uBaked?: { value: number } } } | null | undefined;
  if (!frame || !h || !neb) return false;
  const st = frame.contentDocument?.getElementById("status");
  const statusOk =
    !!st && st.classList.contains("ready") && !/烘焙|加载|上传/.test(st.textContent || "");
  const baked = neb.uniforms?.uBaked ? neb.uniforms.uBaked.value > 0.5 : statusOk;
  if (!statusOk || !baked) return false;
  if (frame.dataset.settled === "1") return true;
  if (!frame.dataset.settling) {
    frame.dataset.settling = "1";
    const win = frame.contentWindow;
    let n = 0;
    const tick = () => {
      if (++n >= SETTLE_FRAMES) frame.dataset.settled = "1";
      else win?.requestAnimationFrame(tick);
    };
    win?.requestAnimationFrame(tick);
  }
  return false;
}

export function demoCanvas(frame: HTMLIFrameElement | null): HTMLCanvasElement | null {
  return (frame?.contentDocument?.getElementById("c") as HTMLCanvasElement | null) ?? null;
}

/**
 * Kiosk multi-touch on 猪's OrbitControls:
 * one-finger drag = rotate (unchanged); two-finger pinch = zoom; two-finger drag = pan.
 * Injects touch-action:none and non-passive preventDefault so Chrome/Safari do not steal the pinch.
 */
export function prepareDemoTouch(frame: HTMLIFrameElement) {
  try {
    const doc = frame.contentDocument;
    const win = frame.contentWindow;
    if (!doc || !win) return;
    const root = doc.head || doc.documentElement;
    if (root && !doc.getElementById("kiosk-touch")) {
      const st = doc.createElement("style");
      st.id = "kiosk-touch";
      st.textContent = TOUCH_CSS;
      root.appendChild(st);
    }
    const h = hookOf(frame);
    if (h?.controls) {
      h.controls.enablePan = true;
      h.controls.enableZoom = true;
      h.controls.touches = { ONE: TOUCH_ONE, TWO: TOUCH_TWO };
    }
    const canvas = demoCanvas(frame);
    if (canvas && canvas.dataset.kioskTouch !== "1") {
      canvas.dataset.kioskTouch = "1";
      const stop = (e: TouchEvent) => {
        // Let OrbitControls see the event; block browser zoom/scroll.
        if (e.cancelable) e.preventDefault();
      };
      canvas.addEventListener("touchstart", stop, { passive: false });
      canvas.addEventListener("touchmove", stop, { passive: false });
      // Safari iframe pinch
      canvas.addEventListener("gesturestart", stop as EventListener, { passive: false });
      canvas.addEventListener("gesturechange", stop as EventListener, { passive: false });
    }
  } catch {
    /* page mid-navigation */
  }
}

/**
 * Copy his latest frame. Our rAF callback is queued after his animate() (which
 * re-queues itself first thing each frame), so it runs right after his render in
 * the same frame, before the drawing buffer is presented/cleared.
 */
export function grabFrame(
  frame: HTMLIFrameElement,
  width?: number,
): Promise<HTMLCanvasElement | null> {
  return new Promise((resolve) => {
    const win = frame.contentWindow;
    const src = demoCanvas(frame);
    if (!win || !src) return resolve(null);
    win.requestAnimationFrame(() => {
      try {
        const w = width ?? src.width;
        const h = Math.round((w * src.height) / Math.max(1, src.width));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d")!.drawImage(src, 0, 0, w, h);
        resolve(c);
      } catch {
        resolve(null);
      }
    });
  });
}

const v3 = (v: [number, number, number] | { x: number; y: number; z: number }) =>
  Array.isArray(v) ? v : [v.x, v.y, v.z];

/**
 * Put his camera on his hero view (pc28 API, computeHeroView) if the page provides one — same as his
 * own heroTick (position + target; fov is his camera's). Used by the wallpaper page only: the visible
 * page already starts at the hero view by itself.
 */
export function applyHeroView(frame: HTMLIFrameElement | null, opts?: { fovk?: number }): boolean {
  const h = hookOf(frame);
  const hv = h?.getHeroView?.();
  if (!h || !hv) return false;
  const p = v3(hv.position);
  const t = v3(hv.target);
  h.camera.position.set(p[0]!, p[1]!, p[2]!);
  h.controls.target.set(t[0]!, t[1]!, t[2]!);
  if (hv.fov) {
    h.camera.fov = hv.fov;
    h.camera.updateProjectionMatrix();
  }
  // wallpaper only: uniform zoom-out (same camera, wider FOV) so the whole structure fits
  const k = opts?.fovk ?? 1;
  if (k !== 1) {
    const fov0 = h.camera.fov;
    h.camera.fov = (2 * Math.atan(Math.tan((fov0 * Math.PI) / 360) * k) * 180) / Math.PI;
    h.camera.updateProjectionMatrix();
  }
  h.controls.update();
  return true;
}

/** Interaction inside the embedded page (orbit / zoom on his canvas). */
export function onDemoInput(
  frame: HTMLIFrameElement,
  cb: () => void,
  onDrag?: () => void,
): () => void {
  let doc: Document | null = null;
  try {
    doc = frame.contentDocument;
  } catch {
    doc = null;
  }
  if (!doc) return () => undefined;
  const evs = ["pointerdown", "pointermove", "wheel", "touchstart", "touchmove"] as const;
  let ox = 0;
  let oy = 0;
  let armed = false;
  const point = (e: Event) => {
    if (e.type.startsWith("touch")) {
      const t = (e as TouchEvent).touches[0] ?? (e as TouchEvent).changedTouches[0];
      return t ? { x: t.clientX, y: t.clientY } : null;
    }
    const p = e as PointerEvent;
    return { x: p.clientX, y: p.clientY };
  };
  const h = (e: Event) => {
    if (e.type === "pointermove" && !(e as PointerEvent).buttons) return;
    cb();
    if (!onDrag) return;
    const p = point(e);
    if (!p) return;
    if (e.type === "pointerdown" || e.type === "touchstart") {
      ox = p.x;
      oy = p.y;
      armed = true;
      return;
    }
    // a real drag, not a tap: the carousel hint dismisses on this, not on a poke
    if ((e.type === "pointermove" || e.type === "touchmove") && armed && Math.hypot(p.x - ox, p.y - oy) >= 14) {
      armed = false;
      onDrag();
    }
  };
  evs.forEach((t) => doc.addEventListener(t, h, { passive: true }));
  return () => evs.forEach((t) => doc.removeEventListener(t, h));
}

/**
 * perf: tell his page whether it is on screen. A loaded-but-hidden page (warm preload, held behind a map flight,
 * outgoing) keeps its loop alive (bake, hero view, readiness) but draws only every 15th frame (main.js hiddenSkipFrame),
 * so a page loading in the background no longer renders full frames under the visible civ + map.
 */
export function setDemoHidden(frame: HTMLIFrameElement | null, hidden: boolean) {
  try {
    const win = frame?.contentWindow as (Window & { __civHidden?: boolean }) | null | undefined;
    if (win && win.__civHidden !== hidden) win.__civHidden = hidden;
  } catch {
    /* page mid-navigation */
  }
}

type RafGate = {
  paused: boolean;
  q: FrameRequestCallback[];
  orig: (cb: FrameRequestCallback) => number;
};
/**
 * Pause / resume his render loop from outside (no edit of his code): his page's
 * window.requestAnimationFrame is wrapped once; while paused the next frame callback is parked, so
 * his loop (render + bloom passes) stops costing GPU/main-thread time. Used for pages that are
 * loaded but hidden (warm preload, held behind a map flight, outgoing). Resume re-queues it.
 */
export function setDemoPaused(frame: HTMLIFrameElement | null, paused: boolean) {
  try {
    const win = frame?.contentWindow as (Window & { __kioskGate?: RafGate }) | null | undefined;
    if (!win) return;
    let g = win.__kioskGate;
    if (!g) {
      if (!paused) return;
      const orig = win.requestAnimationFrame.bind(win);
      const gate: RafGate = { paused: false, q: [], orig };
      win.requestAnimationFrame = (cb: FrameRequestCallback) => {
        if (gate.paused) {
          gate.q.push(cb);
          return 0;
        }
        return orig(cb);
      };
      win.__kioskGate = g = gate;
    }
    if (g.paused === paused) return;
    g.paused = paused;
    if (!paused) for (const cb of g.q.splice(0)) g.orig(cb);
  } catch {
    /* page mid-navigation */
  }
}

/** ui17: the page currently ON SCREEN per seed (CivShowcase registers its promoted page) — the
 *  archive-card capture grabs the visitor's civ from the full-quality create page */
const SHOWN = new Map<number, HTMLIFrameElement>();
export function registerShownFrame(seed: number, f: HTMLIFrameElement | null) {
  if (f) SHOWN.set(seed >>> 0, f);
  else SHOWN.delete(seed >>> 0);
}
export const shownFrame = (seed: number) => SHOWN.get(seed >>> 0) ?? null;
