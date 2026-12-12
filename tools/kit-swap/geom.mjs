// Geometry ops for kit_swap (plain typed arrays; no three.js on the node side).
// Mesh = { pos: Float32Array (xyz), idx: Uint32Array (tri list) }
import { MeshoptSimplifier } from 'meshoptimizer';

export const triCount = (m) => m.idx.length / 3;

export function bbox(pos) {
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { const v = pos[i + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
  return { min: mn, max: mx, size: [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]] };
}

/** Weld coincident vertices (position only), drop degenerate triangles. tol is relative to bbox diagonal. */
export function weld(m, tolRel = 1e-6) {
  const b = bbox(m.pos);
  const diag = Math.hypot(...b.size) || 1;
  const q = 1 / (diag * tolRel);
  const map = new Map(); const remap = new Uint32Array(m.pos.length / 3);
  const out = [];
  for (let i = 0; i < m.pos.length / 3; i++) {
    const x = m.pos[i * 3], y = m.pos[i * 3 + 1], z = m.pos[i * 3 + 2];
    const key = Math.round(x * q) + ',' + Math.round(y * q) + ',' + Math.round(z * q);
    let j = map.get(key);
    if (j === undefined) { j = out.length / 3; map.set(key, j); out.push(x, y, z); }
    remap[i] = j;
  }
  const idx = [];
  for (let t = 0; t < m.idx.length; t += 3) {
    const a = remap[m.idx[t]], c = remap[m.idx[t + 1]], d = remap[m.idx[t + 2]];
    if (a === c || c === d || a === d) continue;
    idx.push(a, c, d);
  }
  return { pos: Float32Array.from(out), idx: Uint32Array.from(idx) };
}

export function applyMat3(m, R) {
  const p = m.pos; const out = new Float32Array(p.length);
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    out[i] = R[0] * x + R[1] * y + R[2] * z;
    out[i + 1] = R[3] * x + R[4] * y + R[5] * z;
    out[i + 2] = R[6] * x + R[7] * y + R[8] * z;
  }
  // det<0 would flip winding; we only build proper rotations, but stay safe
  const det = R[0] * (R[4] * R[8] - R[5] * R[7]) - R[1] * (R[3] * R[8] - R[5] * R[6]) + R[2] * (R[3] * R[7] - R[4] * R[6]);
  let idx = m.idx;
  if (det < 0) { idx = m.idx.slice(); for (let t = 0; t < idx.length; t += 3) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; } }
  return { pos: out, idx };
}

export const mat3Mul = (A, B) => { const C = new Array(9).fill(0); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) C[r * 3 + c] += A[r * 3 + k] * B[k * 3 + c]; return C; };
export const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export function rotAxis(axis, deg) {
  const r = (deg * Math.PI) / 180, c = Math.round(Math.cos(r) * 1e12) / 1e12, s = Math.round(Math.sin(r) * 1e12) / 1e12;
  if (axis === 'x') return [1, 0, 0, 0, c, -s, 0, s, c];
  if (axis === 'y') return [c, 0, s, 0, 1, 0, -s, 0, c];
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}
/** "y90,x-90" → R = Rx(-90)·Ry(90) (applied left to right, about world axes). */
export function parseRot(spec) {
  let R = I3;
  for (const tok of String(spec).split(',').map((s) => s.trim()).filter(Boolean)) {
    const mm = /^([xyz])(-?\d+(?:\.\d+)?)$/i.exec(tok);
    if (!mm) throw new Error(`bad --rot token "${tok}" (use e.g. y90,x-90)`);
    R = mat3Mul(rotAxis(mm[1].toLowerCase(), +mm[2]), R);
  }
  return R;
}

/** Area-weighted principal axes (rows of returned 3x3, major first, right-handed). */
export function principalAxes(m) {
  const p = m.pos, ix = m.idx; let A = 0; const c = [0, 0, 0]; const C = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  const pts = [];
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, d = ix[t + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2];
    const ar = 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
    const g = [(p[a] + p[b] + p[d]) / 3, (p[a + 1] + p[b + 1] + p[d + 1]) / 3, (p[a + 2] + p[b + 2] + p[d + 2]) / 3];
    pts.push(g, ar); A += ar; for (let k = 0; k < 3; k++) c[k] += g[k] * ar;
  }
  for (let k = 0; k < 3; k++) c[k] /= A || 1;
  for (let i = 0; i < pts.length; i += 2) { const g = pts[i], w = pts[i + 1]; for (let r = 0; r < 3; r++) for (let s = 0; s < 3; s++) C[r * 3 + s] += w * (g[r] - c[r]) * (g[s] - c[s]); }
  // Jacobi eigen
  const V = I3.slice(); const M = C.slice();
  for (let sweep = 0; sweep < 50; sweep++) {
    let off = 0; for (const [r, s] of [[0, 1], [0, 2], [1, 2]]) off += M[r * 3 + s] ** 2; if (off < 1e-20) break;
    for (const [r, s] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(M[r * 3 + s]) < 1e-30) continue;
      const th = 0.5 * Math.atan2(2 * M[r * 3 + s], M[s * 3 + s] - M[r * 3 + r]); const cs = Math.cos(th), sn = Math.sin(th);
      for (let k = 0; k < 3; k++) { const mr = M[k * 3 + r], ms = M[k * 3 + s]; M[k * 3 + r] = cs * mr - sn * ms; M[k * 3 + s] = sn * mr + cs * ms; }
      for (let k = 0; k < 3; k++) { const mr = M[r * 3 + k], ms = M[s * 3 + k]; M[r * 3 + k] = cs * mr - sn * ms; M[s * 3 + k] = sn * mr + cs * ms; }
      for (let k = 0; k < 3; k++) { const vr = V[k * 3 + r], vs = V[k * 3 + s]; V[k * 3 + r] = cs * vr - sn * vs; V[k * 3 + s] = sn * vr + cs * vs; }
    }
  }
  const ev = [0, 1, 2].map((i) => ({ val: M[i * 3 + i], vec: [V[i], V[3 + i], V[6 + i]] })).sort((a, b) => b.val - a.val);
  const e0 = ev[0].vec, e1 = ev[1].vec; const e2 = [e0[1] * e1[2] - e0[2] * e1[1], e0[2] * e1[0] - e0[0] * e1[2], e0[0] * e1[1] - e0[1] * e1[0]];
  return [...e0, ...e1, ...e2];
}

/** Signed axis permutation (proper rotation) that sends source axis `ax` → x, `ay` → y, `az` → z. */
export function permRot(ax, ay, az) {
  const R = new Array(9).fill(0); R[0 * 3 + ax] = 1; R[1 * 3 + ay] = 1; R[2 * 3 + az] = 1;
  const det = R[0] * (R[4] * R[8] - R[5] * R[7]) - R[1] * (R[3] * R[8] - R[5] * R[6]) + R[2] * (R[3] * R[7] - R[4] * R[6]);
  if (det < 0) for (let k = 6; k < 9; k++) R[k] = -R[k];
  return R;
}

/** Exact non-uniform fit of the bbox onto target {min,max}. Returns mesh + scale factors. */
export function fitBox(m, tgt) {
  const b = bbox(m.pos); const s = [0, 1, 2].map((k) => (tgt.max[k] - tgt.min[k]) / (b.size[k] || 1));
  const out = new Float32Array(m.pos.length);
  for (let i = 0; i < out.length; i += 3) for (let k = 0; k < 3; k++) {
    const t = b.size[k] ? (m.pos[i + k] - b.min[k]) / b.size[k] : 0.5;
    // clamp exact end values (avoid 1e-7 overshoot so x stays inside [0,L])
    out[i + k] = t <= 0 ? tgt.min[k] : t >= 1 ? tgt.max[k] : tgt.min[k] + t * (tgt.max[k] - tgt.min[k]);
  }
  return { mesh: { pos: out, idx: m.idx }, scale: s };
}

/** Section profile along x: per bin [ymin,ymax,zmin,zmax] normalised to the bbox (for orientation matching). */
export function profile(m, bins = 32) {
  const b = bbox(m.pos); const P = Array.from({ length: bins }, () => [Infinity, -Infinity, Infinity, -Infinity, 0]);
  const p = m.pos;
  // sample triangle points (vertices + centroids) so sparse meshes still fill bins
  const add = (x, y, z) => {
    const i = Math.min(bins - 1, Math.max(0, Math.floor(((x - b.min[0]) / (b.size[0] || 1)) * bins)));
    const yn = ((y - b.min[1]) / (b.size[1] || 1)) * 2 - 1, zn = ((z - b.min[2]) / (b.size[2] || 1)) * 2 - 1;
    const r = P[i]; if (yn < r[0]) r[0] = yn; if (yn > r[1]) r[1] = yn; if (zn < r[2]) r[2] = zn; if (zn > r[3]) r[3] = zn; r[4]++;
  };
  for (let t = 0; t < m.idx.length; t += 3) {
    const a = m.idx[t] * 3, c = m.idx[t + 1] * 3, d = m.idx[t + 2] * 3;
    for (let k = 0; k <= 4; k++) for (let l = 0; l <= 4 - k; l++) { // barycentric grid
      const u = k / 4, v = l / 4, w = 1 - u - v;
      add(p[a] * w + p[c] * u + p[d] * v, p[a + 1] * w + p[c + 1] * u + p[d + 1] * v, p[a + 2] * w + p[c + 2] * u + p[d + 2] * v);
    }
  }
  // fill empty bins from neighbours
  for (let i = 0; i < bins; i++) if (!P[i][4]) { const j = P.findIndex((r) => r[4]); if (j >= 0) P[i] = P[j].slice(); }
  return P;
}
export function profileDist(A, B) {
  let s = 0; for (let i = 0; i < A.length; i++) for (let k = 0; k < 4; k++) s += Math.abs(A[i][k] - B[i][k]); return s / (A.length * 4);
}

/** Segmentation stats along x (bending quality). */
export function segStats(m, L) {
  const p = m.pos, ix = m.idx; let maxDx = 0; const xs = new Set();
  for (let i = 0; i < p.length; i += 3) xs.add(Math.round((p[i] / L) * 1000));
  for (let t = 0; t < ix.length; t += 3) for (let e = 0; e < 3; e++) {
    const d = Math.abs(p[ix[t + e] * 3] - p[ix[t + (e + 1) % 3] * 3]); if (d > maxDx) maxDx = d;
  }
  const sorted = [...xs].sort((a, b) => a - b); let gap = 0; for (let i = 1; i < sorted.length; i++) gap = Math.max(gap, sorted[i] - sorted[i - 1]);
  return { maxDxRel: maxDx / L, slices: xs.size, maxGapRel: gap / 1000 };
}

/**
 * Cut every triangle by the planes x = k·L/n (k=1..n-1) so no edge spans more than L/n along x.
 * Shared cut points are welded by (edge, plane) key → watertight input stays watertight.
 */
export function sliceAlongX(m, L, n) {
  const step = L / n;
  let pos = Array.from(m.pos); let tris = [];
  for (let t = 0; t < m.idx.length; t += 3) tris.push([m.idx[t], m.idx[t + 1], m.idx[t + 2]]);
  const cutCache = new Map();
  const cutPoint = (a, b, X) => {
    const key = (a < b ? a + '_' + b : b + '_' + a) + '@' + X;
    let j = cutCache.get(key); if (j !== undefined) return j;
    const xa = pos[a * 3], xb = pos[b * 3]; const t = (X - xa) / (xb - xa);
    j = pos.length / 3; pos.push(X, pos[a * 3 + 1] + t * (pos[b * 3 + 1] - pos[a * 3 + 1]), pos[a * 3 + 2] + t * (pos[b * 3 + 2] - pos[a * 3 + 2]));
    cutCache.set(key, j); return j;
  };
  for (let k = 1; k < n; k++) {
    const X = k * step; const next = [];
    for (const tri of tris) {
      const s = tri.map((v) => pos[v * 3] - X);
      const eps = step * 1e-6;
      const side = s.map((d) => (d > eps ? 1 : d < -eps ? -1 : 0));
      if (!(side.includes(1) && side.includes(-1))) { next.push(tri); continue; }
      // rotate so that the lone vertex (or the on-plane vertex) is first
      const zeroI = side.indexOf(0);
      if (zeroI >= 0) { // one vertex on plane, other two straddle → split into 2
        const r = [0, 1, 2].map((q) => tri[(zeroI + q) % 3]);
        const c = cutPoint(r[1], r[2], X);
        next.push([r[0], r[1], c], [r[0], c, r[2]]); continue;
      }
      let lone = 0; for (let q = 0; q < 3; q++) if (side[q] !== side[(q + 1) % 3] && side[q] !== side[(q + 2) % 3]) lone = q;
      const r = [0, 1, 2].map((q) => tri[(lone + q) % 3]);
      const c1 = cutPoint(r[0], r[1], X), c2 = cutPoint(r[2], r[0], X);
      next.push([r[0], c1, c2], [c1, r[1], r[2]], [c1, r[2], c2]);
    }
    tris = next;
  }
  return { pos: Float32Array.from(pos), idx: Uint32Array.from(tris.flat()) };
}

export async function simplify(m, maxTris) {
  if (triCount(m) <= maxTris) return { mesh: m, method: 'none' };
  await MeshoptSimplifier.ready;
  const target = maxTris * 3;
  let [idx, err] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.02, []);
  let method = 'simplify';
  if (idx.length > target) { [idx, err] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.08, []); }
  if (idx.length > target) { [idx, err] = MeshoptSimplifier.simplifySloppy(m.idx, m.pos, 3, target, 0.08); method = 'sloppy'; }
  // compact vertices
  const used = new Int32Array(m.pos.length / 3).fill(-1); const pos = [];
  const out = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) { const v = idx[i]; if (used[v] < 0) { used[v] = pos.length / 3; pos.push(m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]); } out[i] = used[v]; }
  return { mesh: { pos: Float32Array.from(pos), idx: out }, method, error: err };
}

/**
 * Creased normals: corners are smoothed only across faces within `creaseDeg` of each other
 * (hard-surface look like the Blender 'harden normals' kit). Returns indexed {pos, nor, idx}.
 */
export function creasedNormals(m, creaseDeg = 35) {
  const p = m.pos, ix = m.idx, nT = ix.length / 3;
  const fn = new Float32Array(nT * 3); // area-weighted face normals
  for (let t = 0; t < nT; t++) {
    const a = ix[t * 3] * 3, b = ix[t * 3 + 1] * 3, c = ix[t * 3 + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    fn[t * 3] = uy * vz - uz * vy; fn[t * 3 + 1] = uz * vx - ux * vz; fn[t * 3 + 2] = ux * vy - uy * vx;
  }
  const nV = p.length / 3; const vf = Array.from({ length: nV }, () => []);
  for (let t = 0; t < nT; t++) for (let e = 0; e < 3; e++) vf[ix[t * 3 + e]].push(t);
  const cosC = Math.cos((creaseDeg * Math.PI) / 180);
  const unit = (t) => { const x = fn[t * 3], y = fn[t * 3 + 1], z = fn[t * 3 + 2]; const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
  const outPos = [], outNor = [], outIdx = new Uint32Array(ix.length); const key = new Map();
  for (let t = 0; t < nT; t++) {
    const ut = unit(t);
    for (let e = 0; e < 3; e++) {
      const v = ix[t * 3 + e]; let nx = 0, ny = 0, nz = 0;
      for (const f of vf[v]) { const uf = unit(f); if (uf[0] * ut[0] + uf[1] * ut[1] + uf[2] * ut[2] >= cosC) { nx += fn[f * 3]; ny += fn[f * 3 + 1]; nz += fn[f * 3 + 2]; } }
      if (Math.hypot(nx, ny, nz) < 1e-20) { // zero-area face (sliver from decimation / x-slicing): unit() is 0 → no face passes the crease test → zero normal, which the page's isDegenerate() rejects (drops the whole bent module). Fall back to all incident faces, then to any non-zero direction.
        for (const f of vf[v]) { nx += fn[f * 3]; ny += fn[f * 3 + 1]; nz += fn[f * 3 + 2]; }
        if (Math.hypot(nx, ny, nz) < 1e-20) { const yy = p[v * 3 + 1], zz = p[v * 3 + 2]; if (Math.hypot(yy, zz) > 1e-12) { nx = 0; ny = yy; nz = zz; } else { nx = 1; ny = 0; nz = 0; } }
      }
      const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      const k = v + ':' + Math.round(nx * 1e3) + ',' + Math.round(ny * 1e3) + ',' + Math.round(nz * 1e3);
      let j = key.get(k);
      if (j === undefined) { j = outPos.length / 3; key.set(k, j); outPos.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); outNor.push(nx, ny, nz); }
      outIdx[t * 3 + e] = j;
    }
  }
  return { pos: Float32Array.from(outPos), nor: Float32Array.from(outNor), idx: outIdx };
}
