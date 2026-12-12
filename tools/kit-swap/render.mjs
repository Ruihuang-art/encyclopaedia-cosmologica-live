// Headless check images for kit_swap: module compare sheets (ortho/3-4/silhouette/bent) and /civ/demo page shots.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '../..');
const { chromium } = await import(path.join(APP, 'node_modules/playwright-core/index.mjs'));
const THREE_DIR = path.join(APP, 'node_modules/three');
const CHROME = process.env.KIT_CHROME || '/usr/bin/google-chrome';
const ARGS = ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

let _browser = null;
export async function browser() { if (!_browser) _browser = await chromium.launch({ executablePath: CHROME, args: ARGS }); return _browser; }
export async function closeBrowser() { if (_browser) await _browser.close(); _browser = null; }

const b64 = (ta) => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
const packGeo = (g) => ({ pos: b64(g.pos), nor: g.nor ? b64(g.nor) : null, idx: b64(g.idx instanceof Uint32Array ? g.idx : Uint32Array.from(g.idx)) });

const PAGE = `<!doctype html><html><head><meta charset="utf-8">
<script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script>
<style>body{margin:0;background:#0b0e12;color:#cfd8e3;font:13px/1.35 ui-monospace,Menlo,monospace}
#sheet{display:inline-block;padding:14px}h1{font-size:16px;margin:0 0 8px;color:#ffc56b;font-weight:600}
.row{display:flex;gap:6px;margin:6px 0;align-items:flex-start}.lab{width:190px;flex:none;white-space:pre-wrap;font-size:12px}
.p{position:relative}.p img{display:block;border:1px solid #2a3340}.p span{position:absolute;left:6px;top:4px;font-size:11px;color:#8fa3b8}
.warn{color:#ff8a6b}</style></head><body><div id="sheet"></div>
<script type="module">
import * as THREE from 'three';
const dec = (s, T) => { if (!s) return null; const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new T(u.buffer); };
function toGeo(g) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(dec(g.pos, Float32Array), 3));
  const n = dec(g.nor, Float32Array); if (n) geo.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  geo.setIndex(new THREE.BufferAttribute(dec(g.idx, Uint32Array), 1));
  if (!n) geo.computeVertexNormals();
  return geo;
}
// identical to kitbash.js bendModule
function bendModule(mod, frameAt, section) {
  const pos = mod.geo.attributes.position, nor = mod.geo.attributes.normal;
  const out = new Float32Array(pos.count * 3), onr = new Float32Array(pos.count * 3);
  const p = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const u = Math.min(1, Math.max(0, pos.getX(i) / mod.L)); const yn = pos.getY(i) / mod.a, zn = pos.getZ(i) / mod.b;
    const f = frameAt(u); const [sa, sb] = section(u);
    p.copy(f.P).addScaledVector(f.U, yn * sa).addScaledVector(f.B, zn * sb); out.set([p.x, p.y, p.z], i * 3);
    n.set(0, 0, 0).addScaledVector(f.T, nor.getX(i) * mod.L / Math.max(f.len, 1e-4)).addScaledVector(f.U, nor.getY(i) * mod.a / Math.max(sa, 1e-4)).addScaledVector(f.B, nor.getZ(i) * mod.b / Math.max(sb, 1e-4)).normalize();
    onr.set([n.x, n.y, n.z], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(out, 3)); g.setAttribute('normal', new THREE.BufferAttribute(onr, 3)); g.setIndex(mod.geo.index.clone()); return g;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function arcFrames(L, deg, plane) { // arc length == L (no stretch); plane 'U' bends toward +U, 'B' toward +B
  const Th = deg * Math.PI / 180, R = L / Th;
  return (u) => { const t = Th * u, c = Math.cos(t), s = Math.sin(t);
    if (plane === 'U') return { P: V(R * s, R * (1 - c), 0), T: V(c, s, 0), U: V(-s, c, 0), B: V(0, 0, 1), len: L };
    return { P: V(R * s, 0, R * (1 - c)), T: V(c, 0, s), U: V(0, 1, 0), B: V(-s, 0, c), len: L }; };
}
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1);
function shot(geo, { w, h, view, box, flat = false, sil = false, edges = false }) {
  R.setSize(w, h, false);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(sil ? 0xd9dee5 : 0x141a21);
  const mat = sil ? new THREE.MeshBasicMaterial({ color: 0x000000 }) : new THREE.MeshStandardMaterial({ color: 0xb8c2cc, roughness: 0.55, metalness: 0.05, flatShading: flat, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
  if (edges) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({ color: 0x0b0e12, transparent: true, opacity: 0.55 })); scene.add(e); }
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x202830, 1.4)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(3, 5, 4); scene.add(d);
  const bb = box || new THREE.Box3().setFromObject(mesh); const c = bb.getCenter(V()), s = bb.getSize(V());
  let cam; const asp = w / h;
  const ortho = (hw, hh, eye, up) => { const k = Math.max(hw / asp, hh) * 1.12; cam = new THREE.OrthographicCamera(-k * asp, k * asp, k, -k, -1000, 1000); cam.position.copy(c).add(eye); cam.up.copy(up); cam.lookAt(c); };
  if (view === 'side') ortho(s.x / 2, s.y / 2, V(0, 0, 50), V(0, 1, 0));       // looking down -z: x right, y up
  else if (view === 'top') ortho(s.x / 2, s.z / 2, V(0, 50, 0), V(0, 0, -1));  // looking down -y: x right, z down
  else if (view === 'end') ortho(s.z / 2, s.y / 2, V(50, 0, 0), V(0, 1, 0));   // from +x toward the pivot end
  else { const r = s.length() / 2; cam = new THREE.PerspectiveCamera(30, asp, 0.01, 1000); cam.position.copy(c).add(V(0.55, 0.45, 0.85).normalize().multiplyScalar(r / Math.sin(15 * Math.PI / 180) * 1.05)); cam.lookAt(c); }
  R.render(scene, cam); const url = R.domElement.toDataURL('image/png'); mat.dispose(); return url;
}
window.renderSheet = async (spec) => {
  const sheet = document.getElementById('sheet');
  sheet.innerHTML = '<h1>' + spec.title + '</h1>';
  const W = spec.w || 300, H = spec.h || 210;
  const rows = spec.rows.map((r) => ({ ...r, geo: toGeo(r.geo) }));
  const box = new THREE.Box3(); for (const r of rows) { r.geo.computeBoundingBox(); box.union(r.geo.boundingBox); }
  const cols = spec.cols;
  // bent geos share a box per column so both rows are on the same scale
  for (const col of cols) if (col.bend) { col.key = 'b_' + col.bend + col.deg; const bb = new THREE.Box3(); for (const r of rows) { const m = r.mod || spec.mod; r[col.key] = bendModule({ geo: r.geo, ...m }, arcFrames(m.L, col.deg, col.bend), () => [m.a, m.b]); r[col.key].computeBoundingBox(); bb.union(r[col.key].boundingBox); } col.box = bb; }
  for (const r of rows) {
    const row = document.createElement('div'); row.className = 'row';
    row.innerHTML = '<div class="lab">' + r.label + '</div>';
    for (const col of cols) {
      const g = col.bend ? r[col.key] : r.geo;
      const url = shot(g, { w: col.w || W, h: col.h || H, view: col.view, box: col.view === 'persp' && !col.bend ? null : (col.bend ? col.box : box), flat: !!col.flat, sil: !!col.sil, edges: !!col.edges });
      const d = document.createElement('div'); d.className = 'p'; d.innerHTML = '<img src="' + url + '"><span>' + col.name + '</span>'; row.appendChild(d);
    }
    sheet.appendChild(row);
  }
  if (spec.foot) { const f = document.createElement('div'); f.style.cssText = 'margin-top:8px;white-space:pre-wrap;font-size:12px'; f.innerHTML = spec.foot; sheet.appendChild(f); }
  return true;
};
window.renderStructure = (d) => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(dec(d.pos, Float32Array), 3));
  geo.setIndex(new THREE.BufferAttribute(dec(d.idx, Uint32Array), 1));
  R.setSize(d.w, d.h, false);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x10141a);
  scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xc4ccd6, roughness: 0.6, metalness: 0, flatShading: true, side: THREE.DoubleSide })));
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x202830, 1.3)); const l = new THREE.DirectionalLight(0xffffff, 2.4); l.position.set(...d.cam.pos.map((v, i) => v + [30, 50, 20][i])); scene.add(l);
  const cam = new THREE.PerspectiveCamera(d.cam.fov, d.w / d.h, d.cam.near, d.cam.far); cam.position.fromArray(d.cam.pos); if (d.cam.look) cam.lookAt(new THREE.Vector3().fromArray(d.cam.look)); else cam.quaternion.fromArray(d.cam.quat);
  R.render(scene, cam); return R.domElement.toDataURL('image/png');
};
window.ready = true;
</script></body></html>`;

async function sheetPage() {
  const b = await browser();
  const p = await b.newPage({ viewport: { width: 2400, height: 1400 } });
  await p.route('http://kitswap.local/**', async (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === '/' || u.pathname === '/index.html') return route.fulfill({ contentType: 'text/html', body: PAGE });
    if (u.pathname.startsWith('/three/')) { const f = path.join(THREE_DIR, u.pathname.slice(7)); if (fs.existsSync(f)) return route.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(f) }); }
    return route.fulfill({ status: 404, body: '' });
  });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://kitswap.local/index.html', { timeout: 120000 });
  await p.waitForFunction(() => window.ready === true, null, { timeout: 60000 }).catch(() => { throw new Error('sheet page failed: ' + errs.join('; ')); });
  return p;
}

const fmtBox = (bb) => `x[${bb.min[0].toFixed(3)}..${bb.max[0].toFixed(3)}]\ny[${bb.min[1].toFixed(3)}..${bb.max[1].toFixed(3)}]\nz[${bb.min[2].toFixed(3)}..${bb.max[2].toFixed(3)}]`;

/** compare/<mod>.png (6 views × before/after) and compare/<mod>.bend.png (large bent-path check). */
export async function moduleSheets({ name, mod, before, after, beforeInfo, afterInfo, outDir, warnings = [], beforeMod = null, labels = ['BEFORE (backup)', 'AFTER (Tripo)'] }) {
  fs.mkdirSync(outDir, { recursive: true });
  const p = await sheetPage();
  const rows = [
    { mod: beforeMod, label: `${labels[0]}\n${beforeInfo.tris} tris\n${fmtBox(beforeInfo.bbox)}\nmax dx/L ${beforeInfo.seg.maxDxRel.toFixed(3)}\nx-slices ${beforeInfo.seg.slices}`, geo: packGeo(before) },
    { label: `${labels[1]}\n${afterInfo.tris} tris\n${fmtBox(afterInfo.bbox)}\nmax dx/L ${afterInfo.seg.maxDxRel.toFixed(3)}\nx-slices ${afterInfo.seg.slices}`, geo: packGeo(after) },
  ];
  const foot = `L=${mod.L} a=${(+mod.a).toFixed(3)} b=${(+mod.b).toFixed(3)} · pivot = x0 end centre (left in side/top views) · end view looks from +x toward the pivot` + (warnings.length ? `\n<span class="warn">⚠ ${warnings.join('\n⚠ ')}</span>` : '');
  const cols = [
    { name: 'side (x→, y↑)', view: 'side' }, { name: 'top (x→, z↓)', view: 'top' }, { name: 'end (from +x)', view: 'end', w: 170 },
    { name: '3/4', view: 'persp' }, { name: 'runtime silhouette', view: 'persp', sil: true },
    { name: 'bent 120° toward U', view: 'persp', bend: 'U', deg: 120, flat: true }, { name: 'bent 120° toward B', view: 'persp', bend: 'B', deg: 120, flat: true },
  ];
  await p.evaluate((s) => window.renderSheet(s), { title: `${name} — before / after`, rows, cols, mod, foot, w: 280, h: 200 });
  const f1 = path.join(outDir, `${name}.png`); await p.locator('#sheet').screenshot({ path: f1 });
  const bcols = [
    { name: 'bent 120° toward U (flat-shaded, edges >25°)', view: 'persp', bend: 'U', deg: 120, flat: true, edges: true, w: 560, h: 380 },
    { name: 'bent 120° toward B', view: 'persp', bend: 'B', deg: 120, flat: true, edges: true, w: 560, h: 380 },
    { name: 'bent 200° toward U (tight)', view: 'persp', bend: 'U', deg: 200, flat: true, w: 560, h: 380 },
  ];
  await p.evaluate((s) => window.renderSheet(s), { title: `${name} — bent-path check (same deformer as kitbash bendModule)`, rows, cols: bcols, mod, foot });
  const f2 = path.join(outDir, `${name}.bend.png`); await p.locator('#sheet').screenshot({ path: f2 });
  await p.close();
  return [f1, f2];
}

/** N-row comparison (e.g. Tripo full | new Tripo _lo | old greybox _lo): unit views + black silhouettes + bends,
 * and a second sheet with the runtime A-B-A-B-A strip (straight, bent, bent silhouette). Returns [unitSheet, stripSheet]. */
export async function rowsSheets({ name, title, rows, strips = null, outDir, foot = '' }) {
  fs.mkdirSync(outDir, { recursive: true });
  const p = await sheetPage();
  const pack = (r) => ({ mod: r.mod, label: r.label, geo: packGeo(r.g) });
  const cols = [
    { name: 'side (x→, y↑)', view: 'side' }, { name: 'top (x→, z↓)', view: 'top' }, { name: 'end (from +x)', view: 'end', w: 150 }, { name: '3/4', view: 'persp', flat: true },
    { name: 'silhouette side', view: 'side', sil: true }, { name: 'silhouette top', view: 'top', sil: true }, { name: 'silhouette 3/4', view: 'persp', sil: true },
    { name: 'bent 120° → U', view: 'persp', bend: 'U', deg: 120, flat: true, edges: true }, { name: 'bent 120° → B', view: 'persp', bend: 'B', deg: 120, flat: true, edges: true },
  ];
  await p.evaluate((s) => window.renderSheet(s), { title, rows: rows.map(pack), cols, mod: rows[0].mod, foot, w: 230, h: 170 });
  const f1 = path.join(outDir, `${name}.units.png`); await p.locator('#sheet').screenshot({ path: f1 });
  const out = [f1];
  if (strips) {
    const scols = [
      { name: 'A-B-A-B-A strip, straight (side)', view: 'side', w: 420, h: 150 }, { name: 'strip 3/4', view: 'persp', flat: true, w: 300, h: 200 },
      { name: 'strip bent 150° → U (edges)', view: 'persp', bend: 'U', deg: 150, flat: true, edges: true, w: 320, h: 220 }, { name: 'strip bent 150° → B', view: 'persp', bend: 'B', deg: 150, flat: true, edges: true, w: 320, h: 220 },
      { name: 'strip bent 150° → U, black silhouette', view: 'persp', bend: 'U', deg: 150, sil: true, w: 320, h: 220 },
    ];
    await p.evaluate((s) => window.renderSheet(s), { title: title + ' — runtime A-B-A-B-A strip', rows: strips.map(pack), cols: scols, mod: strips[0].mod, foot: '' });
    const f2 = path.join(outDir, `${name}.strip.png`); await p.locator('#sheet').screenshot({ path: f2 }); out.push(f2);
  }
  await p.close();
  return out;
}

/**
 * Standalone /civ/demo captures. Returns per-seed { file, kitUrl, kitStatus, kitBytes, kitSource, errors, ms }.
 */
export async function pageShots({ base, seeds, outDir, tag, quality = 'perf', w = 960, h = 540, extra = '' }) {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await browser(); const res = [];
  for (const s of seeds) {
    const t0 = Date.now();
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); // fresh cache per seed
    const p = await ctx.newPage(); const ev = []; let kit = null;
    p.on('response', async (r) => {
      const u = r.url(); if (r.status() >= 400) ev.push(`HTTP ${r.status()} ${u}`);
      if (/\/kitbash\/modules\.glb/.test(u)) { let n = null; try { n = (await r.body()).length; } catch { /* aborted */ } kit = { url: u.replace(base, ''), status: r.status(), bytes: n }; }
    });
    p.on('pageerror', (e) => ev.push('PAGEERR ' + e.message));
    p.on('console', (m) => { if (m.type() === 'error' || /kitbash/.test(m.text())) ev.push(m.type() + ' ' + m.text().slice(0, 200)); });
    try {
    await p.goto(`${base}/civ/demo/index.html?seed=${s}&quality=${quality}${extra}`);
    await p.waitForFunction(() => { const hd = window.__nebulaDemo; if (hd?.controls) hd.controls.autoRotate = false; const st = document.getElementById('status'); return st?.classList.contains('ready') && !/烘焙|加载|上传/.test(st.textContent); }, null, { timeout: 300000, polling: 250 });
    await p.waitForTimeout(5000);
    const info = await p.evaluate(() => { const c = window.__nebulaDemo?.getConfig?.() || {}; return { kitSource: c.stats?.kitSource ?? c.kitSource ?? null, lang: c.lang?.id ?? c.language ?? null }; }).catch(() => ({}));
    const file = path.join(outDir, `${tag}_${s}.png`); await p.screenshot({ path: file });
    res.push({ seed: s, file, kit, ...info, errors: ev, ms: Date.now() - t0 });
    } catch (e) { res.push({ seed: s, file: null, kit, errors: [...ev, 'CHECK FAILED ' + e.message.split('\n')[0]], ms: Date.now() - t0 }); }
    await ctx.close().catch(() => {});
  }
  return res;
}

/** Side-by-side before/after page shots → one png. */
export async function stitchPairs(pairs, outFile, title, labels = ['before', 'after']) {
  const b = await browser(); const p = await b.newPage({ viewport: { width: 2000, height: 800 } });
  const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const rows = pairs.map(([bf, af, lab]) => `<div style="display:flex;gap:8px;margin:6px 0"><div><div>${lab} · ${labels[0]}</div><img width="640" src="${img(bf)}"></div><div><div>${lab} · ${labels[1]}</div><img width="640" src="${img(af)}"></div></div>`).join('');
  await p.setContent(`<body style="margin:0;background:#0b0e12;color:#cfd8e3;font:13px monospace"><div id="s" style="display:inline-block;padding:12px"><div style="color:#ffc56b;font-size:15px">${title}</div>${rows}</div></body>`);
  await p.waitForTimeout(300);
  await p.locator('#s').screenshot({ path: outFile }); await p.close(); return outFile;
}

/** Lit flat-shaded render of exported megastructure geometry from the page camera → png file. */
export async function structureShot(d, file) {
  const p = await sheetPage();
  const url = await p.evaluate((x) => window.renderStructure(x), d);
  fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64')); await p.close(); return file;
}
