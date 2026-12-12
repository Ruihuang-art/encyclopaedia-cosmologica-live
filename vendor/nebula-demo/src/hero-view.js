// pc25h2: deterministic "hero" first view (also reused for the archived NASA-style telescope render).
// Pure w.r.t. the generator: reads the built scene, never mutates it and never touches assemble()/generate() outputs.
// Usage: computeHeroView({ THREE, seed, target, star, distance, fov, occluders, transmittance }) -> { position, target, fov, score, meta }
//  - target: Vector3 orbit target (layout centre); star: Vector3 primary star world pos
//  - occluders: Object3D[] tested with a Raycaster against the star disc (main hull AND near-star rings: nothing may cover the star)
//  - transmittance(pos:Vector3) -> 0..1 CPU star-LOS transmittance through the volume (nebula.starTransmittance), optional
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function heroCandidates(seed, n = 24) {
  // seed-rotated golden-angle ring set, elevations kept in a pleasing three-quarter band (-0.15 .. 0.75 rad)
  const rnd = mulberry32(((seed >>> 0) ^ 0x4e45524f) >>> 0);
  const az0 = rnd() * Math.PI * 2;
  const out = [];
  for (let i = 0; i < n; i++) {
    const az = az0 + i * 2.399963229728653;
    const el = -0.15 + 0.9 * ((i * 0.618033988749895 + rnd() * 0.15) % 1);
    out.push({ az, el });
  }
  return out;
}

// pc26b: frame coverage = max(bboxW, bboxH) of the projected content points as a fraction of the frame (1 = touches both edges)
export function frameCoverage(THREE, cam, pts) {
  const v = new THREE.Vector3(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, behind = false;
  for (const p of pts) { v.copy(p).project(cam); if (v.z > 1) { behind = true; continue; } x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  if (behind || x1 < x0) return 9;
  return Math.max((x1 - x0) / 2, (y1 - y0) / 2);
}
export function computeHeroView({ THREE, seed, target, star, distance, fov = 50, aspect = 16 / 9, occluders = [], transmittance = null, starRadius = 0.35, hullSamples = null, n = 24, fit = null, contentPoints = null }) {
  // pc26b fit = { cov: 0.75, minDist, clearance }: per-candidate distance d <= distance with content coverage ~= fit.cov
  const ray = new THREE.Raycaster();
  ray.layers.enableAll();
  const cands = heroCandidates(seed, n);
  const tmp = new THREE.Vector3(), dir = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const cam = new THREE.PerspectiveCamera(fov, aspect, 0.1, 2000);
  const scored = [];
  // pass A (cheap): gas transmittance + framing + elevation preference for every candidate
  for (let i = 0; i < cands.length; i++) {
    const { az, el } = cands[i];
    const ux = Math.cos(az) * Math.cos(el), uy = Math.sin(el), uz = Math.sin(az) * Math.cos(el);
    const at = (d) => new THREE.Vector3(target.x + ux * d, target.y + uy * d, target.z + uz * d);
    let d = distance, cov = null;
    if (fit && contentPoints && contentPoints.length) {
      const pts = contentPoints; const minD = fit.minDist ?? 6; const clr = fit.clearance ?? 2.5;
      for (let it = 0; it < 4; it++) {
        cam.position.copy(at(d)); cam.lookAt(target); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
        cov = frameCoverage(THREE, cam, pts);
        if (cov >= 9) { d = distance; break; }
        d = Math.min(distance, Math.max(minD, d * cov / fit.cov));
      }
      // never closer than clearance to any hull sample (no near-plane clipping at start)
      for (let it = 0; it < 12 && d < distance; it++) { const p = at(d); let mn = 1e9; for (const h of (hullSamples || [])) mn = Math.min(mn, h.distanceToSquared(p)); if (Math.sqrt(mn) >= clr) break; d = Math.min(distance, d * 1.08); }
      cam.position.copy(at(d)); cam.lookAt(target); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); cov = frameCoverage(THREE, cam, pts);
    }
    const pos = at(d);
    const T = transmittance ? transmittance(pos) : 1;
    let frame = 0.5;
    if (hullSamples && hullSamples.length) {
      cam.position.copy(pos); cam.lookAt(target); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      const cells = new Set(); let inside = 0;
      for (const v of hullSamples) { tmp.copy(v).project(cam); if (tmp.z > 1 || Math.abs(tmp.x) > 1 || Math.abs(tmp.y) > 1) continue; inside++; cells.add(((tmp.x * 0.5 + 0.5) * 16 | 0) + 16 * ((tmp.y * 0.5 + 0.5) * 9 | 0)); }
      frame = Math.exp(-((cells.size / 144 - 0.42) ** 2) / (2 * 0.16 ** 2)) * Math.min(1, inside / (0.3 * hullSamples.length));
    }
    const frameLegacy = frame; // pc25h2 framing score (hull cell coverage ~0.42 & inside fraction)
    if (cov != null) frame = Math.exp(-((Math.min(cov, 2) - fit.cov) ** 2) / (2 * 0.07 ** 2)) * (0.5 + 0.5 * frame); // pc26b: coverage target dominates
    const elPref = Math.exp(-((el - 0.38) ** 2) / (2 * 0.35 ** 2));
    const pre = Math.min(1, T / 0.6) * (0.35 + 0.65 * frame) * (0.6 + 0.4 * elPref);
    scored.push({ i, az, el, T, frame, pre, sVis: null, score: 0, position: pos, dist: d, cov, frameLegacy });
  }
  // pass B (raycasts): best-first; the first candidate whose whole star disc is clear of hull AND near-star rings wins
  const order = scored.slice().sort((a, b) => b.pre - a.pre || a.i - b.i);
  let best = null;
  for (const rec of order) {
    const pos = rec.position;
    dir.copy(star).sub(pos); dir.normalize();
    right.crossVectors(dir, tmp.set(0, 1, 0)); if (right.lengthSq() < 1e-6) right.set(1, 0, 0); right.normalize(); up.crossVectors(right, dir).normalize();
    let clear = 0; const offs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [a, b] of offs) {
      const p = new THREE.Vector3().copy(star).addScaledVector(right, a * starRadius).addScaledVector(up, b * starRadius);
      const d2 = p.clone().sub(pos); const l2 = d2.length(); d2.normalize();
      ray.set(pos, d2); ray.far = Math.max(0.01, l2 - 0.05);
      const hit = occluders.length ? anyHit(THREE, ray, occluders) : false; // perf: exact any-hit (grid-accelerated), same result as intersectObjects(...).length > 0
      if (!hit) clear++;
    }
    rec.sVis = clear / offs.length;
    rec.score = rec.pre * (rec.sVis >= 1 ? 1 : 0.05 * rec.sVis);
    if (!best || rec.score > best.score) best = rec;
    if (rec.sVis >= 1) break; // best-first: score <= pre, so the first fully clear candidate is optimal
  }
  return { position: best.position.clone(), target: target.clone(), fov, score: best.score, meta: { seed: seed >>> 0, distance: best.dist, distanceCap: distance, cov: best.cov, pick: best.i, az: best.az, el: best.el, sVis: best.sVis, T: best.T, frame: best.frame, frameLegacy: best.frameLegacy, candidates: scored.map(({ position, ...r }) => r), rays: scored.filter((r) => r.sVis != null).length } };
}

/* ---------- perf (studio-claim): exact any-hit raycast for the hero view ----------
 * computeHeroView only needs "does anything block this segment?". Raycaster.intersectObjects tested every triangle of the
 * ~500k-tri civ for every ray (~0.4–0.5 s per hero view on the box, twice per page load). anyHit() gives the same boolean:
 * it repeats three's own per-object tests (layers, bounding sphere + near/far, local bounding box) and the same per-triangle
 * test (Ray.intersectTriangle with the material side, world-space distance within near/far), but only on the triangles of a
 * uniform grid's cells along the ray (built once per geometry, triangle boxes padded so no candidate is missed) and stops at
 * the first hit. Anything unusual (morph targets, skinning, multi-material, non-mesh objects) falls back to three's raycast.
 */
const _grids = new WeakMap();
function buildGrid(THREE, geo) {
  const pos = geo.attributes.position; const idx = geo.index; const nT = idx ? idx.count / 3 : pos.count / 3;
  const P = pos.array; const isPlain = !pos.isInterleavedBufferAttribute && pos.itemSize === 3 && !pos.normalized;
  const gx = (i) => (isPlain ? P[i * 3] : pos.getX(i)), gy = (i) => (isPlain ? P[i * 3 + 1] : pos.getY(i)), gz = (i) => (isPlain ? P[i * 3 + 2] : pos.getZ(i));
  const I = idx ? idx.array : null; const vi = (t, k) => (I ? I[t * 3 + k] : t * 3 + k);
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < pos.count; i++) { const x = gx(i), y = gy(i), z = gz(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
  const ex = Math.max(x1 - x0, 1e-9), ey = Math.max(y1 - y0, 1e-9), ez = Math.max(z1 - z0, 1e-9); const diag = Math.hypot(ex, ey, ez);
  const target = Math.min(1 << 21, Math.max(64, nT)); const cs = Math.max(Math.cbrt((ex * ey * ez) / target), diag / 512);
  const nx = Math.max(1, Math.min(512, Math.ceil(ex / cs))), ny = Math.max(1, Math.min(512, Math.ceil(ey / cs))), nz = Math.max(1, Math.min(512, Math.ceil(ez / cs)));
  const sx = ex / nx, sy = ey / ny, sz = ez / nz; const pad = 0.02 * Math.min(sx, sy, sz) + 1e-7 * diag;
  const cl = (v, n) => (v < 0 ? 0 : v >= n ? n - 1 : v);
  const range = (t, out) => { const a = vi(t, 0), b = vi(t, 1), c = vi(t, 2);
    out[0] = cl(Math.floor((Math.min(gx(a), gx(b), gx(c)) - pad - x0) / sx), nx); out[3] = cl(Math.floor((Math.max(gx(a), gx(b), gx(c)) + pad - x0) / sx), nx);
    out[1] = cl(Math.floor((Math.min(gy(a), gy(b), gy(c)) - pad - y0) / sy), ny); out[4] = cl(Math.floor((Math.max(gy(a), gy(b), gy(c)) + pad - y0) / sy), ny);
    out[2] = cl(Math.floor((Math.min(gz(a), gz(b), gz(c)) - pad - z0) / sz), nz); out[5] = cl(Math.floor((Math.max(gz(a), gz(b), gz(c)) + pad - z0) / sz), nz); };
  const nC = nx * ny * nz; const cnt = new Int32Array(nC + 1); const r = new Int32Array(6);
  for (let t = 0; t < nT; t++) { range(t, r); for (let z = r[2]; z <= r[5]; z++) for (let y = r[1]; y <= r[4]; y++) for (let x = r[0]; x <= r[3]; x++) cnt[x + nx * (y + ny * z) + 1]++; }
  for (let c = 0; c < nC; c++) cnt[c + 1] += cnt[c];
  const list = new Int32Array(cnt[nC]); const fill = cnt.slice(0, nC);
  for (let t = 0; t < nT; t++) { range(t, r); for (let z = r[2]; z <= r[5]; z++) for (let y = r[1]; y <= r[4]; y++) for (let x = r[0]; x <= r[3]; x++) list[fill[x + nx * (y + ny * z)]++] = t; }
  return { x0, y0, z0, x1: x0 + ex, y1: y0 + ey, z1: z0 + ez, nx, ny, nz, sx, sy, sz, start: cnt, list, nT, ver: `${pos.version}|${idx ? idx.version : -1}|${pos.count}|${idx ? idx.count : -1}` };
}
function gridOf(THREE, geo) {
  const pos = geo.attributes.position; const idx = geo.index; const ver = `${pos.version}|${idx ? idx.version : -1}|${pos.count}|${idx ? idx.count : -1}`;
  let g = _grids.get(geo); if (!g || g.ver !== ver) { g = buildGrid(THREE, geo); _grids.set(geo, g); }
  return g;
}
const _hv = {};
function tmpOf(THREE) {
  if (!_hv.ok) Object.assign(_hv, { ok: true, sphere: new THREE.Sphere(), ray: new THREE.Ray(), lray: new THREE.Ray(), inv: new THREE.Matrix4(), hitAt: new THREE.Vector3(), a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), p: new THREE.Vector3(), w: new THREE.Vector3(), im: new THREE.Matrix4(), iw: new THREE.Matrix4(), seen: null });
  return _hv;
}
/** same boolean as three's Mesh.raycast(...) pushing ≥1 intersection, for one mesh (or one instance via matrixWorld) */
function meshAnyHit(THREE, mesh, matrixWorld, raycaster) {
  const T = tmpOf(THREE); const geometry = mesh.geometry; const material = mesh.material;
  if (material === undefined) return false;
  if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
  T.sphere.copy(geometry.boundingSphere); T.sphere.applyMatrix4(matrixWorld);
  T.ray.copy(raycaster.ray).recast(raycaster.near);
  if (T.sphere.containsPoint(T.ray.origin) === false) {
    if (T.ray.intersectSphere(T.sphere, T.hitAt) === null) return false;
    if (T.ray.origin.distanceToSquared(T.hitAt) > (raycaster.far - raycaster.near) ** 2) return false;
  }
  T.inv.copy(matrixWorld).invert();
  const lr = T.lray.copy(raycaster.ray).applyMatrix4(T.inv);
  if (geometry.boundingBox !== null && lr.intersectsBox(geometry.boundingBox) === false) return false;
  const G = gridOf(THREE, geometry); const pos = geometry.attributes.position; const idx = geometry.index;
  const dr = geometry.drawRange; const iStart = Math.max(0, dr.start); const iEnd = Math.min(idx ? idx.count : pos.count, dr.start + dr.count);
  const back = material.side === THREE.BackSide; const cull = material.side === THREE.FrontSide;
  const test = (t) => {
    const j = t * 3; if (j < iStart || j >= iEnd) return false; // same drawRange triangles as three's loop
    const ia = idx ? idx.getX(j) : j, ib = idx ? idx.getX(j + 1) : j + 1, ic = idx ? idx.getX(j + 2) : j + 2;
    mesh.getVertexPosition(ia, T.a); mesh.getVertexPosition(ib, T.b); mesh.getVertexPosition(ic, T.c);
    const hit = back ? lr.intersectTriangle(T.c, T.b, T.a, true, T.p) : lr.intersectTriangle(T.a, T.b, T.c, cull, T.p);
    if (hit === null) return false;
    T.w.copy(T.p).applyMatrix4(matrixWorld);
    const d = raycaster.ray.origin.distanceTo(T.w);
    return !(d < raycaster.near || d > raycaster.far);
  };
  // clip the local ray to the (padded) grid box, then 3D-DDA through the cells
  const o = lr.origin, dv = lr.direction; let tmin = 0, tmax = Infinity;
  const padB = 0.02 * Math.min(G.sx, G.sy, G.sz);
  const lo = [G.x0 - padB, G.y0 - padB, G.z0 - padB], hi = [G.x1 + padB, G.y1 + padB, G.z1 + padB], O = [o.x, o.y, o.z], D = [dv.x, dv.y, dv.z];
  for (let k = 0; k < 3; k++) {
    if (Math.abs(D[k]) < 1e-15) { if (O[k] < lo[k] || O[k] > hi[k]) return false; continue; }
    let ta = (lo[k] - O[k]) / D[k], tb = (hi[k] - O[k]) / D[k]; if (ta > tb) { const s = ta; ta = tb; tb = s; }
    if (ta > tmin) tmin = ta; if (tb < tmax) tmax = tb; if (tmin > tmax) return false;
  }
  const S = [G.sx, G.sy, G.sz], N = [G.nx, G.ny, G.nz], B0 = [G.x0, G.y0, G.z0];
  const cell = [0, 0, 0], step = [0, 0, 0], tNext = [0, 0, 0], tDelta = [0, 0, 0];
  for (let k = 0; k < 3; k++) {
    const p = O[k] + D[k] * tmin; let c = Math.floor((p - B0[k]) / S[k]); c = c < 0 ? 0 : c >= N[k] ? N[k] - 1 : c; cell[k] = c;
    if (D[k] > 0) { step[k] = 1; tNext[k] = (B0[k] + (c + 1) * S[k] - O[k]) / D[k]; tDelta[k] = S[k] / D[k]; }
    else if (D[k] < 0) { step[k] = -1; tNext[k] = (B0[k] + c * S[k] - O[k]) / D[k]; tDelta[k] = -S[k] / D[k]; }
    else { step[k] = 0; tNext[k] = Infinity; tDelta[k] = Infinity; }
  }
  const seen = (T.seen && T.seen.length >= G.nT) ? T.seen : (T.seen = new Uint32Array(Math.max(G.nT, 1024)));
  T.stamp = ((T.stamp || 0) + 1) >>> 0; if (T.stamp === 0) { seen.fill(0); T.stamp = 1; }
  for (let guard = 0; guard < 4 * (G.nx + G.ny + G.nz) + 8; guard++) {
    const ci = cell[0] + G.nx * (cell[1] + G.ny * cell[2]);
    for (let q = G.start[ci], qe = G.start[ci + 1]; q < qe; q++) { const t = G.list[q]; if (seen[t] === T.stamp) continue; seen[t] = T.stamp; if (test(t)) return true; }
    const k = tNext[0] < tNext[1] ? (tNext[0] < tNext[2] ? 0 : 2) : (tNext[1] < tNext[2] ? 1 : 2);
    if (tNext[k] > tmax) break;
    cell[k] += step[k]; if (cell[k] < 0 || cell[k] >= N[k]) break;
    tNext[k] += tDelta[k];
  }
  return false;
}
const _im = {};
/** Raycaster.intersectObjects(objects, true).length > 0, exactly, with early exit */
export function anyHit(THREE, raycaster, objects) {
  if (!_im.ok) Object.assign(_im, { ok: true, m: new THREE.Matrix4(), w: new THREE.Matrix4(), s: new THREE.Sphere() });
  const stack = objects.slice();
  while (stack.length) {
    const o = stack.pop();
    let propagate = true;
    if (o.layers.test(raycaster.layers)) {
      const simple = o.isMesh && !o.isSkinnedMesh && !Array.isArray(o.material) && !o.geometry?.morphAttributes?.position && o.geometry?.attributes?.position && (o.geometry.drawRange.start % 3) === 0;
      if (simple && o.isInstancedMesh) {
        if (o.material !== undefined) {
          if (o.boundingSphere === null) o.computeBoundingSphere();
          _im.s.copy(o.boundingSphere).applyMatrix4(o.matrixWorld);
          if (raycaster.ray.intersectsSphere(_im.s) !== false) {
            for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, _im.m); _im.w.multiplyMatrices(o.matrixWorld, _im.m); if (meshAnyHit(THREE, o, _im.w, raycaster)) return true; }
          }
        }
      } else if (simple) {
        if (meshAnyHit(THREE, o, o.matrixWorld, raycaster)) return true;
      } else {
        const out = []; const res = o.raycast(raycaster, out); if (res === false) propagate = false; if (out.length) return true;
      }
    }
    if (propagate) for (const ch of o.children) stack.push(ch);
  }
  return false;
}
