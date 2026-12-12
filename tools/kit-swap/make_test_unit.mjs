// Synthetic tile unit for kit_swap --segment tests: rounded-rect section (a × b) with a raised rib, L along a
// chosen axis, 9 x-loops (or more), flat end caps, smooth normals. usage:
//   node make_test_unit.mjs out.glb [--L 4] [--a 1] [--b 0.65] [--loops 9] [--sides 100] [--axis z] [--no-normals] [--split 2]
import { NodeIO, Document } from '@gltf-transform/core';
const args = process.argv.slice(2); const out = args[0]; const o = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const L = +o('L', 4), A = +o('a', 1), B = +o('b', 0.65), loops = +o('loops', 9), sides = +o('sides', 100), axis = o('axis', 'x'), noN = args.includes('--no-normals'), split = +o('split', 1);
const sec = (t) => { const c = Math.cos(t), s = Math.sin(t); const e = 0.25; let y = Math.sign(c) * Math.abs(c) ** e * A, z = Math.sign(s) * Math.abs(s) ** e * B; const rib = 1 + 0.06 * Math.exp(-(((t % (Math.PI / 2)) - Math.PI / 4) ** 2) / 0.02); return [y * rib, z * rib]; };
const P = [], N = [], I = [];
const put = (x, y, z, nx, ny, nz) => { const m = { x: [x, y, z], y: [z, x, y], z: [y, z, x] }[axis]; const n = { x: [nx, ny, nz], y: [nz, nx, ny], z: [ny, nz, nx] }[axis]; P.push(...m); N.push(...n); return P.length / 3 - 1; };
for (let i = 0; i < loops; i++) { const x = (L * i) / (loops - 1); for (let j = 0; j < sides; j++) { const t = (j / sides) * Math.PI * 2; const [y, z] = sec(t); const [y1, z1] = sec(t + 1e-3); const ty = y1 - y, tz = z1 - z; const l = Math.hypot(ty, tz) || 1; put(x, y, z, 0, tz / l, -ty / l); } }
for (let i = 0; i < loops - 1; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides, c = a + sides, d = b + sides; I.push(a, b, c, b, d, c); }
for (const [x, nx, flip] of [[0, -1, true], [L, 1, false]]) { const c = put(x, 0, 0, nx, 0, 0); const r = []; for (let j = 0; j < sides; j++) { const t = (j / sides) * Math.PI * 2; const [y, z] = sec(t); r.push(put(x, y, z, nx, 0, 0)); } for (let j = 0; j < sides; j++) flip ? I.push(c, r[(j + 1) % sides], r[j]) : I.push(c, r[j], r[(j + 1) % sides]); }
const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene();
const per = Math.ceil(I.length / 3 / split) * 3;
for (let k = 0; k < split; k++) {
  const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(P)).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(I.slice(k * per, (k + 1) * per))).setBuffer(buf));
  if (!noN) prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(N)).setBuffer(buf));
  scene.addChild(doc.createNode('unit' + k).setMesh(doc.createMesh('unit' + k).addPrimitive(prim)).setTranslation([3, -2, 7]));
}
await new NodeIO().write(out, doc);
console.log(`${out}: L=${L} a=${A} b=${B} loops=${loops} tris=${I.length / 3} axis=${axis} normals=${!noN} meshes=${split}`);
