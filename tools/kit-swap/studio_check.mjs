// /studio smoke check for GLYPHSEG (read-only: never presses 建立档案 / never writes a claim).
// carousel shot once a civ iframe is shown + settled, then 探索新文明 → reveal shot (+ reroll). Reports page errors,
// iframe srcs (glyphseg=1?) and each civ iframe's __glyphSegInfo(). usage: node studio_check.mjs [base] [outDir]
import { chromium } from '/workspace/site_v2/app/node_modules/playwright-core/index.mjs';
const base = process.argv[2] || 'http://127.0.0.1:3081'; const out = process.argv[3] || '/workspace/handoff/kit-tripo/studio';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.setDefaultTimeout(300000);
const errs = []; p.on('pageerror', (e) => errs.push('pageerror ' + String(e.stack || e).slice(0, 300)));
p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text().slice(0, 200)); });
const bad = []; p.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url().replace(base, '')}`); });
const t0 = Date.now(); const sec = () => Math.round((Date.now() - t0) / 1000);
await p.goto(`${base}/studio${process.env.STUDIO_QS || "?dwell=900&idle=1800"}`, { waitUntil: 'domcontentloaded' });
const frames = () => p.evaluate(() => [...document.querySelectorAll('iframe')].map((f) => ({ src: f.getAttribute('src'), op: f.style.opacity, settled: f.dataset.settled })));
const segInfo = async () => { const r = []; for (const f of p.frames()) { if (f === p.mainFrame()) continue; try { r.push({ url: f.url().replace(base, ''), seg: await f.evaluate(() => window.__glyphSegInfo?.() || null) }); } catch { /* detached */ } } return r; };
let shown = false;
for (let t = 0; t < 900 && !shown; t += 10) { await p.waitForTimeout(10000); const fr = await frames(); shown = fr.some((f) => f.op === '1' && f.settled === '1'); if (t % 60 === 0) console.log(sec() + 's', JSON.stringify(fr)); }
await p.waitForTimeout(8000);
await p.screenshot({ path: `${out}/carousel.png`, timeout: 300000 });
const carousel = { secs: sec(), frames: await frames(), seg: await segInfo() };
console.log('carousel', JSON.stringify(carousel));
const before = new Set((await frames()).filter((f) => f.op === '1').map((f) => f.src));
await p.locator('[data-slot=stage-explore]').click();
await p.locator('text=建立档案').waitFor({ timeout: 300000 }); // reveal UI is up (we never press it)
const shownNew = async () => (await frames()).some((f) => f.op === '1' && f.settled === '1' && !before.has(f.src));
for (let t = 0; t < 900 && !(await shownNew()); t += 5) await p.waitForTimeout(5000);
await p.waitForTimeout(3000);
const name1 = await p.evaluate(() => document.body.innerText.split('\n').filter((l) => /文明|CV/.test(l)).slice(0, 4).join(' | ')).catch(() => null);
await p.screenshot({ path: `${out}/reveal.png`, timeout: 300000 });
const reveal = { secs: sec(), name: name1, frames: await frames(), seg: await segInfo() };
console.log('reveal', JSON.stringify(reveal));
await p.keyboard.press('r'); await p.waitForTimeout(30000);
const name2 = await p.evaluate(() => document.body.innerText.split('\n').filter((l) => /文明|CV/.test(l)).slice(0, 4).join(' | ')).catch(() => null);
await p.screenshot({ path: `${out}/reroll.png`, timeout: 300000 });
const crashed = await p.evaluate(() => /Something went wrong/.test(document.body.innerText));
console.log(JSON.stringify({ name1, name2, crashed, errs: errs.slice(0, 20), bad: [...new Set(bad)].slice(0, 20), secs: sec() }, null, 1));
await b.close();
