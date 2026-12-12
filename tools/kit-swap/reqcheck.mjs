// Which /kitbash/segments/* units a page fetches (and glyphseg info). usage: node reqcheck.mjs <url-path> ...
import { browser, closeBrowser } from './render.mjs';
const base = process.env.KIT_PREVIEW || 'http://127.0.0.1:3081';
try { for (const u of process.argv.slice(2)) {
  const b = await browser(); const ctx = await b.newContext({ viewport: { width: 960, height: 540 } }); const p = await ctx.newPage(); const req = [];
  p.on('request', (r) => { const m = /\/kitbash\/segments\/([^?]+)/.exec(r.url()); if (m) req.push(m[1]); });
  await p.goto(base + u); await p.waitForTimeout(25000);
  const info = await p.evaluate(() => { try { return window.__glyphSegInfo?.() || null; } catch { return null; } });
  console.log(JSON.stringify({ url: u, segRequests: req, blade: req.filter((x) => /blade/.test(x)), info: info && { status: info.status, units: info.units?.length, lazy: info.lazy } }));
  await ctx.close();
} } finally { await closeBrowser(); }
