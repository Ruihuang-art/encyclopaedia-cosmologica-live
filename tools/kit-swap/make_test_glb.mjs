// Synthetic Tripo stand-in for kit_swap tests: tapered knotted tube + end collar box, two meshes under a
// rotated/scaled/offset parent, textured material, draco-compressed. usage: node make_test_glb.mjs out.glb [seed]
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRDracoMeshCompression } from '@gltf-transform/extensions';
import { draco } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
const [out = 'test.glb', seedS = '7'] = process.argv.slice(2);
let s = +seedS; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
// tube along x ∈ [0,10] winding like a torus knot, radius tapering 1.6 → 0.6 (thick end at x=0)
const pos = [], uv = [], idx = []; const NS = 160, NR = 20;
for (let i = 0; i <= NS; i++) {
  const t = i / NS, x = t * 10, th = t * Math.PI * 6;
  const cy = Math.cos(th) * 0.9, cz = Math.sin(th) * 0.35, r = 1.6 - t;
  for (let j = 0; j < NR; j++) { const ph = (j / NR) * Math.PI * 2; pos.push(x, cy + Math.cos(ph) * r, cz + Math.sin(ph) * r * 0.35); uv.push(t, j / NR); }
}
for (let i = 0; i < NS; i++) for (let j = 0; j < NR; j++) { const a = i * NR + j, b = i * NR + (j + 1) % NR, c = a + NR, d = b + NR; idx.push(a, c, b, b, c, d); }
// box collar at the thick end (separate mesh)
const bp = [], bi = [], bu = [];
const C = [[-0.4, -2.4, -0.7], [0.6, 2.4, 0.7]];
for (let k = 0; k < 8; k++) { bp.push(C[k & 1][0], C[(k >> 1) & 1][1], C[(k >> 2) & 1][2]); bu.push(k & 1, (k >> 1) & 1); }
for (const f of [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]]) bi.push(f[0], f[1], f[2], f[0], f[2], f[3]);
const doc = new Document(); const buf = doc.createBuffer();
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const tex = doc.createTexture('albedo').setImage(PNG).setMimeType('image/png');
const mat = doc.createMaterial('tripo_mat').setBaseColorTexture(tex).setBaseColorFactor([1, 0.8, 0.6, 1]);
const mk = (name, P, U, I) => doc.createMesh(name).addPrimitive(doc.createPrimitive()
  .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(P)).setBuffer(buf))
  .setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(new Float32Array(U)).setBuffer(buf))
  .setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(I)).setBuffer(buf)).setMaterial(mat));
// random 90°-multiple orientation (Tripo exports are axis-aligned but arbitrary up/forward) + odd scale/offset
const q90 = [[0, 0, 0, 1], [0.7071068, 0, 0, 0.7071068], [0, 0.7071068, 0, 0.7071068], [0, 0, 0.7071068, 0.7071068], [0, 1, 0, 0], [0.5, 0.5, 0.5, 0.5], [-0.5, 0.5, -0.5, 0.5]];
const qa = q90[Math.floor(rnd() * q90.length)], qb = q90[Math.floor(rnd() * q90.length)];
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const q = qm(qa, qb);
const parent = doc.createNode('tripo_root').setRotation(q).setScale([37, 37, 37]).setTranslation([12.3, -4.5, 88]);
parent.addChild(doc.createNode('tube').setMesh(mk('tube', pos, uv, idx)));
parent.addChild(doc.createNode('collar').setMesh(mk('collar', bp, bu, bi)).setTranslation([0, 0, 0]));
doc.createScene('Scene').addChild(parent);
doc.createExtension(KHRDracoMeshCompression).setRequired(true);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.encoder': await draco3d.createEncoderModule(), 'draco3d.decoder': await draco3d.createDecoderModule() });
await doc.transform(draco());
await io.write(out, doc);
console.log(`wrote ${out}: rotation q=${q.map((v) => v.toFixed(3))} scale 37 offset (12.3,-4.5,88); tris ${idx.length / 3 + bi.length / 3}; thick end + collar at local x=0`);
