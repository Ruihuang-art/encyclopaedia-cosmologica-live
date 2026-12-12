// studio-claim perf probe: ?perf=1 → small HUD (top-left) + window.__perfHud.stats()
// fps, frame interval p50/p95 (rAF to rAF — what the eye sees as stutter), JS ms of the render loop p50/p95,
// draw calls + triangles of the last frame (renderer.info, all passes), long tasks (> 50 ms main-thread blocks).
// Zero cost when the flag is off (nothing is installed).
const WIN = 240; // frames kept for percentiles (~4 s at 60 fps)
export function installPerfHud({ getInfo, getExtra = () => null, visible = true } = {}) {
  const st = { iv: [], js: [], lt: [], last: 0, frames: 0, t0: performance.now(), cur: null };
  const push = (a, v) => { a.push(v); if (a.length > WIN) a.shift(); };
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) st.lt.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true }); } catch { /* no longtask API */ }
  const pct = (a, q) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
  const api = {
    frameStart() { const now = performance.now(); if (st.last) push(st.iv, now - st.last); st.last = now; st.cur = now; st.frames++; },
    frameEnd() { if (st.cur != null) push(st.js, performance.now() - st.cur); st.cur = null; },
    stats() {
      const now = performance.now(); const info = getInfo?.() || {};
      const lt10 = st.lt.filter((x) => x[0] > now - 10000);
      const ivP50 = pct(st.iv, 0.5);
      return {
        fps: ivP50 > 0 ? +(1000 / (st.iv.reduce((a, b) => a + b, 0) / st.iv.length)).toFixed(1) : 0,
        frameMsP50: +ivP50.toFixed(1), frameMsP95: +pct(st.iv, 0.95).toFixed(1), frameMsMax: +Math.max(0, ...st.iv).toFixed(1),
        jsMsP50: +pct(st.js, 0.5).toFixed(2), jsMsP95: +pct(st.js, 0.95).toFixed(2),
        build: 'after', draws: info.calls ?? null, tris: info.triangles ?? null,
        longTasks: st.lt.length, longTaskMs: Math.round(st.lt.reduce((a, x) => a + x[1], 0)), longTasks10s: lt10.length, longTaskMax10s: Math.round(Math.max(0, ...lt10.map((x) => x[1]))),
        uptimeS: +((now - st.t0) / 1000).toFixed(1), ...(getExtra() || {}),
      };
    },
  };
  window.__perfHud = api;
  if (visible) {
    const el = document.createElement('div'); el.id = 'perf-hud-pp';
    el.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483647;pointer-events:none;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#9fe8c8;background:rgba(0,0,0,.62);padding:5px 8px;border:1px solid rgba(159,232,200,.35);white-space:pre';
    const add = () => (document.body ? document.body.appendChild(el) : requestAnimationFrame(add)); add();
    setInterval(() => { const s = api.stats(); el.textContent = `[after build] fps ${s.fps}  frame p50 ${s.frameMsP50} / p95 ${s.frameMsP95} ms\nJS ${s.jsMsP50} / ${s.jsMsP95} ms  draws ${s.draws}  tris ${s.tris?.toLocaleString?.() ?? s.tris}\nlong tasks ${s.longTasks} (${s.longTaskMs} ms)  last 10 s: ${s.longTasks10s}, max ${s.longTaskMax10s} ms`; }, 500);
  }
  console.log('[perf] HUD on — window.__perfHud.stats()');
  return api;
}
