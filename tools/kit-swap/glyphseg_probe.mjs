// Node-side GLYPHSEG probe: builds civs with the vendor kitbash (no browser) with segments off/on and reports
// tris, tiles and seam gaps. usage: node glyphseg_probe.mjs [--perf] [--multi] seed[:gesture] ...
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const APP = path.resolve(HERE, '../..');
const THREE = await import(path.join(APP, 'node_modules/three/build/three.module.js'));
const K = await import(path.join(APP, 'vendor/nebula-demo/src/kitbash.js'));
const args = process.argv.slice(2); const perf = args.includes('--perf'); const viewerPerf = args.includes('--viewer-perf'); // --viewer-perf = ?quality=perf page (full build, cheap GLYPHSEG tier)
const bi = args.indexOf('--budget'); const budget = bi >= 0 ? +args.splice(bi, 2)[1] : null;
const si = args.indexOf('--seg'); const SEG = si >= 0 ? path.resolve(args.splice(si, 2)[1]) : path.join(APP, 'public/kitbash/segments');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
// installed dir (manifest.json) or a kit_swap --dry-run out dir (<name>.normalized.glb, L/a/b in node extras)
const man = fs.existsSync(path.join(SEG, 'manifest.json')) ? JSON.parse(fs.readFileSync(path.join(SEG, 'manifest.json'), 'utf8')) : { units: {} };
if (!Object.keys(man.units).length) for (const f of fs.readdirSync(SEG).filter((f) => f.endsWith('.normalized.glb') && f.startsWith('straight_'))) { const d = await io.read(path.join(SEG, f)); man.units[f.replace('.normalized.glb', '')] = { ...d.getRoot().listNodes()[0].getExtras(), file: f }; }
const units = {};
for (const [name, u] of Object.entries(man.units)) {
  const doc = await io.read(path.join(SEG, u.file || name + '.glb')); const prim = doc.getRoot().listMeshes()[0].listPrimitives()[0];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(prim.getAttribute('POSITION').getArray()), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(prim.getAttribute('NORMAL').getArray()), 3));
  g.setIndex(new THREE.BufferAttribute(Uint32Array.from(prim.getIndices().getArray()), 1));
  units[name] = { geo: g, L: u.L, a: u.a, b: u.b };
}
K.__setGlyphSegmentUnits(units); if (budget) K.setGlyphSegBudget(budget);
const triOf = (out) => { let t = 0; for (const g of [...(out.baseGeos || []), ...(out.partGeos || [])]) t += (g.index ? g.index.count : g.attributes.position.count) / 3; return Math.round(t); };
const rows = [];
for (const a of args.filter((x) => !x.startsWith('--'))) {
  const [seedS, gesture] = a.split(':'); const seed = +seedS;
  K.setGlyphSegments(false); let t0 = performance.now(); const off = K.assemble({ seed, perf, gesture: gesture || null }); const msOff = performance.now() - t0;
  K.setGlyphSegments(true, { cheap: viewerPerf }); t0 = performance.now(); const on = K.assemble({ seed, perf, gesture: gesture || null }); const msOn = performance.now() - t0;
  const info = K.getGlyphSegmentsInfo();
  rows.push({ seed, gesture: off.config.gesture, stars: off.config.stars?.length, forms: (off.config.stars || []).map((s) => s.form || s.variant?.form || '').filter(Boolean).join('/'), trisOff: triOf(off), trisOn: triOf(on), tiles: info.stats.tiles, band: info.stats.tiles_band || 0, deck: info.stats.tiles_deck || 0, tiledPaths: info.stats.paths, tiledTris: Math.round(info.stats.tris), loPaths: info.stats.lo, loftPaths: info.stats.loft, majLo: info.stats.majLo, foldRisk: info.stats.foldRisk, minFold: +(+info.stats.minFold).toFixed(2), msOff: Math.round(msOff), msOn: Math.round(msOn) });
}
for (const r of rows) console.log(JSON.stringify(r));
