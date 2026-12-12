/**
 * Cinema pre-roll gate: the show clock stays parked at 0 while the HUD boot animation plays over the
 * mounting canvas; it starts only once the scene has compiled + rendered a few frames, the optics
 * chunk is in and fonts are ready (or a safety cap elapses). Module flags, no store churn.
 *
 * The post-FX composer is bound via `releaseOpticsMount()` while the veil is still fully up (as soon
 * as the chunk is in, alongside the scene's own first compile), and the boot only leaves after it has rendered
 * OPTICS_SETTLE_FRAMES — so the ~400ms first composer bind/compile never lands on the reveal.
 */
export const bootGate = { frames: 0, optics: false, fonts: false, opticsMount: false, opticsMountFrame: 0 };

/** frames the composer must have rendered behind the still-opaque veil before the boot may leave */
export const OPTICS_SETTLE_FRAMES = 24;

declare global {
  interface Window {
    __bootT0?: number;
    __bootPerf?: { samples: number[]; longtasks: { t: number; dur: number }[]; marks?: { k: string; t: number }[] };
  }
}

/** shared animation epoch so the route fallback and the in-app overlay continue the same timeline */
export function bootEpoch() {
  if (typeof window === "undefined") return 0;
  if (window.__bootT0 == null) window.__bootT0 = performance.now();
  return window.__bootT0;
}

export const BOOT_MIN_MS = 2800;
export const BOOT_MAX_MS = 14000;
export const BOOT_FRAMES = 30;

export function bootReady() {
  return (
    bootGate.frames >= BOOT_FRAMES &&
    bootGate.optics &&
    bootGate.fonts &&
    bootGate.opticsMount &&
    bootGate.frames - bootGate.opticsMountFrame >= OPTICS_SETTLE_FRAMES
  );
}

/** chunk in: bind the composer immediately, inside the existing preboot compile window, so the
 * scene never shows a raw (pre-optics) look that then snaps to the graded one */
export function opticsMountDue() {
  return !bootGate.opticsMount && bootGate.optics;
}

const opticsMountListeners = new Set<() => void>();

/** Bind the post-FX composer (called behind the veil once warm; idempotent). */
/** QA: timestamp a boot milestone into window.__bootPerf.marks */
export function bootMark(k: string) {
  if (typeof window === "undefined" || !window.__bootPerf) return;
  (window.__bootPerf.marks ??= []).push({ k, t: performance.now() });
}

export function releaseOpticsMount() {
  if (bootGate.opticsMount) return;
  bootMark("opticsMount");
  bootGate.opticsMount = true;
  bootGate.opticsMountFrame = bootGate.frames;
  for (const fn of opticsMountListeners) fn();
}

export function onOpticsMount(fn: () => void) {
  opticsMountListeners.add(fn);
  if (bootGate.opticsMount) fn();
  return () => {
    opticsMountListeners.delete(fn);
  };
}

/** QA: sample rAF dt + longtasks during the boot window into window.__bootPerf. */
export function armBootPerf() {
  if (typeof window === "undefined") return;
  const samples: number[] = [];
  const longtasks: { t: number; dur: number }[] = [];
  window.__bootPerf = { samples, longtasks, marks: [{ k: "epoch", t: bootEpoch() }, { k: "timeOrigin", t: performance.timeOrigin }] };
  let last = performance.now();
  let raf = 0;
  const loop = (now: number) => {
    samples.push(now - last);
    last = now;
    if (now - bootEpoch() < BOOT_MAX_MS + 2000) raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  try {
    const obs = new PerformanceObserver((list) => {
      for (const e of list.getEntries()) longtasks.push({ t: e.startTime, dur: e.duration });
    });
    obs.observe({ type: "longtask", buffered: true });
    window.setTimeout(() => obs.disconnect(), BOOT_MAX_MS + 3000);
  } catch {
    /* longtask API unavailable */
  }
  return () => cancelAnimationFrame(raf);
}

/**
 * Ship-chrome hold: the peripheral HUD assembly (hull sweep, edge runners, side/foot unfold) is
 * parked on its first frame until the show has started and the start long task has passed, so the
 * whole assembly plays from 0 on smooth frames instead of stalling mid-sweep.
 */
let shipGo = false;
const shipGoListeners = new Set<() => void>();
export function shipReleased() {
  return shipGo;
}
export function releaseShip() {
  if (shipGo) return;
  shipGo = true;
  bootMark("shipGo");
  for (const fn of shipGoListeners) fn();
}
export function onShipRelease(fn: () => void) {
  shipGoListeners.add(fn);
  return () => {
    shipGoListeners.delete(fn);
  };
}
/** resolve once rAF has delivered `need` consecutive frames under `maxDt` ms (or `capMs` passes) */
export function waitSmoothFrames(need = 12, maxDt = 24, capMs = 2000) {
  return new Promise<void>((resolve) => {
    const t0 = performance.now();
    let last = t0;
    let ok = 0;
    const loop = (now: number) => {
      ok = now - last <= maxDt ? ok + 1 : 0;
      last = now;
      if (ok >= need || now - t0 > capMs) resolve();
      else requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}
