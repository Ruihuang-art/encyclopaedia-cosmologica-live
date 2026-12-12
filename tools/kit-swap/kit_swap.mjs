#!/usr/bin/env node
// kit_swap — replace kit modules in public/kitbash/modules.glb with Tripo-generated glbs (studio-claim PREVIEW only).
// See README.md next to this file (copy in /workspace/handoff/kit-tripo/README.md).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import { MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import * as G from './geom.mjs';
import * as LO from './lo.mjs';
import * as MC from './modchain.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '../..');
const MODULES = path.join(APP, 'public/kitbash/modules.glb');
const KITBASH_JS = path.join(APP, 'vendor/nebula-demo/src/kitbash.js');
const BACKUP = process.env.KIT_BACKUP || '/workspace/backup/kit_pre_tripo_20261008_0404/kitbash/modules.glb';
const DEPLOY = process.env.KIT_DEPLOY || '/workspace/site_v2/tools/deploy_branch_3081.sh';
const PREVIEW = process.env.KIT_PREVIEW || 'http://127.0.0.1:3081';
const TUNNEL = process.env.KIT_TUNNEL || 'https://wma-statute-urw-americas.trycloudflare.com';
const GOLDEN = path.join(APP, 'src/lib/civgen/v2/golden.json');
const SEG_DIR = path.join(APP, 'public/kitbash/segments');
const SEG_MANIFEST = path.join(SEG_DIR, 'manifest.json');
const GREYBOX = process.env.KIT_GREYBOX || '/workspace/kit-style/gen_greybox_v26/_work/geo';
// placeholder units (GLYPHSEG): first existing file wins
const PLACEHOLDERS = {
  straight_band: ['straight_band.glb'],
  straight_band_B: ['short_band.glb'],
  straight_deck: ['unit_deck.glb', 'straight_deck.glb'],
  straight_deck_B: ['short_unit_deck.glb', 'short_deck.glb'],
  straight_blade: ['straight_blade.glb'],
};

// ---------------- args ----------------
const argv = process.argv.slice(2);
const opt = { inputs: [], revert: [], append: [], segments: [], segRemove: [], segPlaceholders: false, segMaxTris: 3000, segLoops: 8, batch: false, dry: false, deploy: true, page: true, pageBefore: true, axis: 'aabb', autoSign: true, maxTris: 30000, slices: 24, crease: 35, rot: null, flipx: false, seeds: null, inDir: process.env.KIT_IN || '/workspace/handoff/kit-tripo', inspect: false };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]; const nx = () => { if (i + 1 >= argv.length) die(`${a} needs a value`); return argv[++i]; };
  if (a === '--batch') opt.batch = true;
  else if (a === '--dry-run') opt.dry = true;
  else if (a === '--revert') opt.revert.push(...nx().split(','));
  else if (a === '--rot') opt.rot = nx();
  else if (a === '--flipx') opt.flipx = true;
  else if (a === '--axis') opt.axis = nx();
  else if (a === '--no-auto-sign') opt.autoSign = false;
  else if (a === '--max-tris') opt.maxTris = +nx();
  else if (a === '--slices') opt.slices = +nx();
  else if (a === '--crease') opt.crease = +nx();
  else if (a === '--seeds') opt.seeds = nx().split(',').map(Number);
  else if (a === '--in') opt.inDir = nx();
  else if (a === '--no-deploy') opt.deploy = false;
  else if (a === '--no-page') opt.page = false;
  else if (a === '--no-page-before') opt.pageBefore = false;
  else if (a === '--inspect') opt.inspect = true;
  else if (a === '--segment') { const n = nx(); opt.segments.push({ name: n, file: nx() }); }
  else if (a === '--segment-placeholders') opt.segPlaceholders = true;
  else if (a === '--segment-lo') opt.segLo = true; // greybox placeholders as <name>_lo: the perf over-budget fallback units
  else if (a === '--segment-remove') opt.segRemove.push(...nx().split(','));
  else if (a === '--make-lo') opt.makeLo = nx().split(','); // straight_<p>[_B] | all → <unit>_lo derived from the installed Tripo unit (locked ports)
  else if (a === '--mod-from-units') opt.modFromUnits = nx().split(','); // mod_<band|deck>_<A|B> | all → rebuilt from the installed Tripo straight_<kit>[_B] units (A-B-A chain, fit to the original module bbox)
  else if (a === '--mod-chain') { opt.modChain = opt.modChain || {}; for (const kv of nx().split(',')) { const [k, v] = kv.split('='); opt.modChain[resolveName0(k)] = v.toUpperCase(); } } // e.g. mod_band_A=ABA (overrides the auto pick)
  else if (a === '--mod-fit') opt.modFit = nx();
  else if (a === '--mod-lock-ports') opt.modLockPorts = true; // locked-port decimation also for --mod-fit bbox (default on for port) // bbox (default: fit the original module bbox) | port (x→[0,L], end section → the original module's port extents)
  else if (a === '--append') opt.append.push(nx()); // file.glb[=mod_name] → install as mod_<name> (new node when missing; contract: pivot x=0 end-face centre, y thin/z wide, ≤3k tris, ≥24 (A) / ≥12 (B) even x-loops, sidecar <file>.json end_section a/b + L)
  else if (a === '--lo-tris') { const [mn, mx] = nx().split('-').map(Number); opt.loTris = [mn, mx]; }
  else if (a === '--seg-max-tris') opt.segMaxTris = +nx();
  else if (a === '--seg-loops') opt.segLoops = +nx();
  else if (a === '-h' || a === '--help') { console.log(fs.readFileSync(path.join(HERE, 'README.md'), 'utf8')); process.exit(0); }
  else if (a.startsWith('--')) die(`unknown flag ${a}`);
  else opt.inputs.push(a);
}
function resolveName0(s) { return s.startsWith('mod_') ? s : 'mod_' + s; }
function die(m) { console.error('kit_swap: ' + m); process.exit(2); }
const T0 = Date.now(); const lap = () => ((Date.now() - T0) / 1000).toFixed(1) + 's';
const log = (...a) => console.log(`[${lap()}]`, ...a);

// ---------------- gltf io ----------------
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'draco3d.decoder': await draco3d.createDecoderModule(),
  'meshopt.decoder': MeshoptDecoder,
});
await MeshoptDecoder.ready;

function nodeGeometry(node) { // module node → {pos,nor,idx} in node-local = world (kit nodes have identity TRS)
  const prim = node.getMesh().listPrimitives()[0];
  const pa = prim.getAttribute('POSITION'), na = prim.getAttribute('NORMAL'), ia = prim.getIndices();
  return { pos: Float32Array.from(pa.getArray()), nor: na ? Float32Array.from(na.getArray()) : null, idx: ia ? Uint32Array.from(ia.getArray()) : Uint32Array.from({ length: pa.getCount() }, (_, k) => k) };
}
const kitNodes = (doc) => new Map(doc.getRoot().listNodes().filter((n) => n.getMesh() && n.getExtras()?.L).map((n) => [n.getName(), n]));

function setGeometry(doc, node, g) {
  const buf = doc.getRoot().listBuffers()[0] || doc.createBuffer();
  const prim = node.getMesh().listPrimitives()[0];
  const old = [...prim.listAttributes(), prim.getIndices()].filter(Boolean);
  for (const s of prim.listSemantics()) prim.setAttribute(s, null);
  const nV = g.pos.length / 3;
  prim.setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(Float32Array.from(g.pos)).setBuffer(buf));
  prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(Float32Array.from(g.nor)).setBuffer(buf));
  prim.setIndices(doc.createAccessor().setType('SCALAR').setArray(nV < 65535 ? Uint16Array.from(g.idx) : Uint32Array.from(g.idx)).setBuffer(buf));
  prim.setMaterial(null); prim.setMode(4);
  for (const a of old) if (a.listParents().filter((p) => p.propertyType !== 'Root').length === 0) a.dispose();
}

/** Any glb → one merged triangle mesh in world space (materials/textures/uvs dropped). */
async function loadMerged(file) {
  const doc = await io.read(file);
  await doc.transform(dequantize());
  const pos = []; const idx = []; const nor = []; let hasNor = true; let skipped = 0; let prims = 0;
  const root = doc.getRoot(); const scene = root.getDefaultScene() || root.listScenes()[0];
  const visit = (node) => {
    const m = node.getMesh();
    if (m) {
      const W = node.getWorldMatrix();
      for (const p of m.listPrimitives()) {
        const mode = p.getMode(); const pa = p.getAttribute('POSITION'); if (!pa) continue;
        if (![4, 5, 6].includes(mode)) { skipped++; continue; }
        prims++;
        const base = pos.length / 3; const el = [];
        for (let i = 0; i < pa.getCount(); i++) { pa.getElement(i, el); const [x, y, z] = el; pos.push(W[0] * x + W[4] * y + W[8] * z + W[12], W[1] * x + W[5] * y + W[9] * z + W[13], W[2] * x + W[6] * y + W[10] * z + W[14]); }
        const na = p.getAttribute('NORMAL');
        if (!na) hasNor = false;
        else { // normal matrix = inverse-transpose of W's 3x3 (cofactor matrix; scale irrelevant after normalise)
          const a = W[0], b = W[4], c = W[8], d = W[1], e = W[5], f = W[9], g = W[2], h = W[6], k = W[10];
          const C = [e * k - f * h, -(d * k - f * g), d * h - e * g, -(b * k - c * h), a * k - c * g, -(a * h - b * g), b * f - c * e, -(a * f - c * d), a * e - b * d];
          for (let i = 0; i < na.getCount(); i++) { na.getElement(i, el); const [x, y, z] = el; const nx = C[0] * x + C[3] * y + C[6] * z, ny = C[1] * x + C[4] * y + C[7] * z, nz = C[2] * x + C[5] * y + C[8] * z; const l = Math.hypot(nx, ny, nz) || 1; nor.push(nx / l, ny / l, nz / l); }
        }
        const ia = p.getIndices(); const I = ia ? Array.from(ia.getArray()) : Array.from({ length: pa.getCount() }, (_, k) => k);
        const det = W[0] * (W[5] * W[10] - W[9] * W[6]) - W[4] * (W[1] * W[10] - W[9] * W[2]) + W[8] * (W[1] * W[6] - W[5] * W[2]);
        const push = (a, b, c) => (det < 0 ? idx.push(base + a, base + c, base + b) : idx.push(base + a, base + b, base + c));
        if (mode === 4) for (let t = 0; t + 2 < I.length; t += 3) push(I[t], I[t + 1], I[t + 2]);
        else if (mode === 5) for (let t = 0; t + 2 < I.length; t++) (t % 2 ? push(I[t + 1], I[t], I[t + 2]) : push(I[t], I[t + 1], I[t + 2]));
        else for (let t = 1; t + 1 < I.length; t++) push(I[0], I[t], I[t + 1]);
      }
    }
    for (const c of node.listChildren()) visit(c);
  };
  if (scene) for (const n of scene.listChildren()) visit(n); else for (const n of root.listNodes()) if (!n.getParentNode()) visit(n);
  if (!idx.length) throw new Error(`${file}: no triangle geometry found`);
  return { mesh: { pos: Float32Array.from(pos), idx: Uint32Array.from(idx), nor: hasNor && nor.length === pos.length ? Float32Array.from(nor) : null }, info: { prims, skipped, meshes: root.listMeshes().length, materials: root.listMaterials().length, textures: root.listTextures().length, ext: root.listExtensionsUsed().map((e) => e.extensionName) } };
}

const sha = (f) => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');
const boxOf = (pos) => { const b = G.bbox(pos); return { min: b.min.map((v) => +v.toFixed(4)), max: b.max.map((v) => +v.toFixed(4)) }; };
const fmtB = (b) => `x[${b.min[0]}..${b.max[0]}] y[${b.min[1]}..${b.max[1]}] z[${b.min[2]}..${b.max[2]}]`;

// ---------------- the per-module pipeline ----------------
async function processOne(file, name, target, backupGeo, ov) {
  const t0 = Date.now(); const warn = [];
  const ex = target.getExtras(); const tg = nodeGeometry(target); const tb = G.bbox(tg.pos);
  const tgt = { min: tb.min, max: tb.max }; const L = ex.L;
  const { mesh: raw, info } = await loadMerged(file);
  const rawTris = G.triCount(raw); const rawBox = boxOf(raw.pos);
  let m = G.weld(raw);
  // 1) orientation
  let R = G.I3; let orient = '';
  if (ov.rot) { R = G.parseRot(ov.rot); orient = `--rot ${ov.rot}`; }
  else {
    let R0 = G.I3;
    if (ov.axis === 'pca') { R0 = G.principalAxes(m); orient = 'pca'; } else orient = 'aabb';
    const s = G.bbox(G.applyMat3(m, R0).pos).size;
    const order = [0, 1, 2].sort((p, q) => s[q] - s[p]); // long, mid, short
    const tYbig = (tgt.max[1] - tgt.min[1]) >= (tgt.max[2] - tgt.min[2]);
    const P = tYbig ? G.permRot(order[0], order[1], order[2]) : G.permRot(order[0], order[2], order[1]);
    R = G.mat3Mul(P, R0);
    orient += ` long=${'xyz'[order[0]]}→x`;
    if (s[order[0]] < 1.15 * s[order[1]]) warn.push(`long axis ambiguous (extents ${s.map((v) => v.toFixed(3)).join('/')}) — check side view; override with --rot`);
    if (ov.autoSign) {
      const ref = G.profile({ pos: tg.pos, idx: tg.idx });
      const flips = { id: G.I3, rz180: G.rotAxis('z', 180), ry180: G.rotAxis('y', 180), rx180: G.rotAxis('x', 180) };
      const cands = Object.entries(flips).map(([k, F]) => [k, F]);
      const minorClose = s[order[1]] < 1.25 * s[order[2]];
      if (minorClose) for (const [k, F] of Object.entries(flips)) cands.push(['rx90·' + k, G.mat3Mul(F, G.rotAxis('x', 90))]);
      const scored = cands.map(([k, F]) => { const RR = G.mat3Mul(F, R); const fm = G.fitBox(G.applyMat3(m, RR), tgt).mesh; return { k, RR, d: G.profileDist(G.profile(fm), ref) }; }).sort((p, q) => p.d - q.d);
      // x-end decision: best candidate that keeps the source's +long direction vs best that reverses it.
      // On a near-tie keep the source direction (Tripo exports usually keep the prompt's 'front').
      const keepsX = (k) => /(^|·)(id|rx180)$/.test(k);
      const tol = 0.1 * scored[0].d + 0.005;
      const bestKeep = scored.find((c) => keepsX(c.k)), bestFlip = scored.find((c) => !keepsX(c.k));
      let pick = scored[0];
      const tie = Math.abs(bestKeep.d - bestFlip.d) < tol;
      if (tie) pick = scored.find((c) => keepsX(c.k) && c.d - bestKeep.d < tol && c.k === bestKeep.k);
      R = pick.RR; orient += ` sign=${pick.k} (profile d keep-x ${bestKeep.d.toFixed(3)} / flip-x ${bestFlip.d.toFixed(3)})`;
      if (tie) warn.push(`which end is the pivot (x=0) is ambiguous (profile keep-x ${bestKeep.d.toFixed(3)} ≈ flip-x ${bestFlip.d.toFixed(3)}); kept the source direction — check the side view, use --flipx to swap ends`);
    }
  }
  if (ov.flipx) { R = G.mat3Mul(G.rotAxis('y', 180), R); orient += ' +flipx(Ry180)'; }
  m = G.applyMat3(m, R);
  // 2) exact non-uniform fit to the module's bbox (pivot at x=0 end centre)
  const fit = G.fitBox(m, tgt); m = fit.mesh;
  const sx = fit.scale; const aniso = Math.max(...sx) / Math.min(...sx);
  if (aniso > 2.5) warn.push(`non-uniform fit: per-axis scale ${sx.map((v) => v.toPrecision(3)).join(' / ')} (×${aniso.toFixed(1)} anisotropy) — Tripo proportions differ a lot from the module`);
  // 3) decimate
  const simp = await G.simplify(m, Math.round(ov.maxTris * (ov.slices ? 0.85 : 1)));
  m = simp.mesh;
  // 4) bending segmentation
  const seg0 = G.segStats(m, L); let subdiv = null;
  if (ov.slices && seg0.maxDxRel > 1 / ov.slices + 1e-6) {
    const before = G.triCount(m); m = G.sliceAlongX(m, L, ov.slices);
    subdiv = { before, after: G.triCount(m), maxDxRelBefore: +seg0.maxDxRel.toFixed(4) };
    if (seg0.maxDxRel > 0.25) warn.push(`coarse along x (max edge dx = ${(seg0.maxDxRel * 100).toFixed(0)}% of L) → auto-subdivided into ${ov.slices} x-slices`);
  }
  if (G.triCount(m) > ov.maxTris * 1.3) warn.push(`${G.triCount(m)} tris after x-subdivision (> ${ov.maxTris}); lower --max-tris or --slices`);
  const seg = G.segStats(m, L);
  // 5) normals (creased), drop everything else
  const out = G.creasedNormals(m, ov.crease);
  const outBox = boxOf(out.pos);
  const err = [0, 1, 2].reduce((e, k) => Math.max(e, Math.abs(outBox.min[k] - tgt.min[k]), Math.abs(outBox.max[k] - tgt.max[k])), 0);
  if (err > 1e-3) warn.push(`bbox mismatch ${err}`);
  return {
    name, file, out, warn,
    report: {
      module: name, input: file, input_info: info, raw_tris: rawTris, raw_bbox: rawBox, orient, scale: sx.map((v) => +v.toPrecision(4)),
      simplify: simp.method, subdiv, tris: G.triCount(out), verts: out.pos.length / 3, bbox: outBox, target_bbox: boxOf(tg.pos),
      seg: { maxDxRel: +seg.maxDxRel.toFixed(4), slices: seg.slices }, backup_tris: G.triCount(backupGeo), backup_seg: G.segStats(backupGeo, L), ms: Date.now() - t0, warnings: warn,
    },
  };
}

function removeNode(doc, node) {
  const mesh = node.getMesh(); node.dispose();
  if (mesh && mesh.listParents().filter((p) => p.propertyType !== 'Root').length === 0) { for (const prim of mesh.listPrimitives()) { const acc = [...prim.listAttributes(), prim.getIndices()].filter(Boolean); prim.dispose(); for (const a of acc) if (a.listParents().filter((p) => p.propertyType !== 'Root').length === 0) a.dispose(); } mesh.dispose(); }
}
function addNode(doc, name, extras, g) {
  const buf = doc.getRoot().listBuffers()[0] || doc.createBuffer();
  const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(Float32Array.from(g.pos)).setBuffer(buf))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(Float32Array.from(g.nor)).setBuffer(buf))
    .setIndices(doc.createAccessor().setType('SCALAR').setArray(g.pos.length / 3 < 65535 ? Uint16Array.from(g.idx) : Uint32Array.from(g.idx)).setBuffer(buf));
  const node = doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)).setExtras(extras);
  const root = doc.getRoot(); const scene = root.getDefaultScene() || root.listScenes()[0] || doc.createScene(); scene.addChild(node); return node;
}
/** port (x=0 / x=L plane) yz points, exact plane (tolRel of L) */
const planePts = (g, X, L, tolRel = 1e-5) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) if (Math.abs(g.pos[i] - X) <= L * tolRel) o.push([g.pos[i + 1], g.pos[i + 2]]); return o; };
const ext2 = (P) => { const b = [Infinity, -Infinity, Infinity, -Infinity]; for (const [y, z] of P) { b[0] = Math.min(b[0], y); b[1] = Math.max(b[1], y); b[2] = Math.min(b[2], z); b[3] = Math.max(b[3], z); } return { a: (b[1] - b[0]) / 2, b: (b[3] - b[2]) / 2, cy: (b[1] + b[0]) / 2, cz: (b[3] + b[2]) / 2 }; };
/** even x-loops: largest N ∈ {req, …} such that every plane x = k·L/N carries vertices; returns count of planes hit for N=req */
function evenLoops(g, L, N) { let hit = 0; for (let k = 0; k <= N; k++) { const X = (k * L) / N; let ok = false; for (let i = 0; i < g.pos.length; i += 3) if (Math.abs(g.pos[i] - X) <= L * 1e-4) { ok = true; break; } if (ok) hit++; } return hit; }
/**
 * Contract install for appended / Tripo-delivered kit modules (e.g. mod_blade_A / mod_blade_B):
 * pivot x=0 end-face centre, x∈[0,L]; y = thin (section a), z = wide (section b); single mesh, positions+normals; ≤3k tris;
 * ≥24 (A) / ≥12 (B) even x-loops. Normalised by the END SECTION (sidecar end_section a/b, L), middle may bulge.
 * A compliant file is used as-is (geometry/normals untouched).
 */
async function processAppend(file, name) {
  const warn = []; const viol = []; const { mesh: raw, info } = await loadMerged(file); const rawTris = G.triCount(raw);
  let side = null; const sf = file.replace(/\.glb$/i, '.json'); if (fs.existsSync(sf)) { const j = JSON.parse(fs.readFileSync(sf, 'utf8')); const es = j.end_section || j.endSection || j; side = { a: +(es.a ?? NaN), b: +(es.b ?? NaN), L: +(j.L ?? es.L ?? NaN), file: sf }; }
  const isB = /_B$/.test(name); const NL = isB ? 12 : 24; const MAXT = 3000;
  const bb = G.bbox(raw.pos); const L0 = bb.max[0];
  const p0 = planePts(raw, 0, L0), pL = planePts(raw, L0, L0); const e0 = p0.length ? ext2(p0) : null, eL = pL.length ? ext2(pL) : null;
  if (info.meshes !== 1 || info.prims !== 1) viol.push(`${info.meshes} meshes / ${info.prims} primitives (want 1)`);
  if (!raw.nor) viol.push('no normals');
  if (rawTris > MAXT) viol.push(`${rawTris} tris > ${MAXT}`);
  if (Math.abs(bb.min[0]) > 1e-4 * (bb.size[0] || 1)) viol.push(`x min ${bb.min[0].toPrecision(4)} ≠ 0 (pivot must be the x=0 end face)`);
  if (!e0) viol.push('no vertices on the x=0 end plane');
  else { if (Math.hypot(e0.cy, e0.cz) > 1e-3 * Math.max(e0.a, e0.b)) viol.push(`x=0 end-face centre at (${e0.cy.toPrecision(3)}, ${e0.cz.toPrecision(3)}) ≠ origin`); if (e0.a >= e0.b) viol.push(`end section y ${e0.a.toPrecision(3)} ≥ z ${e0.b.toPrecision(3)} (y must be the thin axis)`); }
  const loops = evenLoops(raw, L0, NL); if (loops < NL + 1) viol.push(`${loops - 1}/${NL} even x-loops (need ≥${NL} for ${isB ? 'B' : 'A'})`);
  if (side) { if (Number.isFinite(side.L) && Math.abs(side.L - L0) > 0.01 * side.L) viol.push(`bbox L ${L0.toPrecision(4)} ≠ sidecar L ${side.L}`); if (e0 && Number.isFinite(side.a) && (Math.abs(e0.a - side.a) > 0.02 * side.a || Math.abs(e0.b - side.b) > 0.02 * side.b)) viol.push(`end section ${e0.a.toPrecision(4)}/${e0.b.toPrecision(4)} ≠ sidecar a/b ${side.a}/${side.b}`); }
  let out, how;
  if (!viol.length) { out = { pos: raw.pos, nor: raw.nor, idx: raw.idx }; how = 'COMPLIANT → used as-is'; }
  else {
    // normalise: long→x, thin→y, wide→z (aabb), pivot = x=0 end-face centre, end section → sidecar a/b (or as measured), L → sidecar L
    let m = G.weld(raw); const s = G.bbox(m.pos).size; const ord = [0, 1, 2].sort((p, q) => s[q] - s[p]);
    m = G.applyMat3(m, G.permRot(ord[0], ord[2], ord[1]));
    let b2 = G.bbox(m.pos); const Lm = b2.size[0]; let P = Float32Array.from(m.pos); for (let i = 0; i < P.length; i += 3) P[i] -= b2.min[0];
    let q0 = ext2(planePts({ pos: P }, 0, Lm, 1e-4)); if (!Number.isFinite(q0.a)) { warn.push('no exact x=0 end face after orienting; end section taken from the first 1% of L'); q0 = ext2(planePts({ pos: P }, 0, Lm, 1e-2)); }
    const tA = side && Number.isFinite(side.a) ? side.a : q0.a, tB = side && Number.isFinite(side.b) ? side.b : q0.b, tL = side && Number.isFinite(side.L) ? side.L : Lm;
    const k = [tL / Lm, tA / q0.a, tB / q0.b];
    for (let i = 0; i < P.length; i += 3) { P[i] = Math.min(tL, Math.max(0, P[i] * k[0])); P[i + 1] = (P[i + 1] - q0.cy) * k[1]; P[i + 2] = (P[i + 2] - q0.cz) * k[2]; }
    m = { pos: P, idx: m.idx };
    const simp = await G.simplify(m, Math.round(MAXT * 0.7)); m = simp.mesh; if (simp.method !== 'none') warn.push(`decimated ${rawTris}→${G.triCount(m)} (${simp.method}); end loops not locked — check the port`);
    const bt = G.triCount(m); m = G.sliceAlongX(m, tL, NL);
    out = G.creasedNormals(m, opt.crease); how = `normalised (${viol.join('; ')}): axes long/thin/wide → x/y/z, end-face centre → origin, end section ×${k[1].toPrecision(3)}/${k[2].toPrecision(3)} → a/b ${tA.toPrecision(4)}/${tB.toPrecision(4)}, L ×${k[0].toPrecision(3)}, ${NL} even x-slices (${bt}→${G.triCount(out)} tris)`;
    if (G.triCount(out) > MAXT) warn.push(`${G.triCount(out)} tris > ${MAXT} after x-slicing`);
  }
  const L = G.bbox(out.pos).max[0]; const q = ext2(planePts(out, 0, L)); const qL = ext2(planePts(out, L, L));
  const extras = { L: +L.toFixed(6), a: side && Number.isFinite(side.a) ? side.a : +q.a.toFixed(6), b: side && Number.isFinite(side.b) ? side.b : +q.b.toFixed(6) };
  const endMatchRel = Math.max(Math.abs(q.a - qL.a) / extras.a, Math.abs(q.b - qL.b) / extras.b);
  if (endMatchRel > 0.01) warn.push(`x=0 and x=L end sections differ by ${(endMatchRel * 100).toFixed(1)} %`);
  return { out, extras, warn, how, report: { module: name, input: file, sidecar: side, input_info: info, raw_tris: rawTris, compliant: !viol.length, violations: viol, how, tris: G.triCount(out), extras, even_loops_req: NL, even_loops: evenLoops(out, L, NL) - 1, seg: G.segStats(out, L), end_sections: { x0: [q.a, q.b].map((v) => +v.toFixed(5)), xL: [qL.a, qL.b].map((v) => +v.toFixed(5)) }, warnings: warn } };
}

// ---------------- GLYPHSEG segment units ----------------
const SEG_NAME = /^(straight_(band|deck|blade|oct)(_B)?|cap_deck)(_perf|_lo)?$/;
function readSegManifest() { try { return JSON.parse(fs.readFileSync(SEG_MANIFEST, 'utf8')); } catch { return { version: 1, note: 'GLYPHSEG tile units (kit_swap --segment). Rest pose x∈[0,L] L = unit length, y∈[-a,a], z∈[-b,b] as supplied (not rescaled); tile length on a span = (L/a) × section a, pivot x=0 end centre.', units: {} }; } }
async function readUnitGeo(name) { const f = path.join(SEG_DIR, name + '.glb'); if (!fs.existsSync(f)) return null; const d = await io.read(f); const n = d.getRoot().listNodes().find((x) => x.getMesh()); return n ? nodeGeometry(n) : null; }
/** strip of k copies along x (what N tiles along a span look like before bending) */
function tileStrip(g, L, k) {
  const nv = g.pos.length / 3; const pos = new Float32Array(g.pos.length * k), nor = new Float32Array(g.pos.length * k), idx = new Uint32Array(g.idx.length * k);
  for (let c = 0; c < k; c++) { for (let i = 0; i < nv; i++) { pos[(c * nv + i) * 3] = g.pos[i * 3] + c * L; pos[(c * nv + i) * 3 + 1] = g.pos[i * 3 + 1]; pos[(c * nv + i) * 3 + 2] = g.pos[i * 3 + 2]; } nor.set(g.nor || new Float32Array(g.pos.length), c * g.pos.length); for (let t = 0; t < g.idx.length; t++) idx[c * g.idx.length + t] = g.idx[t] + c * nv; }
  return { pos, nor, idx };
}
/** strip of mixed units laid end to end along x: items = [{ g, L }] (A-B-A-B-…-A preview) */
function seqStrip(items) {
  const P = [], N = [], I = []; let x0 = 0;
  for (const { g, L } of items) { const base = P.length / 3; for (let i = 0; i < g.pos.length; i += 3) { P.push(g.pos[i] + x0, g.pos[i + 1], g.pos[i + 2]); } const n = g.nor || G.creasedNormals(g, 35).nor; if (n.length === g.pos.length) N.push(...n); else for (let i = 0; i < g.pos.length; i++) N.push(0); for (const v of g.idx) I.push(v + base); x0 += L; }
  return { pos: Float32Array.from(P), nor: Float32Array.from(N), idx: Uint32Array.from(I) };
}
/** port outline of one end in normalised section units: the side-wall edges lying in the end plane (faces with exactly
 * two vertices on the plane — cap triangulation / T-junctions are ignored) + the port vertices */
function portOutline(g, u, end, tolRel = ENDTOL) {
  const X = end ? u.L : 0, tol = u.L * tolRel; const on = (v) => Math.abs(g.pos[v * 3] - X) <= tol;
  const P = (v) => [g.pos[v * 3 + 1] / u.a, g.pos[v * 3 + 2] / u.b]; const segs = [], verts = [];
  for (let t = 0; t < g.idx.length; t += 3) { const f = [g.idx[t], g.idx[t + 1], g.idx[t + 2]]; const o = f.map(on); const n = o.filter(Boolean).length; if (n === 2) { const e = f.filter((_, k) => o[k]); segs.push([P(e[0]), P(e[1])]); } }
  for (let v = 0; v < g.pos.length / 3; v++) if (on(v)) verts.push(P(v));
  return { segs, verts };
}
function ptSegs(p, segs) { let m = Infinity; for (const [a, b] of segs) { const abx = b[0] - a[0], aby = b[1] - a[1]; const l2 = abx * abx + aby * aby || 1e-12; const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * abx + (p[1] - a[1]) * aby) / l2)); m = Math.min(m, Math.hypot(p[0] - a[0] - t * abx, p[1] - a[1] - t * aby)); } return m; }
/** A↔B port mismatch (normalised section units): symmetric max distance of each port's vertices to the other port's
 * outline edges, over both seams (g1.xL|g2.x0 and g2.xL|g1.x0). 0 = identical outlines, whatever the vertex sampling. */
function outlineDev(g1, u1, g2, u2, tolRel = ENDTOL) {
  let m = 0, any = false;
  for (const [A, B] of [[portOutline(g1, u1, 1, tolRel), portOutline(g2, u2, 0, tolRel)], [portOutline(g2, u2, 1, tolRel), portOutline(g1, u1, 0, tolRel)]]) {
    if (!A.segs.length || !B.segs.length) continue; any = true;
    for (const p of A.verts) m = Math.max(m, ptSegs(p, B.segs)); for (const p of B.verts) m = Math.max(m, ptSegs(p, A.segs));
  }
  return any ? m : null;
}
const ENDTOL = 1e-4;
/** vertices lying on the x=0 / x=L end planes (the tile "ports") */
function portVerts(g, L) { const out = [[], []]; for (let i = 0; i < g.pos.length; i += 3) { const x = g.pos[i]; if (Math.abs(x) <= L * ENDTOL) out[0].push([g.pos[i + 1], g.pos[i + 2]]); else if (Math.abs(x - L) <= L * ENDTOL) out[1].push([g.pos[i + 1], g.pos[i + 2]]); } return out; }
function portDev(A, B) { // symmetric max nearest distance between two 2D point sets
  const one = (P, Q) => { let m = 0; for (const p of P) { let d = Infinity; for (const q of Q) d = Math.min(d, Math.hypot(p[0] - q[0], p[1] - q[1])); m = Math.max(m, d); } return m; };
  if (!A.length || !B.length) return Infinity; return Math.max(one(A, B), one(B, A));
}
function endMatch(g, L, sa, sb) { // compare the two ends' outlines (y/z extents) in units of the END section
  const bx = G.bbox(g.pos); const b = { size: [bx.size[0], sa ? 2 * sa : bx.size[1], sb ? 2 * sb : bx.size[2]] }; const [e0, e1] = portVerts(g, L);
  if (!e0.length || !e1.length) return null;
  const ext = (E) => [Math.min(...E.map((p) => p[0])), Math.max(...E.map((p) => p[0])), Math.min(...E.map((p) => p[1])), Math.max(...E.map((p) => p[1]))];
  const A = ext(e0), B = ext(e1); return Math.max(Math.abs(A[0] - B[0]) / b.size[1], Math.abs(A[1] - B[1]) / b.size[1], Math.abs(A[2] - B[2]) / b.size[2], Math.abs(A[3] - B[3]) / b.size[2]);
}
function smoothNor(g) { // per-vertex area-weighted normals, same vertex count (attribute for the simplifier)
  const p = g.pos, ix = g.idx, n = new Float32Array(p.length);
  for (let t = 0; t < ix.length; t += 3) { const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3; const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2]; const f = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; for (const v of [a, b, c]) for (let k = 0; k < 3; k++) n[v + k] += f[k]; }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } return n;
}
/** cheap tile: decimate with BOTH end loops locked (ports unchanged), keep the unit's normals. null if ports drift. */
/** meshopt decimation with every vertex on the x=0 / x=L planes locked and open borders locked (T-junction joints) → ports unchanged */
async function lockedDecimate(g, L, target) {
  if (target >= g.idx.length / 3) return { g: { pos: g.pos, idx: g.idx }, dev: 0 };
  await MeshoptSimplifier.ready;
  const n = g.pos.length / 3; const lock = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const x = g.pos[i * 3]; if (Math.abs(x) <= L * ENDTOL || Math.abs(x - L) <= L * ENDTOL) lock[i] = 1; }
  // also lock the 1-ring neighbours of the port vertices: otherwise side faces next to a port can collapse INTO the end plane and change its outline
  const port = lock.slice(); for (let t = 0; t < g.idx.length; t += 3) { const f = [g.idx[t], g.idx[t + 1], g.idx[t + 2]]; if (f.some((v) => port[v])) for (const v of f) lock[v] = 1; }
  const nor = smoothNor(g);
  const [idx] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(g.idx), Float32Array.from(g.pos), 3, Float32Array.from(nor), 3, [0.3, 0.3, 0.3], lock, target * 3, 0.05, ['LockBorder']);
  const used = new Int32Array(n).fill(-1); const P = []; const out = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) { const v = idx[i]; if (used[v] < 0) { used[v] = P.length / 3; P.push(g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]); } out[i] = used[v]; }
  const pg = { pos: Float32Array.from(P), idx: out };
  const fp = portVerts(g, L), pp = portVerts(pg, L); const sec = Math.min(...G.bbox(g.pos).size.slice(1));
  return { g: pg, dev: Math.max(portDev(fp[0], pp[0]), portDev(fp[1], pp[1]), portDev(pp[0], fp[0]), portDev(pp[1], fp[1])) / sec };
}
async function perfVariant(g, L, target, secSize = null) {
  await MeshoptSimplifier.ready;
  const n = g.pos.length / 3; const lock = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const x = g.pos[i * 3]; if (Math.abs(x) <= L * ENDTOL || Math.abs(x - L) <= L * ENDTOL) lock[i] = 1; }
  const nor = g.nor || smoothNor(g);
  const [idx] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(g.idx), Float32Array.from(g.pos), 3, Float32Array.from(nor), 3, [0.4, 0.4, 0.4], lock, target * 3, 0.05, []);
  const used = new Int32Array(n).fill(-1); const P = [], N = []; const out = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) { const v = idx[i]; if (used[v] < 0) { used[v] = P.length / 3; P.push(g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]); N.push(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]); } out[i] = used[v]; }
  const pg = { pos: Float32Array.from(P), nor: Float32Array.from(N), idx: out };
  const fp = portVerts(g, L), pp = portVerts(pg, L); const sec = secSize || Math.min(...G.bbox(g.pos).size.slice(1));
  const dev = Math.max(portDev(fp[0], pp[0]), portDev(fp[1], pp[1])) / sec;
  return { g: pg, dev, ok: dev <= 1e-4 };
}
const sidecarRatio = (f) => { try { const j = JSON.parse(fs.readFileSync(f.replace(/\.glb$/i, '.json'), 'utf8')); const e = j.end_section || j.endSection; return e && e.a > 0 && e.b > 0 ? e.b / e.a : null; } catch { return null; } };
async function processSegment(file, name, ov) {
  const t0 = Date.now(); const warn = [];
  const { mesh: raw, info } = await loadMerged(file);
  const rawTris = G.triCount(raw);
  // orientation (rotation only; segments are never scaled → L/a/b are measured, bendModule divides by them)
  const m0 = G.weld(raw);
  // sidecar <name>.json next to the glb (Tripo/PD): { L, end_section: { a, b, profile_norm }, frame: 'web/module: …' }
  const scFile = file.replace(/\.glb$/i, '.json'); let side = null;
  if (scFile !== file && fs.existsSync(scFile)) { try { side = JSON.parse(fs.readFileSync(scFile, 'utf8')); } catch (e) { warn.push(`sidecar ${path.basename(scFile)} unreadable: ${e.message}`); } }
  // crown-b sidecars (straight_oct_B) keep a/b/profile_norm at the root, not under end_section. Axes stay as authored.
  const es = side?.end_section?.a ? side.end_section : (side && side.a > 0 && side.b > 0 && (/^web\/module/.test(side.frame || '') || /^crown\b/.test(side.frame || '')) ? { a: side.a, b: side.b, profile_norm: side.profile_norm } : null);
  let R; let orient;
  if (ov.rot) { R = G.parseRot(ov.rot); orient = `--rot ${ov.rot}`; }
  else if (side && es && (/^web\/module/.test(side.frame || '') || /^crown\b/.test(side.frame || ''))) { R = G.I3.slice(); orient = `axes kept (sidecar frame: ${side.frame.split(':')[0]})`; }
  else {
    // tile axis = the axis whose two extreme planes carry matching, full end sections (B units can be shorter
    // than their section, so 'longest axis' is wrong); fallback: longest axis.
    const bb = G.bbox(m0.pos); const sz = bb.size;
    const endScore = (k) => {
      const [u, v] = [0, 1, 2].filter((q) => q !== k); const tol = sz[k] * 2e-3;
      const ext = (X) => { let n = 0, umn = Infinity, umx = -Infinity, vmn = Infinity, vmx = -Infinity; for (let i = 0; i < m0.pos.length; i += 3) if (Math.abs(m0.pos[i + k] - X) <= tol) { n++; umn = Math.min(umn, m0.pos[i + u]); umx = Math.max(umx, m0.pos[i + u]); vmn = Math.min(vmn, m0.pos[i + v]); vmx = Math.max(vmx, m0.pos[i + v]); } return { n, du: umx - umn, dv: vmx - vmn, umn, vmn }; };
      const A = ext(bb.min[k]), B = ext(bb.max[k]); if (A.n < 3 || B.n < 3) return 0;
      const cover = Math.min(A.du / sz[u], A.dv / sz[v], B.du / sz[u], B.dv / sz[v]);
      const match = 1 - Math.min(1, (Math.abs(A.du - B.du) / sz[u] + Math.abs(A.dv - B.dv) / sz[v] + Math.abs(A.umn - B.umn) / sz[u] + Math.abs(A.vmn - B.vmn) / sz[v]));
      return cover * match;
    };
    const sc = [0, 1, 2].map(endScore); let ax = sc.indexOf(Math.max(...sc));
    let how = `end-planes (scores ${sc.map((v) => v.toFixed(2)).join('/')})`;
    if (sc[ax] < 0.5) { ax = [0, 1, 2].sort((p, q) => sz[q] - sz[p])[0]; how = `longest axis (no matching flat end sections: ${sc.map((v) => v.toFixed(2)).join('/')})`; warn.push('no flat, matching end sections on any axis — tiles may show seams; check sheet, use --rot'); }
    const [u, v] = [0, 1, 2].filter((q) => q !== ax);
    // section axes from the END section (Tripo bodies bulge past the ports mid-length, so the bbox is misleading)
    const tol = sz[ax] * 2e-3; let eu = [Infinity, -Infinity], ev = [Infinity, -Infinity];
    for (let i = 0; i < m0.pos.length; i += 3) if (Math.abs(m0.pos[i + ax] - bb.min[ax]) <= tol) { eu = [Math.min(eu[0], m0.pos[i + u]), Math.max(eu[1], m0.pos[i + u])]; ev = [Math.min(ev[0], m0.pos[i + v]), Math.max(ev[1], m0.pos[i + v])]; }
    const su = eu[1] > eu[0] ? eu[1] - eu[0] : sz[u], sv = ev[1] > ev[0] ? ev[1] - ev[0] : sz[v];
    const ref = ov.refRatio; let yAx = ov.thinY ? (su <= sv ? u : v) : su >= sv ? u : v;
    if (ref) { const r1 = sv / su, r2 = su / sv; yAx = Math.abs(Math.log(r1 / ref)) <= Math.abs(Math.log(r2 / ref)) ? u : v; }
    const zAx = yAx === u ? v : u;
    R = G.permRot(ax, yAx, zAx);
    orient = (R.every((x, i) => x === G.I3[i]) ? 'axes kept' : `tile axis ${'xyz'[ax]}→x, ${'xyz'[yAx]}→y(a), ${'xyz'[zAx]}→z(b)`) + ` by ${how}${ref ? ` (ref b/a ${ref.toFixed(3)})` : ''}`;
  }
  if (ov.flipx) { R = G.mat3Mul(G.rotAxis('y', 180), R); orient += ' +flipx'; }
  const place = (g) => { // rotate (pos + normals), then translate to rest pose: x∈[0,L], y/z centred. No scaling.
    const r = G.applyMat3(g, R); let nor = null;
    if (g.nor) nor = G.applyMat3({ pos: g.nor, idx: new Uint32Array(0) }, R).pos;
    // pivot = centre of the x=0 END section (not the bbox: bulges may be asymmetric)
    const b = G.bbox(r.pos); const tl = b.size[0] * ENDTOL * 2; let ey = [Infinity, -Infinity], ez = [Infinity, -Infinity];
    for (let i = 0; i < r.pos.length; i += 3) if (r.pos[i] - b.min[0] <= tl) { ey = [Math.min(ey[0], r.pos[i + 1]), Math.max(ey[1], r.pos[i + 1])]; ez = [Math.min(ez[0], r.pos[i + 2]), Math.max(ez[1], r.pos[i + 2])]; }
    const c = [b.min[0], ey[1] > ey[0] ? (ey[0] + ey[1]) / 2 : (b.min[1] + b.max[1]) / 2, ez[1] > ez[0] ? (ez[0] + ez[1]) / 2 : (b.min[2] + b.max[2]) / 2];
    const pos = new Float32Array(r.pos.length); for (let i = 0; i < pos.length; i += 3) { pos[i] = r.pos[i] - c[0]; pos[i + 1] = r.pos[i + 1] - c[1]; pos[i + 2] = r.pos[i + 2] - c[2]; }
    return { pos, idx: r.idx, nor };
  };
  // compliance: single mesh with normals, ≤ budget tris, every edge ≤ L/8 along x → keep exactly as supplied
  const asIs = place(raw); const bA = G.bbox(asIs.pos); const L0 = bA.size[0];
  const segA = G.segStats(asIs, L0);
  const reasons = [];
  if (info.prims !== 1) reasons.push(`${info.prims} primitives`);
  if (!raw.nor) reasons.push('no normals');
  if (rawTris > ov.maxTris) reasons.push(`${rawTris} tris > ${ov.maxTris}`);
  if (segA.maxDxRel > 1 / ov.loops + 1e-6) reasons.push(`max edge dx = ${(segA.maxDxRel * L0).toFixed(3)} > L/${ov.loops}`);
  let out; let processed = null;
  if (!reasons.length) out = asIs;
  else {
    const pl = place(m0); const base = G.weld({ pos: pl.pos, idx: pl.idx }); const L = G.bbox(base.pos).size[0];
    // decimate with both end loops locked (ports stay identical), then x-slice; shrink the target until slice+decimate fits the budget
    let t = Math.round(ov.maxTris * 0.85), m = base, subdiv = null, method = 'none';
    for (let it = 0; it < 6; it++) {
      m = base; method = 'none';
      if (G.triCount(base) > t) { const pv = await perfVariant({ pos: base.pos, idx: base.idx, nor: null }, L, t); m = { pos: pv.g.pos, idx: pv.g.idx }; method = `locked-ends → ${G.triCount(m)}`; }
      subdiv = null; const s0 = G.segStats(m, L);
      if (s0.maxDxRel > 1 / ov.loops + 1e-6) { const bt = G.triCount(m); m = G.sliceAlongX(m, L, ov.loops); subdiv = { before: bt, after: G.triCount(m) }; }
      if (G.triCount(m) <= ov.maxTris || t <= 200 || (subdiv && subdiv.before > t * 1.05)) break; // fits, or the locked ports set the floor
      t = Math.max(200, Math.floor((t * 0.95 * ov.maxTris) / G.triCount(m)));
    }
    out = G.creasedNormals(m, ov.crease); processed = { why: reasons, simplify: method, subdiv };
    if (G.triCount(out) > ov.maxTris) { const pv = portVerts(base, L); warn.push(`${G.triCount(out)} tris > budget ${ov.maxTris}: the end loops have ${pv[0].length}/${pv[1].length} verts and stay locked (so tiles keep matching ports), which caps how far it can decimate before x-slicing to ${ov.loops} loops — supply a unit with lighter end sections (≈≤100 verts per port) or with ≥${ov.loops + 1} x-loops already`); }
  }
  // L = bbox x-extent; a/b = END SECTION half-extents (sidecar end_section, else measured at x=0). The body may
  // exceed [-a,a]×[-b,b] mid-length (bendModule does not clamp y/z) — not flagged.
  const b = G.bbox(out.pos); const L = b.size[0];
  const [p0, p1] = portVerts(out, L);
  const half = (P, k) => (P.length ? Math.max(...P.map((q) => Math.abs(q[k]))) : NaN);
  const meas = { a0: half(p0, 0), b0: half(p0, 1), a1: half(p1, 0), b1: half(p1, 1) };
  let a, bb, abSrc;
  if (es?.a && es?.b) {
    a = +es.a; bb = +es.b; abSrc = `sidecar ${path.basename(scFile)}${side?.end_section?.a ? '' : ' (root a/b)'}`;
    const da = Math.abs(meas.a0 - a) / a, db = Math.abs(meas.b0 - bb) / bb;
    if (!(da <= 0.02 && db <= 0.02)) warn.push(`sidecar end_section a/b ${a}/${bb} ≠ measured x=0 outline ${meas.a0?.toFixed(4)}/${meas.b0?.toFixed(4)} (${(Math.max(da, db) * 100).toFixed(1)} %)`);
  } else { a = meas.a0; bb = meas.b0; abSrc = 'measured at x=0'; }
  if (!(a > 0 && bb > 0)) { a = b.size[1] / 2; bb = b.size[2] / 2; abSrc = 'bbox (no x=0 outline!)'; warn.push('no outline on the x=0 plane → a/b from bbox'); }
  if (side?.L && Math.abs(side.L - L) / side.L > 0.01) warn.push(`sidecar L ${side.L} ≠ bbox x-extent ${L.toFixed(4)}`);
  const bulge = { y: +(Math.max(Math.abs(b.min[1]), Math.abs(b.max[1])) / a).toFixed(3), z: +(Math.max(Math.abs(b.min[2]), Math.abs(b.max[2])) / bb).toFixed(3) };
  const em = endMatch(out, L, a, bb);
  const isCap = name.startsWith('cap_'); // closed nose at x=L is intentional; only the x=0 port is a seam
  if (!isCap) {
    if (em == null) warn.push('no vertices on one of the end planes (x=0 / x=L) — tiles will not close at the seams');
    else if (em > 0.05) warn.push(`end sections differ by ${(em * 100).toFixed(0)}% of the section — steps at tile seams`);
  }
  const seg = G.segStats(out, L);
  let profileDev = null;
  if (Array.isArray(es?.profile_norm) && es.profile_norm.length >= 3 && p0.length) {
    const prof = es.profile_norm;
    const nz = (P) => P.map(([y, z]) => [y / a, z / bb]);
    const d0 = LO.hausdorff(nz(p0), prof);
    const d1 = !isCap && p1.length ? LO.hausdorff(nz(p1), prof) : null; // cap nose is closed; only x=0 must match
    profileDev = d1 == null ? [+d0.toExponential(2), null] : [+d0.toExponential(2), +d1.toExponential(2)];
    if (Math.max(d0, d1 ?? 0) > 1e-3) warn.push(`port vs sidecar profile_norm (${prof.length} pts) hausdorff x0 ${d0.toExponential(2)}${d1 == null ? '' : ` / xL ${d1.toExponential(2)}`} × section`);
  }
  return { name, out, L, a, b: bb, warn, report: { segment: name, input: file, input_info: info, raw_tris: rawTris, orient, compliant: !reasons.length, processed, L: +L.toFixed(4), a: +a.toFixed(4), b: +bb.toFixed(4), ab_source: abSrc, port_measured: { x0: [+meas.a0.toFixed(4), +meas.b0.toFixed(4)], xL: [+meas.a1.toFixed(4), +meas.b1.toFixed(4)] }, body_over_port: bulge, sidecar: side ? path.basename(scFile) : null, L_over_a: +(L / a).toFixed(4), b_over_a_src: +(bb / a).toFixed(3), tris: G.triCount(out), verts: out.pos.length / 3, x_loops: seg.slices, maxDxRel: +seg.maxDxRel.toFixed(3), end_match: em == null ? null : +em.toFixed(4), profile_pts: es?.profile_norm?.length || null, profile_port_dev: profileDev, ms: Date.now() - t0, warnings: warn } };
}

async function writeStandalone(file, name, extras, g) {
  const d = new Document(); const buf = d.createBuffer();
  const prim = d.createPrimitive()
    .setAttribute('POSITION', d.createAccessor().setType('VEC3').setArray(Float32Array.from(g.pos)).setBuffer(buf))
    .setAttribute('NORMAL', d.createAccessor().setType('VEC3').setArray(Float32Array.from(g.nor)).setBuffer(buf))
    .setIndices(d.createAccessor().setType('SCALAR').setArray(Uint32Array.from(g.idx)).setBuffer(buf));
  const node = d.createNode(name).setMesh(d.createMesh(name).addPrimitive(prim)).setExtras(extras);
  d.createScene().addChild(node);
  fs.mkdirSync(path.dirname(file), { recursive: true }); await io.write(file, d);
}

// ---------------- cache-bust / build / deploy / checks ----------------
function bumpKitUrl() {
  const h = sha(MODULES); const pristine = fs.existsSync(BACKUP) && h === sha(BACKUP);
  const url = pristine ? '/kitbash/modules.glb' : `/kitbash/modules.glb?v=${h.slice(0, 10)}`;
  const src = fs.readFileSync(KITBASH_JS, 'utf8');
  const re = /export const KIT_MODULES_URL = '[^']*';/;
  if (!re.test(src)) throw new Error('KIT_MODULES_URL line not found in vendor kitbash.js');
  const next = src.replace(re, `export const KIT_MODULES_URL = '${url}';`);
  const changed = next !== src; if (changed) fs.writeFileSync(KITBASH_JS, next);
  return { url, changed, sha: h };
}
function rebuildBundle() {
  const outp = execFileSync('bash', [path.join(APP, 'scripts/build-pig-demo.sh'), path.join(APP, 'vendor/nebula-demo')], { cwd: APP, env: { ...process.env, BUNDLE_ONLY: '1' }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return outp.trim().split('\n').pop();
}
const pid3081 = () => { try { return (execFileSync('bash', ['-c', "ss -ltnp 2>/dev/null | grep ':3081 ' | grep -o 'pid=[0-9]*' | cut -d= -f2 | head -1"], { encoding: 'utf8' }).trim()) || null; } catch { return null; } };
async function http(url, method = 'GET') { try { const r = await fetch(url, { method, signal: AbortSignal.timeout(20000) }); return { status: r.status, len: +(r.headers.get('content-length') || -1), cc: r.headers.get('cache-control') }; } catch (e) { return { status: 0, err: String(e.cause?.code || e.cause || e) }; } }
async function deploy() {
  const before = pid3081(); const logf = '/tmp/kit_swap_deploy.log'; fs.writeFileSync(logf, '');
  const fd = fs.openSync(logf, 'a');
  spawn('bash', [DEPLOY], { detached: true, stdio: ['ignore', fd, fd] }).unref(); // script may not return (its server child) → poll
  const until = Date.now() + 25 * 60e3;
  while (Date.now() < until) {
    await new Promise((r) => setTimeout(r, 3000));
    const txt = fs.readFileSync(logf, 'utf8');
    if (/not on studio-claim|ERR|error/i.test(txt) && !/branch :3081/.test(txt)) throw new Error('deploy failed: ' + txt.slice(-800));
    const pid = pid3081();
    if (pid && pid !== before && (await http(PREVIEW + '/studio')).status === 200) return { pid, before, log: txt.trim().split('\n').pop() };
  }
  throw new Error('deploy timed out (see /tmp/kit_swap_deploy.log, /tmp/build_3081.log)');
}
function pickSeeds(mods) {
  if (opt.seeds) return opt.seeds;
  let golden = {}; try { golden = JSON.parse(fs.readFileSync(GOLDEN, 'utf8')).seeds; } catch { /* none */ }
  const lang = { band: '带式', deck: '甲板式', blade: '刃式' }; const want = [...new Set(mods.map((n) => n.split('_')[1]))];
  const seeds = [];
  for (const fam of want) { const L = lang[fam]; const hit = Object.entries(golden).find(([s, v]) => (!L || v.descriptors?.language === L) && !seeds.includes(+s)); if (hit) seeds.push(+hit[0]); }
  if (!seeds.length) seeds.push(3029827731);
  return seeds.slice(0, 3);
}

// ---------------- main ----------------
const lock = '/tmp/kit_swap.lock';
if (!opt.inspect && !opt.dry) { try { fs.writeFileSync(lock, String(process.pid), { flag: 'wx' }); } catch { die(`another kit_swap run holds ${lock} (pid ${fs.readFileSync(lock, 'utf8')}); delete it if stale`); } }
const unlock = () => { try { if (fs.readFileSync(lock, 'utf8') === String(process.pid)) fs.unlinkSync(lock); } catch { /* */ } };
process.on('exit', unlock);

const doc = await io.read(MODULES);
const nodes = kitNodes(doc);
const bdoc = await io.read(BACKUP); const bnodes = kitNodes(bdoc);

if (opt.inspect) {
  for (const [n, node] of nodes) { const g = nodeGeometry(node); const b = boxOf(g.pos); const bk = bnodes.get(n) ? nodeGeometry(bnodes.get(n)) : null; const same = bk && bk.pos.length === g.pos.length && bk.pos.every((v, i) => v === g.pos[i]); console.log(n.padEnd(13), `${G.triCount(g)} tris`.padEnd(11), fmtB(b), 'extras', JSON.stringify(node.getExtras()), 'segdx/L', G.segStats(g, node.getExtras().L).maxDxRel.toFixed(3), same ? '(= backup)' : '(SWAPPED)'); }
  console.log('KIT_MODULES_URL:', /KIT_MODULES_URL = '([^']*)'/.exec(fs.readFileSync(KITBASH_JS, 'utf8'))[1], ' modules.glb sha', sha(MODULES).slice(0, 10), ' backup sha', sha(BACKUP).slice(0, 10));
  process.exit(0);
}

const resolveName = (s) => { const st = path.basename(s).replace(/\.glb$/i, '').replace(/\.normalized$/, ''); return st.startsWith('mod_') ? st : 'mod_' + st; };
let jobs = []; // {file, name} — bbox-fit replacement of an existing node (legacy art without sidecar)
const contractJobs = []; // Tripo files with an end_section sidecar → processAppend (never fitted to the old node's bbox)
const hasTripoSidecar = (f) => { const sc = f.replace(/\.glb$/i, '.json'); if (sc === f || !fs.existsSync(sc)) return false; try { const j = JSON.parse(fs.readFileSync(sc, 'utf8')); return !!(j.end_section || j.endSection); } catch { return false; } };
if (opt.batch) {
  if (!fs.existsSync(opt.inDir)) die(`no input dir ${opt.inDir}`);
  for (const f of fs.readdirSync(opt.inDir).filter((f) => /\.glb$/i.test(f)).sort()) {
    const name = resolveName(f); const file = path.join(opt.inDir, f);
    if (hasTripoSidecar(file)) contractJobs.push({ file, name }); // Tripo file with end_section sidecar → contract install (end-section normalised, L from bbox; appended when the node is new)
    else if (nodes.has(name)) jobs.push({ file, name }); else console.warn(`skip ${f}: no module "${name}" (have ${[...nodes.keys()].join(', ')}) and no sidecar ${f.replace(/\.glb$/i, '.json')}`);
  }
  const sd = path.join(opt.inDir, 'segments'); // segment units live in segments/, modules in the root
  if (fs.existsSync(sd)) for (const f of fs.readdirSync(sd).filter((f) => /\.glb$/i.test(f)).sort()) { const n = f.replace(/\.glb$/i, ''); if (SEG_NAME.test(n)) opt.segments.push({ name: n, file: path.join(sd, f) }); else console.warn(`skip segments/${f}: name must be straight_<band|deck|blade|oct>[_B] or cap_deck`); }
} else for (const s of opt.inputs) {
  const file = fs.existsSync(s) ? s : path.join(opt.inDir, resolveName(s) + '.glb');
  const name = resolveName(s); if (!fs.existsSync(file)) die(`input not found: ${file}`);
  if (hasTripoSidecar(file)) { contractJobs.push({ file: path.resolve(file), name }); continue; }
  if (!nodes.has(name)) die(`unknown module "${name}" (have ${[...nodes.keys()].join(', ')}); a new node needs a sidecar <file>.json with end_section, or --append`);
  jobs.push({ file: path.resolve(file), name });
}
for (const r of opt.revert) if (r !== 'all' && !bnodes.has(resolveName(r)) && !nodes.has(resolveName(r))) die(`--revert: unknown module ${r}`);
const appendJobs = opt.append.map((s) => { const [f, n] = s.split('='); const file = path.resolve(f); if (!fs.existsSync(file)) die(`--append: ${file} not found`); const name = n ? resolveName0(n) : resolveName(file); if (!/^mod_[a-z]+_[A-Za-z0-9]+$/.test(name)) die(`--append: bad module name ${name}`); return { file, name }; }).concat(contractJobs);
if (opt.segPlaceholders) for (const [name, files] of Object.entries(PLACEHOLDERS)) { const f = files.map((x) => path.join(GREYBOX, x)).find((x) => fs.existsSync(x)); if (f) opt.segments.push({ name, file: f }); else console.warn(`placeholder ${name}: none of ${files.join(', ')} in ${GREYBOX}`); }
if (opt.segLo) for (const [name, files] of Object.entries(PLACEHOLDERS)) { if (name.includes('blade')) continue; const f = files.map((x) => path.join(GREYBOX, x)).find((x) => fs.existsSync(x)); if (f) opt.segments.push({ name: name + '_lo', file: f }); }
for (const sj of opt.segments) { if (!SEG_NAME.test(sj.name)) die(`bad segment name ${sj.name} (straight_<band|deck|blade|oct>[_B] or cap_deck)`); if (!fs.existsSync(sj.file)) die(`segment input not found: ${sj.file}`); sj.file = path.resolve(sj.file); }
for (const n of opt.segRemove) if (!SEG_NAME.test(n)) die(`bad segment name ${n}`);
if (opt.makeLo) { if (opt.makeLo.includes('all')) opt.makeLo = ['straight_deck', 'straight_deck_B', 'straight_band', 'straight_band_B']; for (const n of opt.makeLo) if (!/^straight_(band|deck|blade)(_B)?$/.test(n)) die(`--make-lo: bad unit ${n} (straight_<band|deck|blade>[_B] or all)`); }
if (opt.modFromUnits) { if (opt.modFromUnits.includes('all')) opt.modFromUnits = ['mod_band_A', 'mod_band_B', 'mod_deck_A', 'mod_deck_B']; opt.modFromUnits = opt.modFromUnits.map(resolveName0); for (const n of opt.modFromUnits) if (!/^mod_(band|deck)_(A|B)$/.test(n)) die(`--mod-from-units: ${n} (mod_<band|deck>_<A|B> or all)`); }
const modulesChanged = jobs.length > 0 || opt.revert.length > 0 || !!opt.modFromUnits?.length || appendJobs.length > 0; const segChanged = opt.segments.length > 0 || opt.segRemove.length > 0 || !!opt.makeLo?.length;
if (!modulesChanged && !segChanged) die('nothing to do (give --append <file.glb[=mod_name]>, --make-lo <unit|all>, --mod-from-units <mod|all>, <mod_name|file.glb>..., --batch, --revert <mod|all>, --segment <name> <file>, --segment-placeholders, or --inspect)');
if (opt.rot && jobs.length + opt.segments.length > 1) die('--rot/--flipx apply to a single input; for batch use overrides.json');

let overrides = {}; const ovf = path.join(opt.inDir, 'overrides.json');
if (fs.existsSync(ovf)) overrides = JSON.parse(fs.readFileSync(ovf, 'utf8'));
const compareDir = path.join(opt.inDir, 'compare'); const outDir = path.join(opt.inDir, 'out');
const report = { started: new Date().toISOString(), dry: opt.dry, modules: [], reverted: [], segments: [], segments_removed: [], checks: {} };
const R = await import('./render.mjs');
const swapped = [];
try {
  for (const j of jobs) {
    const ov = { axis: opt.axis, autoSign: opt.autoSign, maxTris: opt.maxTris, slices: opt.slices, crease: opt.crease, rot: opt.rot, flipx: opt.flipx, ...(overrides[j.name] || {}) };
    log(`▶ ${j.name} ← ${j.file}`);
    const res = await processOne(j.file, j.name, nodes.get(j.name), nodeGeometry(bnodes.get(j.name)), ov);
    const r = res.report;
    log(`  in: ${r.raw_tris} tris, ${r.input_info.meshes} mesh(es), ${r.input_info.materials} mat, ${r.input_info.textures} tex ${r.input_info.ext.length ? '[' + r.input_info.ext.join(',') + ']' : ''}; bbox ${fmtB(r.raw_bbox)}`);
    log(`  orient: ${r.orient}; scale ${r.scale.join(' / ')}; simplify ${r.simplify}${r.subdiv ? `; x-subdiv ${r.subdiv.before}→${r.subdiv.after} tris (max dx/L was ${r.subdiv.maxDxRelBefore})` : ''}`);
    log(`  out: ${r.tris} tris / ${r.verts} verts; bbox ${fmtB(r.bbox)} (target ${fmtB(r.target_bbox)}); max dx/L ${r.seg.maxDxRel}, ${r.seg.slices} x-slices (backup: ${r.backup_tris} tris, dx/L ${r.backup_seg.maxDxRel.toFixed(3)})`);
    for (const w of res.warn) log(`  ⚠ ${w}`);
    const bg = nodeGeometry(bnodes.get(j.name));
    const sheets = await R.moduleSheets({ name: j.name, mod: nodes.get(j.name).getExtras(), before: bg, after: res.out, outDir: compareDir, warnings: res.warn,
      beforeInfo: { tris: G.triCount(bg), bbox: G.bbox(bg.pos), seg: G.segStats(bg, nodes.get(j.name).getExtras().L) }, afterInfo: { tris: r.tris, bbox: G.bbox(res.out.pos), seg: r.seg } });
    await writeStandalone(path.join(outDir, `${j.name}.normalized.glb`), j.name, nodes.get(j.name).getExtras(), res.out);
    r.sheets = sheets; log(`  sheets: ${sheets.join('  ')}`);
    if (!opt.dry) setGeometry(doc, nodes.get(j.name), res.out);
    report.modules.push(r); swapped.push(j.name);
  }
  if (opt.modFromUnits?.length) { // ---- kit modules rebuilt from the Tripo GLYPHSEG units (no new art) ----
    const segManU = readSegManifest(); report.mod_from_units = []; const built = {};
    for (const name of opt.modFromUnits) {
      const [, kit, AB] = /^mod_(band|deck)_(A|B)$/.exec(name);
      const units = {}; for (const [k, n] of [['A', `straight_${kit}`], ['B', `straight_${kit}_B`]]) { const u = segManU.units[n]; const g = await readUnitGeo(n); if (!u || !g) die(`--mod-from-units: unit ${n} not installed`); units[k] = { g, u, name: n }; }
      const tnode = bnodes.get(name); const tg = nodeGeometry(tnode); const tb = G.bbox(tg.pos); const ex = tnode.getExtras();
      const T = tb.size; const rt = T[0] / Math.sqrt(T[1] * T[2]); const at = T[1] / T[2];
      log(`▶ ${name} ← Tripo ${units.A.name} (L ${units.A.u.L}) + ${units.B.name} (L ${units.B.u.L}); target bbox ${fmtB(boxOf(tg.pos))}, L/section ${rt.toFixed(3)}, y/z ${at.toFixed(3)}`);
      const cands = [];
      for (const roll of [0, 90]) for (const seq of MC.chainCandidates(AB, 7)) { const c = MC.buildChain(units, seq, roll); const C = G.bbox(c.mesh.pos).size; cands.push({ c, seq, roll, C, eL: Math.abs(Math.log(C[0] / Math.sqrt(C[1] * C[2]) / rt)), eA: Math.abs(Math.log(C[1] / C[2] / at)) }); }
      const fitMode0 = opt.modFit || 'bbox';
      const pv6 = (g, L) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) if (Math.abs(g.pos[i]) <= L * 1e-6 || Math.abs(g.pos[i] - L) <= L * 1e-6) o.push([g.pos[i + 1], g.pos[i + 2]]); return o; };
      const opP = pv6(tg, ex.L); const opY = Math.max(...opP.map((q) => Math.abs(q[0]))), opZ = Math.max(...opP.map((q) => Math.abs(q[1])));
      if (fitMode0 === 'port') for (const q of cands) { // port fit: y/z scales are fixed by the ports, x by the chain length → score the real per-axis distortion
        const cp = pv6(q.c.mesh, q.c.L); const k = [ex.L / q.C[0], opY / Math.max(...cp.map((v) => Math.abs(v[0]))), opZ / Math.max(...cp.map((v) => Math.abs(v[1])))];
        q.k = k; q.aniso = Math.max(...k) / Math.min(...k); q.dx = Math.abs(Math.log(k[0] / Math.sqrt(k[1] * k[2])));
      }
      const bestOf = (roll) => { const cs = cands.filter((c) => c.roll === roll); if (fitMode0 !== 'port') return cs.sort((p, q) => p.eL - q.eL)[0]; const mn = Math.min(...cs.map((c) => c.aniso)); return cs.filter((c) => c.aniso <= mn * 1.02).sort((p, q) => p.dx - q.dx)[0]; }; // port: least distortion (2 % tie band), then x closest to the section scale
      const rollPick = fitMode0 === 'port' ? [0, 90].sort((p, q) => bestOf(p).aniso - bestOf(q).aniso)[0] : [0, 90].sort((p, q) => cands.find((c) => c.roll === p).eA - cands.find((c) => c.roll === q).eA)[0];
      const forced = opt.modChain?.[name];
      const pick = forced ? cands.find((c) => c.roll === rollPick && c.seq === forced) || die(`--mod-chain ${name}=${forced}: not an alternating chain starting with ${AB}`) : bestOf(rollPick);
      const c = pick.c; const warn = [];
      if (fitMode0 === 'port') log(`  port-fit candidates (max/min axis scale, x vs section): ${[0, 90].map((r) => `roll ${r}: ` + cands.filter((q) => q.roll === r).map((q) => `${q.seq} ×${q.aniso.toFixed(2)}${q.dx < 0.05 ? '' : ` (x ${(q.k[0] / Math.sqrt(q.k[1] * q.k[2])).toFixed(2)})`}`).join(' ')).join(' | ')}`);
      log(`  roll about x ${rollPick}° (section y/z: unit ${(pick.C[1] / pick.C[2]).toFixed(3)} vs module ${at.toFixed(3)}); chains ${cands.filter((q) => q.roll === rollPick).map((q) => `${q.seq}:${(q.C[0] / Math.sqrt(q.C[1] * q.C[2])).toFixed(2)}`).join(' ')} → ${pick.seq}${forced ? ' (forced)' : ''} (L ${c.L.toFixed(3)}, L/section ${(pick.C[0] / Math.sqrt(pick.C[1] * pick.C[2])).toFixed(3)} vs ${rt.toFixed(3)}); ${c.joints.length} welded joint(s), port snap ≤ ${c.snapMax.toExponential(2)} × section`);
      let m; const fitMode = opt.modFit || 'bbox';
      if (fitMode === 'port') { // x exact to [0,L]; y/z so the chain's end section lands on the original module's port extents (A|B seams as before), body free
        const cb = G.bbox(c.mesh.pos); const pv6 = (g, L) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) if (Math.abs(g.pos[i]) <= L * 1e-6 || Math.abs(g.pos[i] - L) <= L * 1e-6) o.push([g.pos[i + 1], g.pos[i + 2]]); return o; }; const cp = pv6(c.mesh, c.L); const op = pv6(tg, ex.L);
        const k = [ex.L / cb.size[0], Math.max(...op.map((q) => Math.abs(q[0]))) / Math.max(...cp.map((q) => Math.abs(q[0]))), Math.max(...op.map((q) => Math.abs(q[1]))) / Math.max(...cp.map((q) => Math.abs(q[1])))];
        const P = Float32Array.from(c.mesh.pos, (v, i) => (i % 3 === 0 ? Math.min(ex.L, Math.max(0, (v - cb.min[0]) * k[0])) : v * k[i % 3])); m = { pos: P, idx: c.mesh.idx };
      } else m = G.fitBox(c.mesh, { min: tb.min, max: tb.max }).mesh;
      const nbS = G.bbox(m.pos).size; const bboxRatio = [0, 1, 2].map((q) => nbS[q] / T[q]);
      if (fitMode === 'port') log(`  fit=port: bbox / original bbox = ${bboxRatio.map((v) => v.toFixed(3)).join(' / ')}`);
      const st = MC.stretch(pick.C, nbS);
      const strTxt = `per-axis scale x ${st.s[0].toFixed(3)} / y ${st.s[1].toFixed(3)} / z ${st.s[2].toFixed(3)} (rel. to mean ${st.rel.map((v) => v.toFixed(2)).join(' / ')}; x:y ${st.xy.toFixed(2)}, x:z ${st.xz.toFixed(2)}, y:z ${st.yz.toFixed(2)}; max/min ×${st.aniso.toFixed(2)})`;
      log(`  stretch vs the units' native proportions: ${strTxt}`);
      if (st.aniso > 1.25) { const ax = 'xyz'; const hi = ax[st.s.indexOf(Math.max(...st.s))], lo = ax[st.s.indexOf(Math.min(...st.s))]; warn.push(`STRETCH FLAG: ${hi} stretched ×${st.aniso.toFixed(2)} relative to ${lo} (> 1.25) — ${strTxt}`); }
      const tris0 = G.triCount(m); let simp, subdiv = null, portDecDev = null;
      if (opt.modLockPorts ?? fitMode === 'port') { // decimate with both port loops (x=0 / x=L planes) and open borders locked, then x-slice; lower the target until the sliced result fits
        const base = m; let t = Math.round(opt.maxTris * 0.75);
        for (let it = 0; it < 8; it++) {
          const r = await lockedDecimate(base, ex.L, t); let mm = r.g; subdiv = null;
          if (G.segStats(mm, ex.L).maxDxRel > 1 / opt.slices + 1e-6) { const bt = G.triCount(mm); mm = G.sliceAlongX(mm, ex.L, opt.slices); subdiv = { before: bt, after: G.triCount(mm) }; }
          m = mm; simp = { method: `locked ports → ${G.triCount(r.g)}` }; portDecDev = r.dev;
          if (G.triCount(mm) <= opt.maxTris || t <= 600) break;
          t = Math.max(600, Math.floor((t * 0.97 * opt.maxTris) / G.triCount(mm)));
        }
      } else {
        simp = await G.simplify(m, Math.round(opt.maxTris * 0.85)); m = simp.mesh;
        const seg0 = G.segStats(m, ex.L); if (seg0.maxDxRel > 1 / opt.slices + 1e-6) { const bt = G.triCount(m); m = G.sliceAlongX(m, ex.L, opt.slices); subdiv = { before: bt, after: G.triCount(m) }; }
      }
      if (portDecDev != null) { log(`  port loops after decimation: deviation ${portDecDev.toExponential(2)} × section`); if (portDecDev > 1e-4) warn.push(`ports moved by ${portDecDev.toExponential(2)} × section during decimation`); }
      if (G.triCount(m) > opt.maxTris) warn.push(`${G.triCount(m)} tris > modules budget ${opt.maxTris}`);
      const out = G.creasedNormals(m, opt.crease); const seg = G.segStats(out, ex.L); const ob = boxOf(out.pos);
      { let zn = 0; for (let i = 0; i < out.nor.length; i += 3) if (!(out.nor[i] ** 2 + out.nor[i + 1] ** 2 + out.nor[i + 2] ** 2 > 1e-8)) zn++; if (zn) warn.push(`${zn} zero-length normals (the page's isDegenerate() would drop every bent copy)`); }
      const err = [0, 1, 2].reduce((e, k) => Math.max(e, Math.abs(ob.min[k] - tb.min[k]), Math.abs(ob.max[k] - tb.max[k])), 0); if (err > 1e-3 && fitMode === 'bbox') warn.push(`bbox mismatch ${err}`);
      const pv = portVerts(out, ex.L); const pext = pv.map((P) => P.length ? [Math.max(...P.map((q) => Math.abs(q[0]))) / ex.a, Math.max(...P.map((q) => Math.abs(q[1]))) / ex.b] : null);
      const opv = portVerts(tg, ex.L); const opext = opv.map((P) => P.length ? [Math.max(...P.map((q) => Math.abs(q[0]))) / ex.a, Math.max(...P.map((q) => Math.abs(q[1]))) / ex.b] : null);
      log(`  ${tris0} tris chain → ${simp.method === 'none' ? 'no decimation' : `${simp.method}`}${subdiv ? `, x-slices ${subdiv.before}→${subdiv.after}` : ''} → ${G.triCount(out)} tris (budget ${opt.maxTris}), max dx/L ${seg.maxDxRel.toFixed(4)} (${seg.slices} distinct x); bbox ${fmtB(ob)}`);
      log(`  port extent / userData a,b: x=0 ${pext[0]?.map((v) => v.toFixed(3)).join(',')} · x=L ${pext[1]?.map((v) => v.toFixed(3)).join(',')} (old Blender module ${opext[0]?.map((v) => v.toFixed(3)).join(',') ?? '-'} · ${opext[1]?.map((v) => v.toFixed(3)).join(',') ?? '-'})`);
      for (const w of warn) log(`  ⚠ ${w}`);
      const sheets = await R.moduleSheets({ name: fitMode === 'port' ? `mod_${kit}_${AB}_portfit` : `mod_${kit}_${AB}_tripo_before_after`, mod: ex, before: tg, after: out, outDir: compareDir, warnings: [`chain ${pick.seq.split('').join('-')} of ${units.A.name}/${units.B.name}${rollPick ? `, rolled ${rollPick}° about x` : ''}, ${fitMode === 'port' ? `x fit to [0,L], end section = original port (bbox ×${bboxRatio.map((v) => v.toFixed(2)).join('/')} of original)` : 'fit to the original bbox'}`, ...warn],
        labels: ['BEFORE (Blender module)', `AFTER (Tripo ${pick.seq.split('').join('-')} chain)`], beforeInfo: { tris: G.triCount(tg), bbox: tb, seg: G.segStats(tg, ex.L) }, afterInfo: { tris: G.triCount(out), bbox: G.bbox(out.pos), seg } });
      log(`  sheets: ${sheets.join('  ')}`);
      await writeStandalone(path.join(outDir, `${name}.normalized.glb`), name, ex, out);
      if (!opt.dry) setGeometry(doc, nodes.get(name), out);
      const rep = { module: name, source: [units.A.name, units.B.name], chain: pick.seq, roll_x_deg: rollPick, chain_L: +c.L.toFixed(4), joints: c.joints.map((v) => +v.toFixed(4)), port_snap: +c.snapMax.toExponential(2), fit: fitMode, bbox_ratio: bboxRatio.map((v) => +v.toFixed(3)), stretch: { scale: st.s.map((v) => +v.toFixed(4)), rel: st.rel.map((v) => +v.toFixed(3)), aniso: +st.aniso.toFixed(3), flagged: st.aniso > 1.25 }, tris_chain: tris0, simplify: simp.method, subdiv, tris: G.triCount(out), seg: { maxDxRel: +seg.maxDxRel.toFixed(4), slices: seg.slices }, bbox: ob, target_bbox: boxOf(tg.pos), extras: ex, port_extent: pext, old_port_extent: opext, backup_tris: G.triCount(tg), sheets, warnings: warn };
      report.mod_from_units.push(rep); report.modules.push(rep); swapped.push(name); built[name] = { out, ex, tg };
    }
    for (const kit of ['band', 'deck']) { const A = built[`mod_${kit}_A`], B = built[`mod_${kit}_B`]; if (!A || !B) continue; const od = outlineDev(A.out, A.ex, B.out, B.ex, 1e-6), oo = outlineDev(A.tg, A.ex, B.tg, B.ex, 1e-6); for (const r of report.mod_from_units) if (r.module.includes(kit)) { r.seam_AB = od == null ? null : +od.toFixed(4); r.seam_AB_old = oo == null ? null : +oo.toFixed(4); } log(`  mod_${kit}_A ↔ mod_${kit}_B port outline mismatch (units of a/b): new ${od == null ? 'n/a' : od.toFixed(4)} · old Blender ${oo == null ? 'n/a' : oo.toFixed(4)}`); }
  }
  for (const aj of appendJobs) { // ---- append / contract-install kit modules ----
    log(`▶ append ${aj.name} ← ${aj.file}`);
    const res = await processAppend(aj.file, aj.name); const r = res.report; const exists = nodes.has(aj.name);
    log(`  in ${r.raw_tris} tris, ${r.input_info.meshes} mesh / ${r.input_info.prims} prim${r.sidecar ? `; sidecar ${path.basename(r.sidecar.file)} a/b ${r.sidecar.a}/${r.sidecar.b} L ${r.sidecar.L}` : '; no sidecar (a/b from the x=0 end section, L from bbox)'}`);
    log(`  ${res.how}`);
    log(`  out ${r.tris} tris, userData ${JSON.stringify(res.extras)}, ${r.even_loops}/${r.even_loops_req} even x-loops, max dx/L ${r.seg.maxDxRel.toFixed(4)}, end sections x0 ${r.end_sections.x0.join('/')} · xL ${r.end_sections.xL.join('/')}`);
    const pn = aj.name.endsWith('_B') ? aj.name.replace(/_B$/, '_A') : aj.name.replace(/_A$/, '_B'); const pnode = nodes.get(pn);
    if (pnode && pn !== aj.name) { const pg = nodeGeometry(pnode); const od = outlineDev(res.out, res.extras, pg, pnode.getExtras(), 1e-5); const odAbs = outlineDev(res.out, { L: res.extras.L, a: 1, b: 1 }, pg, { L: pnode.getExtras().L, a: 1, b: 1 }, 1e-5); r.port_vs_partner = od; r.port_vs_partner_abs = odAbs; log(`  port outline vs ${pn}${bnodes.has(pn) && !swapped.includes(pn) ? ' (current node)' : ''}: runtime (each normalised by its userData a/b) ${od == null ? 'n/a' : od.toFixed(4)} × section · geometric ${odAbs == null ? 'n/a' : odAbs.toExponential(2)} world units`); if (od != null && od > 0.01) res.warn.push(`port outline differs from ${pn} by ${(od * 100).toFixed(1)} % of the section`); }
    for (const w of res.warn) log(`  ⚠ ${w}`);
    const ref = exists ? nodeGeometry(nodes.get(aj.name)) : pnode ? nodeGeometry(pnode) : res.out; const refEx = exists ? nodes.get(aj.name).getExtras() : pnode ? pnode.getExtras() : res.extras;
    const sheets = await R.moduleSheets({ name: exists ? `${aj.name}_tripo_before_after` : `${aj.name}_new`, mod: res.extras, beforeMod: refEx, before: ref, after: res.out, outDir: compareDir, warnings: [res.how, ...res.warn], labels: [exists ? `BEFORE ${aj.name}` : `REFERENCE ${pn}`, `${exists ? 'REPLACED' : 'APPENDED'} ${aj.name}`],
      beforeInfo: { tris: G.triCount(ref), bbox: G.bbox(ref.pos), seg: G.segStats(ref, refEx.L) }, afterInfo: { tris: r.tris, bbox: G.bbox(res.out.pos), seg: r.seg } });
    r.sheets = sheets; log(`  sheets: ${sheets.join('  ')}`);
    if (!opt.dry) { if (exists) { setGeometry(doc, nodes.get(aj.name), res.out); nodes.get(aj.name).setExtras(res.extras); } else nodes.set(aj.name, addNode(doc, aj.name, res.extras, res.out)); }
    log(`  ${exists ? 'replaced existing node' : 'appended NEW node'} ${aj.name}${opt.dry ? ' (dry run: not written)' : ''}`);
    r.action = exists ? 'replaced' : 'appended'; report.modules.push(r); swapped.push(aj.name);
  }
  for (const rv of opt.revert) {
    const names = rv === 'all' ? [...bnodes.keys()] : [resolveName(rv)];
    if (rv === 'all') for (const n of nodes.keys()) if (!bnodes.has(n)) names.push(n);
    for (const n of names) {
      if (!bnodes.has(n)) { const node = nodes.get(n); if (!opt.dry) removeNode(doc, node); nodes.delete(n); report.reverted.push(n); log(`✕ ${n} removed (appended node, not in the original modules.glb)`); continue; }
      const g = nodeGeometry(bnodes.get(n)); if (!opt.dry) { setGeometry(doc, nodes.get(n), g); nodes.get(n).setExtras({ ...bnodes.get(n).getExtras() }); } report.reverted.push(n); log(`↺ ${n} ← backup (${G.triCount(g)} tris, ${fmtB(boxOf(g.pos))}, userData ${JSON.stringify(bnodes.get(n).getExtras())})`);
    }
  }
  const segMan = readSegManifest(); const segWrites = [];
  for (const sj of opt.segments) {
    const refName = sj.name.replace(/(_B)?(_perf|_lo)?$/, ''); const refEntry = segMan.units[refName];
    const ov = { maxTris: opt.segMaxTris, loops: opt.segLoops, crease: opt.crease, rot: opt.rot, flipx: opt.flipx, refRatio: sidecarRatio(sj.file) || refEntry?.b_over_a_src || null, thinY: /blade/.test(refName), /* section b/a: sidecar end_section first, then the installed unit; no hard-coded ratios (blade without either: y = thin axis, the module contract) */ ...(overrides[sj.name] || {}) };
    log(`▶ segment ${sj.name} ← ${sj.file}`);
    const res = await processSegment(sj.file, sj.name, ov); const r = res.report;
    log(`  in ${r.raw_tris} tris (${r.input_info.meshes} mesh, ${r.input_info.textures} tex${r.input_info.ext.length ? ', ' + r.input_info.ext.join(',') : ''}); ${r.orient}`);
    log(`  ${r.compliant ? 'COMPLIANT → kept as supplied (geometry + normals untouched; translated/rotated to rest pose only)' : `processed (${r.processed.why.join('; ')}): simplify ${r.processed.simplify}${r.processed.subdiv ? `, x-subdiv ${r.processed.subdiv.before}→${r.processed.subdiv.after}` : ''}, creased normals`}`);
    log(`  out ${r.tris} tris, L ${r.L} a ${r.a} b ${r.b} → L/a = ${r.L_over_a} (tile length = ${r.L_over_a} × section a), ${r.x_loops} distinct x, max dx/L ${r.maxDxRel}, end-section match ${r.end_match}`);
    log(`  a/b from ${r.ab_source}; port outline x=0 ${r.port_measured.x0.join('/')} · x=L ${r.port_measured.xL.join('/')}; body reaches ${r.body_over_port.y}×a / ${r.body_over_port.z}×b (bulge allowed, not clamped)`);
    for (const w of res.warn) log(`  ⚠ ${w}`);
    const prev = (await readUnitGeo(sj.name)) || res.out; const prevL = prev === res.out ? res.L : (segMan.units[sj.name]?.L ?? G.bbox(prev.pos).size[0]);
    const mod = { L: res.L, a: res.a, b: res.b };
    const info = (g, L) => ({ tris: G.triCount(g), bbox: G.bbox(g.pos), seg: G.segStats(g, L) });
    const sh1 = await R.moduleSheets({ name: `seg_${sj.name}`, mod, before: prev, after: res.out, outDir: compareDir, warnings: res.warn, beforeInfo: info(prev, prevL), afterInfo: info(res.out, res.L) });
    // runtime pattern: A-B-A-B-A when the partner unit (straight_<p> ↔ straight_<p>_B) exists, else 6 × A
    const isLo = /_lo$/.test(sj.name); const core = sj.name.replace(/_lo$/, ''); const isB = /_B$/.test(core); const partnerName = (isB ? core.replace(/_B$/, '') : core + '_B') + (isLo ? '_lo' : '');
    const pw = segWrites.find((x) => x.name === partnerName); const pm = segMan.units[partnerName];
    const partner = pw ? { g: pw.out, L: pw.L, a: pw.a, b: pw.b } : (pm ? { g: await readUnitGeo(partnerName), L: pm.L, a: pm.a ?? 1, b: pm.b ?? 1 } : null);
    let sp, sn, Lp, Ln, stripNote;
    if (partner?.g) {
      const me = { g: res.out, L: res.L }, old = { g: prev, L: prevL }, pa = { g: partner.g, L: partner.L };
      // the partner's x is kept, its section is rescaled to this unit's a/b (bendModule normalises each unit by its own a/b)
      const pg = { pos: Float32Array.from(partner.g.pos, (v, i) => (i % 3 === 0 ? v : i % 3 === 1 ? v * res.a / partner.a : v * res.b / partner.b)), nor: partner.g.nor, idx: partner.g.idx }; pa.g = pg;
      const seqN = isB ? [pa, me, pa, me, pa] : [me, pa, me, pa, me]; const seqO = isB ? [pa, old, pa, old, pa] : [old, pa, old, pa, old];
      sn = seqStrip(seqN); sp = seqStrip(seqO); Ln = seqN.reduce((q, x) => q + x.L, 0); Lp = seqO.reduce((q, x) => q + x.L, 0);
      const od = outlineDev(res.out, res, partner.g, partner); r.outline_vs_partner = od == null ? null : +od.toFixed(4);
      stripNote = `A-B-A-B-A (runtime pattern; partner ${partnerName}), then bent; end-outline mismatch vs partner ${od == null ? 'n/a' : od.toFixed(4)} × section`;
      log(`  pattern A-B-A-B-A with ${partnerName}; end outline vs partner: ${od == null ? 'n/a' : od.toFixed(4)} × section`);
      if (od != null && od > 0.01) { res.warn.push(`end outline differs from ${partnerName} by ${(od * 100).toFixed(1)} % of the section → visible steps at A|B seams`); log(`  ⚠ ${res.warn.at(-1)}`); }
    } else if (sj.name.startsWith('cap_')) { sp = prev; sn = res.out; Lp = prevL; Ln = res.L; stripNote = `${sj.name} end cap, not tiled (path start is this unit rotated 180° about y)`; }
    else { const k = 6; sp = tileStrip(prev, prevL, k); sn = tileStrip(res.out, res.L, k); Lp = prevL * k; Ln = res.L * k; stripNote = isB ? `${k} × ${sj.name} (no paired ${partnerName}; tiled B-B-B, no A unit)` : `${k} × ${sj.name} (no ${partnerName}), then bent`; }
    const sh2 = await R.moduleSheets({ name: `seg_${sj.name}.tiled`, mod: { L: +Ln.toFixed(4), a: res.a, b: res.b }, before: sp, after: sn, outDir: compareDir, warnings: [stripNote], beforeInfo: info(sp, Lp), afterInfo: info(sn, Ln) });
    r.sheets = [...sh1, ...sh2]; log(`  sheets: ${r.sheets.join('  ')}`);
    segWrites.push(res);
    res.dropPerf = !/_perf$|_lo$/.test(sj.name);
    if (res.report.tris > 800 && !/_perf$|_lo$/.test(sj.name) && !sj.name.startsWith('cap_')) { // caps stay full: the closed nose is not a second port
      const pv = await perfVariant(res.out, res.L, Math.max(300, Math.round(res.report.tris / 3)), 2 * Math.min(res.a, res.b));
      if (pv.ok && G.triCount(pv.g) > 0.8 * res.report.tris) { log(`  · ${sj.name}_perf skipped: locked ports leave it at ${G.triCount(pv.g)} tris (> 80% of the full unit) → perf uses the full unit`); r.perf = { skipped: true, tris: G.triCount(pv.g) }; }
      else if (pv.ok) { res.dropPerf = false; segWrites.push({ name: sj.name + '_perf', out: pv.g, L: res.L, a: res.a, b: res.b, report: { segment: sj.name + '_perf', tris: G.triCount(pv.g), derived_from: sj.name, port_dev: pv.dev } }); log(`  + ${sj.name}_perf: ${G.triCount(pv.g)} tris, end loops locked, port deviation ${pv.dev.toExponential(1)} × section`); }
      else log(`  ⚠ ${sj.name}_perf skipped: ports drifted (${pv.dev.toExponential(1)} × section) → perf/multi use the full unit`);
      if (!r.perf) r.perf = pv.ok ? { tris: G.triCount(pv.g), port_dev: pv.dev } : { skipped: true, port_dev: pv.dev };
    }
    report.segments.push(r);
  }
  if (opt.makeLo?.length) { // ---- locked-port low units from the installed Tripo full units ----
    const [mnT, mxT] = opt.loTris || [300, 450]; const made = {}; report.make_lo = [];
    for (const base of opt.makeLo) {
      const u = segMan.units[base]; const g = await readUnitGeo(base); if (!u || !g) die(`--make-lo: ${base} is not installed in ${SEG_DIR}`);
      log(`▶ make-lo ${base}_lo ← ${base} (${G.triCount(g)} tris, L ${u.L}, a/b ${u.a}/${u.b}); target ${mnT}-${mxT} tris`);
      const r = LO.makeLo(g, u, { minTris: mnT, maxTris: mxT, minSlabs: opt.segLoops, crease: opt.crease });
      const oldU = segMan.units[base + '_lo']; const old = oldU ? await readUnitGeo(base + '_lo') : null;
      const oldSil = old && Math.abs(oldU.L - u.L) < 1e-3 ? LO.silScore(G.weld({ pos: g.pos, idx: g.idx }), old, u) : null;
      const pdev = Math.max(...r.portDev); const rep = { segment: base + '_lo', derived_from: base, method: 'section loft, exact port corners, feature stations', tris: r.tris, L: u.L, a: u.a, b: u.b, x_loops: r.stations.length, stations: r.stations.map((x) => +x.toFixed(4)), ring_K: r.K, port_ring_verts: r.portRing, port_corners: r.portCorners, port_dev: r.portDev.map((v) => +v.toExponential(2)), max_dx_rel: +r.seg.maxDxRel.toFixed(4), profile_err: +r.profErr.toFixed(4), silhouette_iou: r.sil, old_greybox_iou: oldSil, volume: r.vol.map((v) => +v.toFixed(4)), Kbody: r.Kbody, extra_stations: r.extra, warnings: r.warn };
      log(`  ${r.tris} tris, ${r.stations.length} x-loops (max dx/L ${r.seg.maxDxRel.toFixed(3)}), rings ${r.K.join(',')}; port ring ${r.portRing.join('/')} verts → ${r.portCorners.join('/')} corners, outline deviation ${r.portDev.map((v) => v.toExponential(1)).join(' / ')} × section`);
      log(`  silhouette IoU vs Tripo full: min ${r.sil.min} mean ${r.sil.mean} (${Object.entries(r.sil).filter(([k]) => !['min', 'mean'].includes(k)).map(([k, v]) => k + ' ' + v).join(', ')})${oldSil ? `; old greybox _lo: min ${oldSil.min} mean ${oldSil.mean}` : ''}`);
      if (pdev > 1e-5) { const w = `${base}_lo port outline moved by ${pdev.toExponential(2)} × section`; r.warn.push(w); log('  ⚠ ' + w); }
      for (const w of r.warn) log('  ⚠ ' + w);
      made[base] = { g: r.g, u, old, oldU }; report.make_lo.push(rep);
      segWrites.push({ name: base + '_lo', out: r.g, L: u.L, a: u.a, b: u.b, report: rep });
    }
    // A_lo ↔ B_lo seam (same metric as the full units) + triptych sheets
    const rows = {}; const tri = {};
    for (const [base, m] of Object.entries(made)) {
      const A = base.replace(/_B$/, ''), B = A + '_B'; const pb = base === A ? B : A;
      const partner = made[pb] ? { g: made[pb].g, u: made[pb].u } : (segMan.units[pb + '_lo'] ? { g: await readUnitGeo(pb + '_lo'), u: segMan.units[pb + '_lo'] } : null);
      const od = partner ? outlineDev(m.g, m.u, partner.g, partner.u) : null; const fullOd = segMan.units[pb] ? outlineDev(await readUnitGeo(base), m.u, await readUnitGeo(pb), segMan.units[pb]) : null;
      report.make_lo.find((x) => x.segment === base + '_lo').outline_vs_partner_lo = od == null ? null : +od.toExponential(2);
      log(`  ${base}_lo ↔ ${pb}_lo port outline mismatch ${od == null ? 'n/a' : od.toExponential(2)} × section (full ${base} ↔ ${pb}: ${fullOd == null ? 'n/a' : fullOd.toExponential(2)})`);
      if (od != null && od > 0.01) log(`  ⚠ ${base}_lo ↔ ${pb}_lo seam mismatch ${(od * 100).toFixed(1)} %`);
      const full = await readUnitGeo(base); const info = (x) => `${G.triCount(x)} tris`;
      rows[base] = [
        { label: `TRIPO FULL ${base}\n${info(full)}\nL ${m.u.L}`, g: full, mod: { L: m.u.L, a: m.u.a, b: m.u.b } },
        { label: `NEW TRIPO ${base}_lo\n${info(m.g)}\nports locked\n(outline dev ${report.make_lo.find((x) => x.segment === base + '_lo').port_dev.join(' / ')})`, g: m.g, mod: { L: m.u.L, a: m.u.a, b: m.u.b } },
        ...(m.old ? [{ label: `OLD GREYBOX ${base}_lo\n${info(m.old)}\nL ${m.oldU.L}`, g: m.old, mod: { L: m.oldU.L, a: m.oldU.a, b: m.oldU.b } }] : []),
      ];
    }
    const loDir = path.join(compareDir, 'lo_raw');
    for (const [base, rr] of Object.entries(rows)) {
      const A = base.replace(/_B$/, ''), B = A + '_B';
      const get = async (n, which) => { if (which === 'full') return { g: await readUnitGeo(n), u: segMan.units[n] }; if (which === 'new') return made[n] ? { g: made[n].g, u: made[n].u } : { g: await readUnitGeo(n + '_lo'), u: segMan.units[n + '_lo'] }; return made[n]?.old ? { g: made[n].old, u: made[n].oldU } : null; };
      const strips = [];
      for (const [which, lab] of [['full', 'TRIPO FULL'], ['new', 'NEW TRIPO _lo'], ['old', 'OLD GREYBOX _lo']]) {
        const a = await get(A, which), b = await get(B, which); if (!a?.g || !b?.g) continue;
        const items = [a, b, a, b, a].map((x) => ({ g: { ...x.g, pos: Float32Array.from(x.g.pos, (v, i) => (i % 3 === 0 ? v : i % 3 === 1 ? v * a.u.a / x.u.a : v * a.u.b / x.u.b)) }, L: x.u.L }));
        const st = seqStrip(items); const Ls = items.reduce((q, x) => q + x.L, 0);
        strips.push({ label: `${lab}\n${G.triCount(st)} tris\nL ${Ls.toFixed(2)}`, g: st, mod: { L: +Ls.toFixed(4), a: a.u.a, b: a.u.b } });
      }
      const foot = `L=${rr[0].mod.L} a=${rr[0].mod.a} b=${rr[0].mod.b} · pivot x=0 end centre (left) · bends use the kitbash bendModule deformer · silhouettes = black matte runtime look`;
      tri[base] = await R.rowsSheets({ name: `lo_${base}`, title: `${base}: Tripo full | new Tripo _lo | old greybox _lo`, rows: rr, strips, outDir: loDir, foot });
      log(`  sheets: ${tri[base].join('  ')}`);
    }
    fs.writeFileSync(path.join(loDir, 'lo.json'), JSON.stringify({ sheets: tri, report: report.make_lo }, null, 1));
    try { log('  ' + execFileSync('python3', [path.join(HERE, 'lo_stitch.py'), path.join(loDir, 'lo.json'), compareDir], { encoding: 'utf8' }).trim().split('\n').join('  ')); } catch (e) { log('  ⚠ lo_stitch.py failed: ' + (e.stderr || e.message)); }
  }
  if (opt.dry) { for (const w of segWrites) await writeStandalone(path.join(outDir, `${w.name}.normalized.glb`), w.name, { L: w.L, a: w.a, b: w.b }, w.out); log('dry run: modules.glb, segments, vendor and :3081 untouched. Normalized glbs in ' + outDir); }
  else {
    if (segChanged) {
      fs.mkdirSync(SEG_DIR, { recursive: true });
      const hist = path.join(opt.inDir, 'history', 'segments-' + new Date().toISOString().replace(/[:.]/g, '-')); fs.mkdirSync(hist, { recursive: true });
      for (const f of fs.readdirSync(SEG_DIR)) fs.copyFileSync(path.join(SEG_DIR, f), path.join(hist, f));
      for (const w of segWrites) {
        const f = path.join(SEG_DIR, w.name + '.glb'); await writeStandalone(f, w.name, { L: w.L, a: w.a, b: w.b, src: w.report.input || w.report.derived_from }, w.out);
        if (w.dropPerf && segMan.units[w.name + '_perf']) { delete segMan.units[w.name + '_perf']; try { fs.unlinkSync(path.join(SEG_DIR, w.name + '_perf.glb')); } catch { /* */ } log(`  (stale ${w.name}_perf removed)`); }
        segMan.units[w.name] = { glb: `/kitbash/segments/${w.name}.glb?v=${sha(f).slice(0, 10)}`, L: +w.L.toFixed(5), a: +w.a.toFixed(5), b: +w.b.toFixed(5), tris: w.report.tris, compliant: w.report.compliant ?? null, b_over_a_src: w.report.b_over_a_src ?? segMan.units[w.name]?.b_over_a_src ?? null, src: path.basename(w.report.input || w.report.derived_from || ''), installed: new Date().toISOString() };
      }
      for (const n of opt.segRemove) { for (const nn of [n, n + '_perf']) { delete segMan.units[nn]; try { fs.unlinkSync(path.join(SEG_DIR, nn + '.glb')); } catch { /* */ } report.segments_removed.push(nn); } log(`✕ segment ${n} removed (+_perf)`); }
      segMan.note = "GLYPHSEG tile units (kit_swap --segment). Rest pose x\u2208[0,L] L = unit length, y\u2208[-a,a], z\u2208[-b,b] as supplied (not rescaled); tile length on a span = (L/a) \u00d7 section a, pivot x=0 end centre."; segMan.updated = new Date().toISOString(); fs.writeFileSync(SEG_MANIFEST, JSON.stringify(segMan, null, 1));
      log(`segments manifest: ${Object.keys(segMan.units).join(', ')} (previous files in ${hist})`);
    }
  }
  if (!opt.dry && modulesChanged) {
    const hist = path.join(opt.inDir, 'history'); fs.mkdirSync(hist, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-'); fs.copyFileSync(MODULES, path.join(hist, `modules.before-${stamp}.glb`));
    if (opt.revert.includes('all') && !jobs.length) fs.copyFileSync(BACKUP, MODULES); // byte-exact restore
    else await io.write(MODULES, doc);
    // byte-identical to the backup when every module is back to the original → copy the backup file itself
    { const cur = await io.read(MODULES); const cn = kitNodes(cur); let same = cn.size === bnodes.size; for (const [n, node] of cn) { const a = nodeGeometry(node), b = bnodes.get(n) && nodeGeometry(bnodes.get(n)); if (!b || a.pos.length !== b.pos.length || a.idx.length !== b.idx.length || !a.pos.every((v, i) => v === b.pos[i]) || !a.idx.every((v, i) => v === b.idx[i])) { same = false; break; } } if (same) fs.copyFileSync(BACKUP, MODULES); }
    const kb = fs.statSync(MODULES).size; log(`wrote ${MODULES} (${(kb / 1024).toFixed(0)} KB); previous copy in ${hist}`);
    const bump = bumpKitUrl(); report.kitUrl = bump.url; log(`KIT_MODULES_URL = ${bump.url}${bump.changed ? ' (bumped)' : ' (unchanged)'}`);
    if (bump.changed) log('bundle: ' + rebuildBundle());
  }
  if (!opt.dry) {
    const bump = { url: /KIT_MODULES_URL = '([^']*)'/.exec(fs.readFileSync(KITBASH_JS, 'utf8'))[1] }; const kb = fs.statSync(MODULES).size;
    const seeds = segChanged && !modulesChanged ? (opt.seeds || [1, 3029827731]) : pickSeeds([...swapped, ...report.reverted]); report.seeds = seeds;
    const extra = segChanged ? (opt.makeLo?.length && !opt.segments.length ? '&glyphseg=lo' : '&glyphseg=1') : '';
    const pageDir = path.join(opt.inDir, 'page'); const tag = new Date().toISOString().slice(11, 19).replace(/:/g, '');
    let beforeShots = [];
    if (opt.deploy && opt.page && opt.pageBefore) { log(`page before-shots (current :3081) seeds ${seeds.join(',')} …`); beforeShots = await R.pageShots({ base: PREVIEW, seeds, extra, outDir: pageDir, tag: `${tag}_before` }); }
    if (opt.deploy) {
      log('deploying :3081 (vite build + restart, same port) …'); const d = await deploy(); log(`  :3081 up (pid ${d.before} → ${d.pid})`);
      const loc = await http(PREVIEW + bump.url, 'HEAD'); const tun = await http(TUNNEL + '/studio'); const tunKit = await http(TUNNEL + bump.url, 'HEAD');
      report.checks.deploy = { pid: d.pid, local_kit: loc, expected_bytes: kb, tunnel_studio: tun.status, tunnel_kit: tunKit };
      log(`  local ${bump.url}: ${loc.status} ${loc.len} B (expect ${kb}) cache-control "${loc.cc}"; tunnel /studio ${tun.status || 'DOWN ' + tun.err}; tunnel kit ${tunKit.status || '-'} ${tunKit.len ?? ''}`);
      if (tun.status !== 200) log('  ⚠ preview quick tunnel not reachable from the box — kit_swap never touches cloudflared; tell the owner of the tunnel');
      if (loc.len !== kb) log('  ⚠ served modules.glb size differs from the written file!');
      if (opt.page) {
        log(`page after-shots seeds ${seeds.join(',')} …`);
        const after = await R.pageShots({ base: PREVIEW, seeds, extra, outDir: pageDir, tag: `${tag}_after` });
        if (segChanged) for (const [n, u] of Object.entries(readSegManifest().units)) { const h = await http(PREVIEW + u.glb, 'HEAD'); log(`  segment ${n}: ${u.glb} → ${h.status} ${h.len} B`); }
        for (const a of after) log(`  seed ${a.seed}: kit ${a.kit ? `${a.kit.url} ${a.kit.status} ${a.kit.bytes}B` : 'NOT REQUESTED'} kitSource=${a.kitSource} errors=${a.errors.length ? JSON.stringify(a.errors) : 0} (${(a.ms / 1000).toFixed(0)}s) → ${a.file}`);
        report.checks.page = after;
        if (beforeShots.length) { const f = await R.stitchPairs(after.map((a, i) => [beforeShots[i].file, a.file, `seed ${a.seed}`]).filter(([x, y]) => x && y), path.join(compareDir, `page_${tag}.png`), `/civ/demo before/after kit swap (${[...swapped, ...report.reverted.map((n) => '↺' + n)].join(', ')})`); report.checks.page_compare = f; log(`  page compare → ${f}`); }
      }
    } else log('--no-deploy: run tools/deploy_branch_3081.sh yourself (vite build + restart :3081)');
  }
} finally { await R.closeBrowser(); }
report.total_s = +((Date.now() - T0) / 1000).toFixed(1);
fs.mkdirSync(opt.inDir, { recursive: true });
fs.writeFileSync(path.join(opt.inDir, opt.dry ? 'report.dry.json' : 'report.json'), JSON.stringify(report, null, 1));
log(`done in ${report.total_s}s → ${path.join(opt.inDir, opt.dry ? 'report.dry.json' : 'report.json')}`);
