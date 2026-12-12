// node prog_probe2.mjs <qs> [sec] — per-program link-wait ms (first getProgramParameter) on the /civ/demo page; env ROUTE_DEMO
import { chromium } from '/workspace/site_v2/app/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const q = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 480, height: 270 } });
await ctx.addInitScript({ path: new URL('./prog_inject.js', import.meta.url).pathname });
if (process.env.ROUTE_DEMO) { const dir = process.env.ROUTE_DEMO; await ctx.route(/\/civ\/demo\/(index\.html|assets\/[^?]+)/, (rt) => { const m = new URL(rt.request().url()).pathname.replace('/civ/demo/', ''); const fp = dir + '/' + m; if (!fs.existsSync(fp)) return rt.continue(); rt.fulfill({ status: 200, contentType: m.endsWith('.js') ? 'application/javascript' : m.endsWith('.css') ? 'text/css' : 'text/html', body: fs.readFileSync(fp) }); }); }
const p = await ctx.newPage(); await p.goto('http://127.0.0.1:3081/civ/demo/index.html?' + q); await p.waitForTimeout(Number(process.argv[3] || 25) * 1000);
const r = await p.evaluate(() => window.__progT); 
console.log('n', r.length, 'sum', r.reduce((a, x) => a + x[1], 0).toFixed(0)); console.log(r.sort((a, b) => b[1] - a[1]).slice(0, 25).map((x) => x.join(' | ')).join('\n'));
await b.close();
