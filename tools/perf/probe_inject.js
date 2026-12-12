// injected before page scripts: per-rAF-callback JS time, long tasks, frame stamps
(() => {
  if (window.__pp) return;
  const pp = window.__pp = { cb: [], frames: [], lt: [], marks: [], t0: performance.now() };
  const orig = window.requestAnimationFrame.bind(window);
  let cur = null; // per-frame accumulator keyed by rAF timestamp
  window.requestAnimationFrame = (fn) => orig((ts) => {
    if (!cur || cur.ts !== ts) { if (cur) pp.frames.push(cur); cur = { ts, js: 0, n: 0 }; if (pp.frames.length > 20000) pp.frames.splice(0, 5000); }
    const a = performance.now(); try { fn(ts); } finally { const d = performance.now() - a; cur.js += d; cur.n++; }
  });
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) pp.lt.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch {}
})();
