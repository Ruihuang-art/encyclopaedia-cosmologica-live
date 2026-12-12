// Per-unit greybox-vs-Tripo sheets for installed GLYPHSEG units: unit views + bends, and the runtime A-B-A-B-A strip
// bent. Greybox = the installed <unit>_lo, Tripo = <unit>. Raw sheets → compare/tripo_raw/, stitched by
// tripo_stitch.py into compare/tripo_<unit>_before_after.png. usage: node tripo_unit_compare.mjs [unit ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import * as R from './render.mjs';
import * as G from './geom.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const SEG = path.resolve(HERE, '../../public/kitbash/segments');
const OUT = '/workspace/handoff/kit-tripo/compare/tripo_raw'; fs.mkdirSync(OUT, { recursive: true });
const man = JSON.parse(fs.readFileSync(path.join(SEG, 'manifest.json'), 'utf8')).units; const io = new NodeIO();
const read = async (n) => { const d = await io.read(path.join(SEG, n + '.glb')); const p = d.getRoot().listMeshes()[0].listPrimitives()[0]; return { pos: Float32Array.from(p.getAttribute('POSITION').getArray()), nor: Float32Array.from(p.getAttribute('NORMAL').getArray()), idx: Uint32Array.from(p.getIndices().getArray()) }; };
const strip = (items) => { const P = [], N = [], I = []; let x0 = 0; for (const { g, L } of items) { const base = P.length / 3; for (let i = 0; i < g.pos.length; i += 3) P.push(g.pos[i] + x0, g.pos[i + 1], g.pos[i + 2]); N.push(...g.nor); for (const v of g.idx) I.push(v + base); x0 += L; } return { g: { pos: Float32Array.from(P), nor: Float32Array.from(N), idx: Uint32Array.from(I) }, L: x0 }; };
const info = (g, L) => ({ tris: G.triCount(g), bbox: G.bbox(g.pos), seg: G.segStats(g, L) });
const units = process.argv.slice(2).length ? process.argv.slice(2) : ['straight_band', 'straight_band_B', 'straight_deck', 'straight_deck_B'];
const res = {};
try {
  for (const u of units) {
    const T = man[u], Lo = man[u + '_lo']; if (!T || !Lo) { console.warn('skip', u); continue; }
    const t = await read(u), lo = await read(u + '_lo');
    const f = await R.moduleSheets({ name: `tripo_${u}`, mod: { L: T.L, a: T.a, b: T.b }, beforeMod: { L: Lo.L, a: Lo.a, b: Lo.b }, before: lo, after: t, beforeInfo: info(lo, Lo.L), afterInfo: info(t, T.L), outDir: OUT, labels: [`GREYBOX ${u}_lo\nL ${Lo.L}`, `TRIPO ${u}\nL ${T.L}`], warnings: [] });
    const A = u.replace(/_B$/, ''), B = A + '_B';
    const tA = await read(A), tB = await read(B), lA = await read(A + '_lo'), lB = await read(B + '_lo');
    const ts = strip([tA, tB, tA, tB, tA].map((g, i) => ({ g, L: man[i % 2 ? B : A].L })));
    const ls = strip([lA, lB, lA, lB, lA].map((g, i) => ({ g, L: man[(i % 2 ? B : A) + '_lo'].L })));
    const f2 = await R.moduleSheets({ name: `tripo_${u}.tiled`, mod: { L: +ts.L.toFixed(4), a: T.a, b: T.b }, beforeMod: { L: +ls.L.toFixed(4), a: man[A + '_lo'].a, b: man[A + '_lo'].b }, before: ls.g, after: ts.g, beforeInfo: info(ls.g, ls.L), afterInfo: info(ts.g, ts.L), outDir: OUT, labels: ['GREYBOX A-B-A-B-A', 'TRIPO A-B-A-B-A'], warnings: [`runtime pattern ${A} / ${B}, 5 tiles, then bent (same deformer as kitbash bendModule)`] });
    res[u] = [...f, ...f2]; console.log(u, res[u].join(' '));
  }
} finally { await R.closeBrowser(); }
fs.writeFileSync(path.join(OUT, 'units.json'), JSON.stringify(res, null, 1));
