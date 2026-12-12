// node cpu_profile.mjs <url-path+query> [sec] — CDP CPU profile of a page load; prints top self/total time by function
import fs from 'node:fs';
import { chromium } from '/workspace/site_v2/app/node_modules/playwright-core/index.mjs';
const [q, sec = '25'] = process.argv.slice(2);
const base = process.env.BASE || 'http://127.0.0.1:3081';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: Number(process.env.W || 480), height: Number(process.env.H || 270) } });
await ctx.addInitScript({ path: new URL('./probe_inject.js', import.meta.url).pathname });
if (process.env.ROUTE_DEMO) { const fsx = await import('node:fs'); const dir = process.env.ROUTE_DEMO; await ctx.route(/\/civ\/demo\/(index\.html|assets\/[^?]+)/, (rt) => { const m = new URL(rt.request().url()).pathname.replace('/civ/demo/', ''); const fp = dir + '/' + m; if (!fsx.existsSync(fp)) return rt.continue(); rt.fulfill({ status: 200, contentType: m.endsWith('.js') ? 'application/javascript' : m.endsWith('.css') ? 'text/css' : 'text/html', body: fsx.readFileSync(fp) }); }); }
if (process.env.DBG) { const fsx = await import('node:fs'); const dir = '/tmp/perfdbg/demo/assets/'; const js = fsx.readFileSync(dir + fsx.readdirSync(dir).find((n) => n.endsWith('.js'))); await ctx.route(/\/civ\/demo\/assets\/index-[^/]+\.js/, (rt) => rt.fulfill({ status: 200, contentType: 'application/javascript', body: js })); }
const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p);
await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start');
const navMono = (await cdp.send('Runtime.evaluate', { expression: '1', returnByValue: true }), 0); await p.goto(base + q); await p.waitForTimeout(Number(sec) * 1000);
const { profile } = await cdp.send('Profiler.stop');
const lt = await p.evaluate(() => window.__pp?.lt || []);
fs.writeFileSync('/tmp/last.cpuprofile', JSON.stringify(profile));
const byId = new Map(profile.nodes.map((n) => [n.id, n])); const parent = new Map(); for (const n of profile.nodes) for (const c of n.children || []) parent.set(c, n.id);
const dt = profile.timeDeltas; const self = new Map(); const total = new Map();
const key = (n) => `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber + 1}`;
for (let i = 0; i < profile.samples.length; i++) { const d = (dt[i + 1] ?? 0) / 1000; let id = profile.samples[i]; const n = byId.get(id); self.set(key(n), (self.get(key(n)) || 0) + d); const seen = new Set(); while (id) { const k = key(byId.get(id)); if (!seen.has(k)) { total.set(k, (total.get(k) || 0) + d); seen.add(k); } id = parent.get(id); } }
const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${v.toFixed(0).padStart(6)} ms  ${k}`).join('\n');
console.log('longtasks', JSON.stringify(lt));
{ // attribute each long task window to functions (inclusive time) — profile timestamps are µs on the same clock as performance.now()*1000 + timeOrigin offset; align on the first sample
  const ts = []; let t = profile.startTime; for (let i = 0; i < profile.samples.length; i++) { t += dt[i]; ts.push(t); }
  const origin = await p.evaluate(() => performance.timeOrigin); const off = (await cdp.send('Runtime.evaluate', { expression: 'performance.timeOrigin', returnByValue: true })).result.value;
  // CDP profile clock = monotonic µs; map via a marker: assume first sample ≈ navigation (good enough to bucket by long task order)
  const mono0 = profile.startTime;
  for (const [st, du] of lt.slice().sort((a, b) => b[1] - a[1]).slice(0, Number(process.env.NLT || 8))) {
    const agg = new Map(); let n = 0;
    for (let i = 0; i < ts.length; i++) { const tm = (ts[i] - mono0) / 1000 - (Number(process.env.SHIFT || 0)); if (tm < st || tm > st + du) continue; let id = profile.samples[i]; const seen = new Set(); n++; while (id) { const k = key(byId.get(id)); if (!seen.has(k)) { agg.set(k, (agg.get(k) || 0) + (dt[i + 1] ?? 0) / 1000); seen.add(k); } id = parent.get(id); } }
    console.log(`== longtask @${st} ${du} ms (${n} samples)\n` + [...agg].filter(([k]) => !/^\(root|probe_inject/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `   ${v.toFixed(0).padStart(6)} ${k}`).join('\n'));
  }
}
console.log('--- self\n' + top(self, 25)); console.log('--- total\n' + top(total, 45));
await b.close();
