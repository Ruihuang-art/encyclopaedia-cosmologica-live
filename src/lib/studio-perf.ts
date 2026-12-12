/**
 * `?perf=1` (studio, QA only): main-thread long-task log + scan / flight / civ-render timeline +
 * map render cost. Everything goes to the console as `[perf] …` lines and to `window.__studioPerf`
 * (`.log`, `.summary(fromMs, toMs)`, `.map`). Zero cost when the flag is off.
 * Real-GPU check: open /studio?perf=1, press 探索新文明 / 再侦测一次, then in DevTools run
 * `__studioPerf.report()`.
 */
type Ev = { t: number; ev: string; d?: unknown };

const perfParam = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("perf") : null;
export const perfOn = perfParam === "1" || perfParam === "2";
/** `?perf=2`: gl.finish() after each map render → per-frame time includes the GPU raster (perturbs pipelining; measurement only) */
const perfFinish = perfParam === "2";

const log: Ev[] = [];
/** map renderer: per-frame CPU (submit) time of gl.render, frames rendered */
const map = { frames: 0, ms: 0, max: 0, samples: [] as number[] };

export function perfMark(ev: string, d?: unknown) {
  if (!perfOn) return;
  const t = performance.now();
  log.push({ t, ev, d });
  console.log(`[perf] ${(t / 1000).toFixed(2)}s ${ev}`, d === undefined ? "" : JSON.stringify(d));
}

export function perfMapFrame(ms: number) {
  if (!perfOn) return;
  map.frames++;
  map.ms += ms;
  if (ms > map.max) map.max = ms;
  map.samples.push(performance.now(), ms);
  if (map.samples.length > 20000) map.samples.splice(0, 2000);
}

function summary(from = 0, to = Infinity) {
  const lt = log.filter((e) => e.ev === "longtask" && e.t >= from && e.t <= to);
  const durs = lt.map((e) => (e.d as { dur: number }).dur);
  let frames = 0;
  let ms = 0;
  for (let i = 0; i < map.samples.length; i += 2) {
    const t = map.samples[i]!;
    if (t >= from && t <= to) {
      frames++;
      ms += map.samples[i + 1]!;
    }
  }
  const span = (Math.min(to, performance.now()) - from) / 1000;
  return {
    longtasks: lt.length,
    longtaskMs: Math.round(durs.reduce((a, b) => a + b, 0)),
    maxLongtaskMs: Math.round(Math.max(0, ...durs)),
    mapFrames: frames,
    mapFps: span > 0 ? +(frames / span).toFixed(2) : 0,
    mapMsPerFrame: frames ? +(ms / frames).toFixed(2) : 0,
    mapMsPerSec: span > 0 ? +(ms / span).toFixed(1) : 0,
  };
}

if (perfOn) {
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        const a = (e as PerformanceEntry & { attribution?: { containerType?: string; containerSrc?: string }[] })
          .attribution?.[0];
        log.push({
          t: e.startTime,
          ev: "longtask",
          d: { dur: Math.round(e.duration), in: a?.containerType || "window", src: (a?.containerSrc || "").slice(-40) },
        });
      }
    }).observe({ type: "longtask", buffered: true });
  } catch {
    /* longtask API unavailable */
  }
  (window as unknown as { __studioPerf: unknown }).__studioPerf = {
    log,
    map,
    summary,
    report() {
      const marks = log.filter((e) => e.ev !== "longtask").map((e) => `${(e.t / 1000).toFixed(2)}s ${e.ev} ${e.d === undefined ? "" : JSON.stringify(e.d)}`);
      const scans = log.filter((e) => e.ev === "scan:start").map((e) => ({ at: +(e.t / 1000).toFixed(2), ...summary(e.t, e.t + 12000) }));
      return { marks, total: summary(), scans };
    },
  };
}

/** perf only: wrap a renderer's render() and report the summed per-frame CPU time */
export function perfWrapRenderer(gl: { render: (...a: never[]) => unknown; getContext?: () => { finish(): void } }) {
  if (!perfOn) return;
  const orig = gl.render.bind(gl) as (...a: unknown[]) => unknown;
  const ctx = perfFinish ? gl.getContext?.() : null;
  let pending = 0;
  (gl as { render: (...a: unknown[]) => unknown }).render = (...a: unknown[]) => {
    const t = performance.now();
    const r = orig(...a);
    ctx?.finish();
    pending += performance.now() - t;
    return r;
  };
  const tick = () => {
    if (pending > 0) perfMapFrame(pending);
    pending = 0;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * `?perf=1` HUD (top-right, pointer-events none): what the visitor sees, measured on this machine.
 *  - studio: fps + frame interval p50 / p95 / max over the last ~4 s (rAF → rAF of THIS page: map + iframes share the
 *    main thread, so any long task shows up here as a long frame), long tasks (count / total ms; last 10 s: count, max).
 *  - civ: the 3D civ page on screen (his render loop, via its own ?perf=1 probe): fps, JS ms p50/p95, draw calls, tris;
 *    plus how many civ pages exist / are hidden / are drawing every frame.
 * `__studioPerf.hud()` returns the same numbers as an object (copy-paste for reports).
 */
type CivStats = { fps: number; frameMsP50: number; frameMsP95: number; jsMsP50: number; jsMsP95: number; draws: number | null; tris: number | null; hidden?: boolean; skipped?: number };
if (perfOn && typeof window !== "undefined") {
  const iv: number[] = [];
  let last = 0;
  const tick = (t: number) => {
    if (last) {
      iv.push(t - last);
      if (iv.length > 240) iv.shift();
    }
    last = t;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  const pct = (a: number[], q: number) => {
    if (!a.length) return 0;
    const s = a.slice().sort((x, y) => x - y);
    return s[Math.min(s.length - 1, Math.floor(q * s.length))]!;
  };
  const civ = () => {
    const out = { pages: 0, hidden: 0, drawing: 0, shown: null as CivStats | null };
    for (const f of Array.from(document.querySelectorAll<HTMLIFrameElement>('iframe[title="civ"]'))) {
      out.pages++;
      try {
        const w = f.contentWindow as (Window & { __perfHud?: { stats(): CivStats }; __civHidden?: boolean; __kioskGate?: { paused: boolean } }) | null;
        const hid = !!w?.__civHidden;
        if (hid) out.hidden++;
        if (!hid && !w?.__kioskGate?.paused) out.drawing++;
        if (!hid && Number(getComputedStyle(f).opacity) > 0.5 && w?.__perfHud) out.shown = w.__perfHud.stats();
      } catch {
        /* navigating */
      }
    }
    return out;
  };
  const abBefore = new URLSearchParams(window.location.search).get("civab") === "before"; // pigDemo CIV_AB_BEFORE
  const hud = () => {
    const now = performance.now();
    const lt = log.filter((e) => e.ev === "longtask") as { t: number; d: { dur: number } }[];
    const lt10 = lt.filter((e) => e.t > now - 10000);
    const mean = iv.length ? iv.reduce((a, b) => a + b, 0) / iv.length : 0;
    return {
      build: abBefore ? "before" : "after",
      fps: mean ? +(1000 / mean).toFixed(1) : 0,
      frameMsP50: +pct(iv, 0.5).toFixed(1),
      frameMsP95: +pct(iv, 0.95).toFixed(1),
      frameMsMax: +Math.max(0, ...iv).toFixed(1),
      longTasks: lt.length,
      longTaskMs: Math.round(lt.reduce((a, e) => a + e.d.dur, 0)),
      longTasks10s: lt10.length,
      longTaskMax10s: Math.round(Math.max(0, ...lt10.map((e) => e.d.dur))),
      civ: civ(),
    };
  };
  (window as unknown as { __studioPerf: { hud?: unknown } }).__studioPerf.hud = hud;
  const el = document.createElement("div");
  el.id = "studio-perf-hud";
  el.style.cssText =
    "position:fixed;right:8px;top:8px;z-index:2147483647;pointer-events:none;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#9fe8c8;background:rgba(0,0,0,.66);padding:5px 8px;border:1px solid rgba(159,232,200,.35);white-space:pre";
  const mount = () => (document.body ? document.body.appendChild(el) : window.setTimeout(mount, 100));
  mount();
  window.setInterval(() => {
    const h = hud();
    const c = h.civ.shown;
    el.textContent =
      `[${abBefore ? "BEFORE" : "after"} build] PAGE fps ${h.fps}  frame p50 ${h.frameMsP50} / p95 ${h.frameMsP95} / max ${h.frameMsMax} ms\n` +
      `long tasks ${h.longTasks} (${h.longTaskMs} ms)  last 10 s: ${h.longTasks10s}, max ${h.longTaskMax10s} ms\n` +
      `CIV pages ${h.civ.pages} (hidden ${h.civ.hidden}, drawing ${h.civ.drawing})` +
      (c ? `\nCIV fps ${c.fps}  JS ${c.jsMsP50} / ${c.jsMsP95} ms  draws ${c.draws}  tris ${(c.tris ?? 0).toLocaleString()}` : "");
  }, 500);
}
