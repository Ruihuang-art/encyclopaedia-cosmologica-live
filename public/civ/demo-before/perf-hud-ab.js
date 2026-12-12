// studio-claim perf A/B: ?perf=1 frame probe for index_before.html (the pre-fix bundle, which has no built-in HUD).
// Same numbers + same window.__perfHud.stats() API as src/perf-hud.js of the current build; measured by wrapping rAF.
(function () {
  if (new URLSearchParams(location.search).get('perf') !== '1') return;
  var WIN = 240, st = { iv: [], js: [], lt: [], last: 0, t0: performance.now() }, cur = null;
  function push(a, v) { a.push(v); if (a.length > WIN) a.shift(); }
  function pct(a, q) { if (!a.length) return 0; var s = a.slice().sort(function (x, y) { return x - y; }); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; }
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { st.lt.push([e.startTime, e.duration]); }); }).observe({ type: 'longtask', buffered: true }); } catch (e) { /* no longtask API */ }
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (fn) {
    return raf(function (ts) {
      if (!cur || cur.ts !== ts) { if (cur) push(st.js, cur.js); var now = performance.now(); if (st.last) push(st.iv, now - st.last); st.last = now; cur = { ts: ts, js: 0 }; }
      var a = performance.now(); try { fn(ts); } finally { cur.js += performance.now() - a; }
    });
  };
  var api = { stats: function () {
    var now = performance.now(), r = window.__nebulaDemo && window.__nebulaDemo.renderer, info = r ? r.info.render : {};
    var lt10 = st.lt.filter(function (x) { return x[0] > now - 10000; }), p50 = pct(st.iv, 0.5);
    return { build: 'before', fps: p50 > 0 ? +(1000 / (st.iv.reduce(function (a, b) { return a + b; }, 0) / st.iv.length)).toFixed(1) : 0,
      frameMsP50: +p50.toFixed(1), frameMsP95: +pct(st.iv, 0.95).toFixed(1), frameMsMax: +Math.max.apply(null, [0].concat(st.iv)).toFixed(1),
      jsMsP50: +pct(st.js, 0.5).toFixed(2), jsMsP95: +pct(st.js, 0.95).toFixed(2), draws: info.calls != null ? info.calls : null, tris: info.triangles != null ? info.triangles : null,
      longTasks: st.lt.length, longTaskMs: Math.round(st.lt.reduce(function (a, x) { return a + x[1]; }, 0)), longTasks10s: lt10.length,
      longTaskMax10s: Math.round(Math.max.apply(null, [0].concat(lt10.map(function (x) { return x[1]; })))), uptimeS: +((now - st.t0) / 1000).toFixed(1) };
  } };
  window.__perfHud = api;
  var el = document.createElement('div'); el.id = 'perf-hud-pp';
  el.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483647;pointer-events:none;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#ffc58a;background:rgba(0,0,0,.62);padding:5px 8px;border:1px solid rgba(255,197,138,.4);white-space:pre';
  (function add() { if (document.body) document.body.appendChild(el); else raf(add); })();
  setInterval(function () { var s = api.stats(); el.textContent = '[BEFORE build] fps ' + s.fps + '  frame p50 ' + s.frameMsP50 + ' / p95 ' + s.frameMsP95 + ' ms\nJS ' + s.jsMsP50 + ' / ' + s.jsMsP95 + ' ms  draws ' + s.draws + '  tris ' + (s.tris != null ? s.tris.toLocaleString() : s.tris) + '\nlong tasks ' + s.longTasks + ' (' + s.longTaskMs + ' ms)  last 10 s: ' + s.longTasks10s + ', max ' + s.longTaskMax10s + ' ms'; }, 500);
  console.log('[perf] BEFORE-build HUD on — window.__perfHud.stats()');
})();
