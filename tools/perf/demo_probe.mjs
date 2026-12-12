// node demo_probe.mjs <tag> <url-query> [measureSec] — /civ/demo page: build long tasks + steady-state per-frame JS ms, draw calls, tris, meshes
import fs from 'node:fs';
import { chromium } from '/workspace/site_v2/app/node_modules/playwright-core/index.mjs';
const [tag, qs, msec = '12'] = process.argv.slice(2);
const base = process.env.BASE || 'http://127.0.0.1:3081';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-blink-features=LongTaskTiming'] });
const ctx = await b.newContext({ viewport: { width: Number(process.env.W || 1280), height: Number(process.env.H || 720) } });
await ctx.addInitScript({ path: new URL('./probe_inject.js', import.meta.url).pathname });
if (process.env.ROUTE_DEMO) { const fsx = await import('node:fs'); const dir = process.env.ROUTE_DEMO; await ctx.route(/\/civ\/demo\/(index\.html|assets\/[^?]+)/, (rt) => { const m = new URL(rt.request().url()).pathname.replace('/civ/demo/', ''); const fp = dir + '/' + m; if (!fsx.existsSync(fp)) return rt.continue(); rt.fulfill({ status: 200, contentType: m.endsWith('.js') ? 'application/javascript' : m.endsWith('.css') ? 'text/css' : 'text/html', body: fsx.readFileSync(fp) }); }); }
if (process.env.DBG) { const fsx = await import('node:fs'); const dir = '/tmp/perfdbg/demo/assets/'; const js = fsx.readFileSync(dir + fsx.readdirSync(dir).find((n) => n.endsWith('.js'))); await ctx.route(/\/civ\/demo\/assets\/index-[^/]+\.js/, (rt) => rt.fulfill({ status: 200, contentType: 'application/javascript', body: js })); }
const p = await ctx.newPage(); p.setDefaultTimeout(600000);
const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
const t0 = Date.now();
await p.goto(`${base}/civ/${process.env.DEMO || "demo"}/index.html?${qs}`);
await p.waitForFunction(() => { const st = document.getElementById('status'); const n = window.__nebulaDemo?.getNebula?.(); return st?.classList.contains('ready') && !/烘焙|加载|上传/.test(st.textContent) && n?.uniforms?.uBaked?.value > 0.5; }, null, { polling: 250 });
const readyMs = Date.now() - t0;
await p.waitForTimeout(3000);
const r = await p.evaluate(async (ms) => {
  const pp = window.__pp; const d = window.__nebulaDemo; const R = d.renderer;
  const ltLoad = pp.lt.slice(); const f0 = pp.frames.length; const tS = performance.now();
  // per-frame renderer.info (autoReset=false, reset at the start of animate): sample after each frame
  const info = []; await new Promise((res) => { const end = tS + ms; const tick = () => { const i = R.info.render; info.push([i.calls, i.triangles]); if (performance.now() < end) requestAnimationFrame(tick); else res(); }; requestAnimationFrame(tick); });
  const fr = pp.frames.slice(f0); const js = fr.map((f) => f.js).sort((a, b) => a - b); const q = (k) => js.length ? +js[Math.min(js.length - 1, Math.floor(k * js.length))].toFixed(2) : null;
  const span = (performance.now() - tS) / 1000;
  let meshes = 0, inst = 0, instCount = 0, points = 0, vis = 0, sceneTris = 0; const names = {};
  d.scene.traverse((o) => { if (o.isMesh || o.isPoints || o.isLine) { if (o.isInstancedMesh) { inst++; instCount += o.count; } else if (o.isMesh) meshes++; if (o.isPoints) points++; let v = true; for (let x = o; x; x = x.parent) if (!x.visible) { v = false; break; } if (v) vis++; } });
  const pg = d.getProcedural?.()?.group; let pMesh = 0, pTris = 0; pg?.traverse((o) => { if (o.isMesh) { pMesh++; const g = o.geometry; pTris += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } });
  const ltSteady = pp.lt.filter((x) => x[0] >= tS);
  const ci = info.slice(2); const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  return { frames: fr.length, fps: +(fr.length / span).toFixed(2), jsP50: q(0.5), jsP95: q(0.95), jsMax: q(1), rafCbsPerFrame: fr.length ? +(fr.reduce((a, f) => a + f.n, 0) / fr.length).toFixed(1) : 0,
    calls: med(ci.map((x) => x[0])), tris: med(ci.map((x) => x[1])), mem: { ...R.info.memory, programs: R.info.programs?.length },
    scene: { meshes, inst, instCount, points, visibleDrawables: vis }, procedural: { meshes: pMesh, tris: pTris },
    ltLoad: { n: ltLoad.length, totalMs: ltLoad.reduce((a, x) => a + x[1], 0), maxMs: Math.max(0, ...ltLoad.map((x) => x[1])), top: ltLoad.slice().sort((a, b) => b[1] - a[1]).slice(0, 6) },
    ltSteady: { n: ltSteady.length, totalMs: ltSteady.reduce((a, x) => a + x[1], 0), maxMs: Math.max(0, ...ltSteady.map((x) => x[1])) },
    glyphseg: window.__glyphSegInfo?.()?.stats || null,
    ident: (() => { let h = 0, sx = 0; const mix = (v) => { h = (Math.imul(h ^ Math.round(v * 1e5), 0x01000193) + 0x9e3779b9) | 0; };
      pg?.traverse((o) => { if (!o.isMesh) return; const g = o.geometry; const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 7) { mix(p[i]); sx += p[i]; } if (g.index) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 11) mix(ix[i]); } if (o.isInstancedMesh) for (const v of o.instanceMatrix.array) mix(v); mix(p.length); });
      const hm = d.getHeroMeta?.(); const c = d.camera.position; return { geoHash: h >>> 0, sumX: +sx.toFixed(3), heroPick: hm?.pick ?? null, heroDist: hm?.distance != null ? +hm.distance.toFixed(4) : null, cam: [c.x, c.y, c.z].map((v) => +v.toFixed(3)), hue: d.getHueMeas?.()?.gain ?? null }; })(), kitSource: d.getConfig?.()?.kitSource };
}, Number(msec) * 1000);
const out = { tag, qs, readyMs, ...r, errs };
console.log(JSON.stringify(out));
fs.mkdirSync('/workspace/handoff/perf', { recursive: true }); fs.appendFileSync('/workspace/handoff/perf/demo_probe.jsonl', JSON.stringify(out) + '\n');
await b.close();
