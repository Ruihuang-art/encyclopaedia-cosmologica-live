// GLYPHSEG off/on compare on the deployed preview: beauty shot (runtime look) + structure shot (normal-shaded
// megastructure, flat) per seed; tris / tiles / frame time. usage:
//   node glyphseg_compare.mjs [--base http://127.0.0.1:3081] [--quality perf|full] label:seed[:starIndex] ...
//   [--left off|lo|on] [--right on|lo|off] [--out file.png --title "…"]  (lo = ?glyphseg=lo: greybox _lo units everywhere)
//   --out stitches every job into ONE image (2 rows per job) instead of compare/glyphseg_<label>.png
import fs from 'node:fs';
import path from 'node:path';
import { browser, closeBrowser, stitchPairs, structureShot } from './render.mjs';
const argv = process.argv.slice(2); let base = 'http://127.0.0.1:3081', quality = 'perf', left = 'off', right = 'on', outFile = null, title = null, prefix = 'glyphseg_'; const jobs = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--base') base = argv[++i]; else if (a === '--quality') quality = argv[++i]; else if (a === '--left') left = argv[++i]; else if (a === '--right') right = argv[++i]; else if (a === '--out') outFile = argv[++i]; else if (a === '--title') title = argv[++i]; else if (a === '--prefix') prefix = argv[++i]; else jobs.push(a.split(':')); }
const Q = { off: '', on: '&glyphseg=1', lo: '&glyphseg=lo' }; const NAME = { off: 'loft (flag off)', on: 'segments (flag on)', lo: 'greybox units (flag on, ?glyphseg=lo)' };
const OUT = process.env.KIT_IN ? path.join(process.env.KIT_IN, 'compare') : '/workspace/handoff/kit-tripo/compare';
const SHOT = path.join(OUT, 'glyphseg_raw'); fs.mkdirSync(SHOT, { recursive: true });
const HIDE = '#hud-controls,#hud-perf,#status,#drop-zone{display:none!important}';
async function capture(seed, mode, focus, distMul = 3.4) {
  const b = await browser(); const ctx = await b.newContext({ viewport: { width: 960, height: 540 } }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' || /glyphseg/.test(m.text())) errs.push(m.text().slice(0, 160)); });
  const t0 = Date.now();
  await p.goto(`${base}/civ/demo/index.html?seed=${seed}&quality=${quality}${Q[mode]}`);
  await p.waitForFunction(() => { const h = window.__nebulaDemo; if (h?.controls) h.controls.autoRotate = false; const st = document.getElementById('status'); return st?.classList.contains('ready') && !/烘焙|加载|上传/.test(st.textContent); }, null, { timeout: 300000, polling: 250 });
  const loadMs = Date.now() - t0;
  await p.addStyleTag({ content: HIDE });
  await p.waitForTimeout(4000);
  const stats = await p.evaluate(async () => {
    const h = window.__nebulaDemo; let tris = 0, meshes = 0;
    const g = h.getProcedural?.()?.group; g?.traverse((o) => { if (o.isMesh && o.geometry?.index) { tris += (o.geometry.index.count / 3) * (o.isInstancedMesh ? o.count : 1); meshes++; } });
    // frame time over 20 rAFs (SwiftShader → only relative)
    const ts = []; await new Promise((r) => { let n = 0; const f = (t) => { ts.push(t); if (++n < 6) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); });
    const dt = (ts[ts.length - 1] - ts[0]) / (ts.length - 1);
    return { tris: Math.round(tris), meshes, frameMs: +dt.toFixed(1), seg: window.__glyphSegInfo?.() || null };
  });
  const beauty = path.join(SHOT, `${seed}_${mode}.png`); await p.screenshot({ path: beauty, timeout: 240000 });
  // structure view: export the megastructure (world space) + camera, re-render lit & flat-shaded in the sheet page
  const ex = await p.evaluate(() => {
    const h = window.__nebulaDemo; const g = h.getProcedural?.()?.group; g.updateMatrixWorld(true);
    const P = [], I = []; const v = new h.camera.position.constructor(); const m4 = h.camera.matrixWorld.clone(); const mi = m4.clone();
    g.traverse((o) => {
      if (!o.isMesh || !o.visible || !o.geometry?.attributes?.position) return;
      const pos = o.geometry.attributes.position; const idx = o.geometry.index; const n = o.isInstancedMesh ? o.count : 1;
      for (let k = 0; k < n; k++) {
        const base = P.length / 3; if (o.isInstancedMesh) { o.getMatrixAt(k, mi); mi.premultiply(o.matrixWorld); } else mi.copy(o.matrixWorld);
        for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(mi); P.push(v.x, v.y, v.z); }
        if (idx) for (let i = 0; i < idx.count; i++) I.push(base + idx.getX(i)); else for (let i = 0; i < pos.count; i++) I.push(base + i);
      }
    });
    const b64 = (ta) => { let s = ''; const u = new Uint8Array(ta.buffer); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
    const c = h.camera; void m4;
    return { pos: b64(new Float32Array(P)), idx: b64(new Uint32Array(I)), cam: { pos: c.position.toArray(), quat: c.quaternion.toArray(), fov: c.fov, near: c.near, far: c.far }, stars: (h.getConfig()?.stars || []).map((x) => ({ center: x.center, radius: x.radius, form: x.form })) };
  });
  if (focus != null && ex.stars[focus]) { // frame one companion star's form
    const st = ex.stars[focus]; const C = st.center; const d = ex.cam.pos.map((v, i) => v - C[i]); const n = Math.hypot(...d) || 1;
    ex.cam = { ...ex.cam, pos: C.map((v, i) => v + (d[i] / n) * st.radius * distMul), look: C, near: 0.01 };
  }
  const structure = path.join(SHOT, `${seed}_${mode}_struct.png`);
  await ctx.close(); // stop the SwiftShader civ page before rendering the structure view
  await structureShot({ ...ex, w: 960, h: 540 }, structure);
  return { beauty, structure, loadMs, ...stats, errs, stars: ex.stars };
}
const summary = []; const allPairs = [];
try {
  for (const [label, seed, focus, dm] of jobs) {
    const fi = focus != null ? +focus : null; const off = await capture(seed, left, fi, dm ? +dm : 3.4); const on = await capture(seed, right, fi, dm ? +dm : 3.4);
    const pairs = [[off.beauty, on.beauty, `${label} seed ${seed} · ${left} ${off.tris} tris / ${right} ${on.tris} tris (${on.seg?.stats?.tiles ?? '?'} tiles, band ${on.seg?.stats?.tiles_band ?? 0}) · runtime look`], [off.structure, on.structure, fi != null ? `structure view, companion star ${fi} (${on.stars?.[fi]?.form || ''})` : 'structure view (lit, flat-shaded, same camera)']];
    const f = outFile ? null : await stitchPairs(pairs, path.join(OUT, `${prefix}${label}.png`), `${title ? title + ' · ' : 'GLYPHSEG '}${label} — ${NAME[left]} (left) vs ${NAME[right]} (right) · quality=${quality}`, [NAME[left], NAME[right]]);
    allPairs.push(...pairs);
    const row = { label, seed, trisOff: off.tris, trisOn: on.tris, tiles: on.seg?.stats?.tiles, segStatus: on.seg?.status, frameMsOff: off.frameMs, frameMsOn: on.frameMs, loadMsOff: off.loadMs, loadMsOn: on.loadMs, errsOff: off.errs.length, errsOn: on.errs, file: f };
    summary.push(row); console.log(JSON.stringify(row));
  }
  if (outFile) { const f = await stitchPairs(allPairs, path.isAbsolute(outFile) ? outFile : path.join(OUT, outFile), title || `${NAME[left]} (left) vs ${NAME[right]} (right) · quality=${quality}`, [NAME[left], NAME[right]]); console.log('→ ' + f); }
} finally { await closeBrowser(); }
fs.writeFileSync(path.join(OUT, `glyphseg_summary_${quality}.json`), JSON.stringify(summary, null, 1));
