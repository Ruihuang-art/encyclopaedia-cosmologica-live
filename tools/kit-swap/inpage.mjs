// In-page before/after capture on the deployed preview (beauty + lit structure view, same camera).
//   node inpage.mjs capture <tag> [--quality full] [--extra '&x=y'] seed[:focusStar[:distMul]] ...   → compare/inpage_raw/<tag>_<seed>{,_struct}.png + <tag>.json
//   node inpage.mjs stitch <tagBefore> <tagAfter> <out.png> "<title>"
import fs from 'node:fs';
import path from 'node:path';
import { browser, closeBrowser, stitchPairs, structureShot } from './render.mjs';
const argv = process.argv.slice(2); const cmd = argv.shift();
const OUT = path.join(process.env.KIT_IN || '/workspace/handoff/kit-tripo', 'compare'); const RAW = path.join(OUT, 'inpage_raw'); fs.mkdirSync(RAW, { recursive: true });
const base = process.env.KIT_PREVIEW || 'http://127.0.0.1:3081';
const HIDE = '#hud-controls,#hud-perf,#status,#drop-zone{display:none!important}';
async function capture(tag, seed, quality, extra, focus, distMul) {
  const b = await browser(); const ctx = await b.newContext({ viewport: { width: 960, height: 540 } }); const p = await ctx.newPage();
  const errs = []; let kit = null; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  p.on('response', (r) => { if (/\/kitbash\/modules\.glb/.test(r.url())) kit = { url: r.url().replace(base, ''), status: r.status() }; });
  const t0 = Date.now();
  await p.goto(`${base}/civ/demo/index.html?seed=${seed}&quality=${quality}${extra}`);
  await p.waitForFunction(() => { const h = window.__nebulaDemo; if (h?.controls) h.controls.autoRotate = false; const st = document.getElementById('status'); return st?.classList.contains('ready') && !/烘焙|加载|上传/.test(st.textContent); }, null, { timeout: 400000, polling: 250 });
  await p.addStyleTag({ content: HIDE }); await p.waitForTimeout(+(process.env.INPAGE_WAIT || 5000));
  const info = await p.evaluate(() => { const c = window.__nebulaDemo?.getConfig?.() || {}; let tris = 0; const g = window.__nebulaDemo.getProcedural?.()?.group; g?.traverse((o) => { if (o.isMesh && o.geometry?.index) tris += (o.geometry.index.count / 3) * (o.isInstancedMesh ? o.count : 1); }); return { kitSource: c.stats?.kitSource ?? c.kitSource ?? null, tris: Math.round(tris) }; });
  const beauty = path.join(RAW, `${tag}_${seed}.png`); await p.screenshot({ path: beauty, timeout: 240000 });
  const ex = await p.evaluate(() => {
    const h = window.__nebulaDemo; const g = h.getProcedural?.()?.group; g.updateMatrixWorld(true);
    const P = [], I = []; const v = new h.camera.position.constructor(); const mi = h.camera.matrixWorld.clone();
    g.traverse((o) => {
      if (!o.isMesh || !o.visible || !o.geometry?.attributes?.position) return;
      const pos = o.geometry.attributes.position; const idx = o.geometry.index; const n = o.isInstancedMesh ? o.count : 1;
      for (let k = 0; k < n; k++) {
        const b0 = P.length / 3; if (o.isInstancedMesh) { o.getMatrixAt(k, mi); mi.premultiply(o.matrixWorld); } else mi.copy(o.matrixWorld);
        for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(mi); P.push(v.x, v.y, v.z); }
        if (idx) for (let i = 0; i < idx.count; i++) I.push(b0 + idx.getX(i)); else for (let i = 0; i < pos.count; i++) I.push(b0 + i);
      }
    });
    const b64 = (ta) => { let s = ''; const u = new Uint8Array(ta.buffer); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
    const c = h.camera;
    return { pos: b64(new Float32Array(P)), idx: b64(new Uint32Array(I)), cam: { pos: c.position.toArray(), quat: c.quaternion.toArray(), fov: c.fov, near: c.near, far: c.far }, stars: (h.getConfig()?.stars || []).map((x) => ({ center: x.center, radius: x.radius, form: x.form })) };
  });
  await ctx.close();
  if (focus != null && ex.stars[focus]) { const st = ex.stars[focus]; const C = st.center; const d = ex.cam.pos.map((x, i) => x - C[i]); const n = Math.hypot(...d) || 1; ex.cam = { ...ex.cam, pos: C.map((x, i) => x + (d[i] / n) * st.radius * distMul), look: C, near: 0.01 }; }
  const structure = path.join(RAW, `${tag}_${seed}_struct.png`); await structureShot({ ...ex, w: 960, h: 540 }, structure);
  return { seed, focus, beauty, structure, kit, ...info, errs, stars: ex.stars.map((s) => s.form), ms: Date.now() - t0 };
}
try {
  if (cmd === 'capture') {
    const tag = argv.shift(); let quality = 'full', extra = ''; const jobs = [];
    for (let i = 0; i < argv.length; i++) { if (argv[i] === '--quality') quality = argv[++i]; else if (argv[i] === '--extra') extra = argv[++i]; else jobs.push(argv[i].split(':')); }
    const res = [];
    for (const [s, f, dm] of jobs) { const r = await capture(tag, s, quality, extra, f != null && f !== '' ? +f : null, dm ? +dm : 3.4); res.push(r); console.log(JSON.stringify({ ...r, beauty: undefined })); }
    fs.writeFileSync(path.join(RAW, `${tag}.json`), JSON.stringify({ quality, extra, res }, null, 1));
  } else if (cmd === 'stitch') {
    const [tb, ta, out, title] = argv; const B = JSON.parse(fs.readFileSync(path.join(RAW, `${tb}.json`), 'utf8')).res, A = JSON.parse(fs.readFileSync(path.join(RAW, `${ta}.json`), 'utf8')).res;
    const pairs = []; for (const b of B) { const a = A.find((x) => x.seed === b.seed && x.focus === b.focus); if (!a) continue; pairs.push([b.beauty, a.beauty, `seed ${b.seed} · runtime look · kitSource ${b.kitSource}→${a.kitSource} · ${b.tris}→${a.tris} tris · kit ${a.kit?.url || '-'}`], [b.structure, a.structure, `seed ${b.seed} · structure view (lit, flat-shaded, same camera)${b.focus != null ? ' · star ' + b.focus : ''}`]); }
    console.log(await stitchPairs(pairs, path.isAbsolute(out) ? out : path.join(OUT, out), title));
  } else { console.error('usage: inpage.mjs capture|stitch …'); process.exit(2); }
} finally { await closeBrowser(); }
