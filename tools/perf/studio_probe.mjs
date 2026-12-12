// node studio_probe.mjs <tag> [sec] [qs] — /studio carousel (read-only: never clicks anything): per document rAF frames + JS ms,
// hidden (opacity 0) civ pages that still render, long tasks; 1 s timeline + summary → /workspace/handoff/perf/studio_<tag>.json
import fs from 'node:fs';
import { chromium } from '/workspace/site_v2/app/node_modules/playwright-core/index.mjs';
const [tag, sec = '120', qs = '?dwell=25&idle=1800&perf=1'] = process.argv.slice(2);
const base = process.env.BASE || 'http://127.0.0.1:3081';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: Number(process.env.W || 1280), height: Number(process.env.H || 720) } });
await ctx.addInitScript({ path: new URL('./probe_inject.js', import.meta.url).pathname });
const p = await ctx.newPage(); p.setDefaultTimeout(120000);
const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
await p.goto(base + '/studio' + qs, { waitUntil: 'domcontentloaded' });
const t0 = Date.now(); const tl = []; const last = new Map();
const snap = async () => {
  const docs = [];
  for (const f of p.frames()) {
    try {
      const r = await f.evaluate(() => { const pp = window.__pp; if (!pp) return null; const fr = pp.frames; let js = 0; for (const x of fr) js += x.js; const d = window.__nebulaDemo; const i = d?.renderer?.info?.render;
        const gate = window.__kioskGate; const el = window.frameElement; const op = el ? getComputedStyle(el).opacity : '1';
        return { url: location.pathname + location.search, nFrames: fr.length + (pp._dropped || 0), js, lastJs: fr.length ? fr[fr.length - 1].js : 0, calls: i?.calls ?? null, tris: i?.triangles ?? null, paused: gate?.paused ?? null, op, lt: pp.lt.length, ltMs: pp.lt.reduce((a, x) => a + x[1], 0), q: new URLSearchParams(location.search).get('quality') }; });
      if (r) docs.push(r);
    } catch { /* detached */ }
  }
  return docs;
};
for (let s = 0; s < Number(sec); s++) {
  await p.waitForTimeout(1000);
  const docs = await snap(); const row = { t: Math.round((Date.now() - t0) / 1000), docs: [] };
  for (const d of docs) { const k = d.url; const pv = last.get(k) || { nFrames: 0, js: 0 }; row.docs.push({ k: k.includes('/civ/demo') ? 'civ ' + (k.match(/seed=(\d+)/)?.[1] || '') + ' ' + (d.q || '') : 'studio', df: d.nFrames - pv.nFrames, djs: +(d.js - pv.js).toFixed(1), calls: d.calls, tris: d.tris, paused: d.paused, op: d.op, lt: d.lt, ltMs: d.ltMs }); last.set(k, d); }
  tl.push(row);
  if (s % 10 === 0) console.log(JSON.stringify(row));
}
// summary: per document class, frames/s, JS ms per frame, frames rendered while hidden
const sum = {};
for (const row of tl) for (const d of row.docs) { const k = d.k.startsWith('civ') ? (d.op === '0' ? 'civ_hidden' : 'civ_visible') : 'studio'; const s = (sum[k] ||= { secs: 0, frames: 0, js: 0, maxCalls: 0, maxTris: 0 }); s.secs++; s.frames += d.df; s.js += d.djs; s.maxCalls = Math.max(s.maxCalls, d.calls || 0); s.maxTris = Math.max(s.maxTris, d.tris || 0); }
for (const s of Object.values(sum)) { s.jsPerFrame = s.frames ? +(s.js / s.frames).toFixed(2) : 0; s.jsPerSec = +(s.js / Math.max(1, s.secs)).toFixed(1); s.js = Math.round(s.js); }
const lt = await p.evaluate(() => window.__pp.lt);
const out = { tag, qs, sum, longtasks: { n: lt.length, totalMs: lt.reduce((a, x) => a + x[1], 0), maxMs: Math.max(0, ...lt.map((x) => x[1])), over200: lt.filter((x) => x[1] > 200).length, list: lt }, errs, timeline: tl };
fs.mkdirSync('/workspace/handoff/perf', { recursive: true }); fs.writeFileSync(`/workspace/handoff/perf/studio_${tag}.json`, JSON.stringify(out));
console.log(JSON.stringify({ tag, sum, longtasks: { ...out.longtasks, list: undefined }, errs }));
await b.close();
