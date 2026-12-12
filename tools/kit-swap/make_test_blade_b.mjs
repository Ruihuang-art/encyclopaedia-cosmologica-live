// Synthetic contract-compliant mod_blade_B for testing kit_swap --append (NOT art): mod_blade_A's own x=0 end
// section extruded over L with even x-loops, mid bulge in z (ports identical to blade_A). Writes <out>.glb + <out>.json sidecar.
//   node make_test_blade_b.mjs /tmp/kit_test/mod_blade_B.glb [L=2.5] [loops=12]
import fs from 'node:fs'; import path from 'node:path';
import { NodeIO, Document } from '@gltf-transform/core';
import * as G from './geom.mjs'; import * as LO from './lo.mjs';
const [out, Ls = '2.5', Ns = '12'] = process.argv.slice(2); const L = +Ls, N = +Ns;
const io = new NodeIO(); const d = await io.read(path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../public/kitbash/modules.glb'));
const n = d.getRoot().listNodes().find((x) => x.getName() === 'mod_blade_A'); const ex = n.getExtras(); const pr = n.getMesh().listPrimitives()[0];
const w = G.weld({ pos: Float32Array.from(pr.getAttribute('POSITION').getArray()), idx: Uint32Array.from(pr.getIndices().getArray()) });
const rings = LO.endRings(w, ex.L); const lp = rings[0].loops[0]; let R = lp.map((v) => [w.pos[v * 3 + 1], w.pos[v * 3 + 2]]);
let ar = 0; for (let i = 0; i < R.length; i++) { const [y1, z1] = R[i], [y2, z2] = R[(i + 1) % R.length]; ar += y1 * z2 - y2 * z1; } if (ar < 0) R = R.reverse();
const M = R.length; const pos = [], idx = [];
for (let k = 0; k <= N; k++) { const t = k / N; const bul = 1 + 0.35 * Math.sin(Math.PI * t) ** 2; for (const [y, z] of R) pos.push(t * L, y * (1 + 0.15 * Math.sin(Math.PI * t) ** 2), z * bul); }
for (let k = 0; k < N; k++) for (let i = 0; i < M; i++) { const a = k * M + i, b = k * M + (i + 1) % M, c = (k + 1) * M + i, e = (k + 1) * M + (i + 1) % M; idx.push(a, c, b, b, c, e); }
const cap = (base, flip) => { for (const [a, b, c] of LO.earClip(R)) flip ? idx.push(base + a, base + b, base + c) : idx.push(base + a, base + c, base + b); };
// caps: separate verts so the end faces stay flat-shaded
const c0 = pos.length / 3; for (const [y, z] of R) pos.push(0, y, z); const c1 = pos.length / 3; for (const [y, z] of R) pos.push(L, y, z);
cap(c0, false); cap(c1, true);
let g = { pos: Float32Array.from(pos), idx: Uint32Array.from(idx) };
const vol = LO.signedVol(g); if (vol < 0) { const I = g.idx; for (let t = 0; t < I.length; t += 3) { const s = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = s; } }
g = G.creasedNormals(g, 35);
const doc = new Document(); const buf = doc.createBuffer();
const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(g.pos).setBuffer(buf)).setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(g.nor).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(g.idx).setBuffer(buf));
doc.createScene().addChild(doc.createNode('mod_blade_B').setMesh(doc.createMesh('mod_blade_B').addPrimitive(prim)));
fs.mkdirSync(path.dirname(out), { recursive: true }); await io.write(out, doc);
const y0 = R.map((p) => p[0]), z0 = R.map((p) => p[1]); const a = (Math.max(...y0) - Math.min(...y0)) / 2, b = (Math.max(...z0) - Math.min(...z0)) / 2;
fs.writeFileSync(out.replace(/\.glb$/, '.json'), JSON.stringify({ synthetic_test: true, end_section: { a: +a.toFixed(6), b: +b.toFixed(6) }, L }, null, 1));
console.log(`${out}: ${g.idx.length / 3} tris, ring ${M} verts, ${N} even loops, L ${L}, end section a/b ${a.toFixed(4)}/${b.toFixed(4)} (blade_A userData a/b ${ex.a.toFixed(4)}/${ex.b})`);
