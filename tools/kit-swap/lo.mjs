// kit_swap --make-lo: locked-port low units (straight_<p>[_B]_lo) derived from the installed Tripo full units.
// Section loft with feature-aware stations; the two port rings are the full unit's own port CORNER vertices, so the
// port outline is unchanged (collinear port vertices carry no outline information and are dropped; every remaining
// port vertex is an original port vertex). Silhouette-scored search over body-ring size × extra stations.
import * as G from './geom.mjs';

const area2 = (P) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const ccw = (P) => (area2(P) < 0 ? P.slice().reverse() : P);
export function segDist(p, a, b) { const abx = b[0] - a[0], aby = b[1] - a[1]; const l2 = abx * abx + aby * aby || 1e-12; const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * abx + (p[1] - a[1]) * aby) / l2)); return Math.hypot(p[0] - a[0] - t * abx, p[1] - a[1] - t * aby); }
export function polyDist(p, P) { let m = Infinity; for (let i = 0; i < P.length; i++) m = Math.min(m, segDist(p, P[i], P[(i + 1) % P.length])); return m; }
/** symmetric Hausdorff distance between two closed polylines (vertices of each against the other's edges) */
export function hausdorff(P, Q) { let m = 0; for (const p of P) m = Math.max(m, polyDist(p, Q)); for (const q of Q) m = Math.max(m, polyDist(q, P)); return m; }
/** feature-preserving vertex subset of a closed polygon: drop the vertex whose removal adds the least Hausdorff error
 * (notches / corners survive) until K remain or the next removal would exceed eps */
export function simplifyRing(P, { K = 0, eps = Infinity } = {}) {
  const keep = P.map((_, i) => i);
  const errIfRemoved = (k) => { const n = keep.length; const i0 = keep[(k - 1 + n) % n], i1 = keep[(k + 1) % n]; const a = P[i0], c = P[i1]; let m = 0; for (let j = (i0 + 1) % P.length; j !== i1; j = (j + 1) % P.length) m = Math.max(m, segDist(P[j], a, c)); return m; };
  while (keep.length > Math.max(3, K)) { let best = -1, be = Infinity; for (let k = 0; k < keep.length; k++) { const e = errIfRemoved(k); if (e < be) { be = e; best = k; } } if (be > eps) break; keep.splice(best, 1); }
  return keep;
}
export function earClip(P) { // simple polygon → triangles, CCW in (u,v)
  let V = P.map((_, i) => i); if (area2(P) < 0) V.reverse();
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const inTri = (p, a, b, c) => cross(a, b, p) >= -1e-12 && cross(b, c, p) >= -1e-12 && cross(c, a, p) >= -1e-12;
  const T = []; let guard = 0;
  while (V.length > 3 && guard++ < 100000) {
    let clipped = false;
    for (let k = 0; k < V.length; k++) {
      const i0 = V[(k - 1 + V.length) % V.length], i1 = V[k], i2 = V[(k + 1) % V.length]; const a = P[i0], b = P[i1], c = P[i2];
      if (cross(a, b, c) <= 1e-12) continue; let ok = true;
      for (const j of V) { if (j === i0 || j === i1 || j === i2) continue; if (inTri(P[j], a, b, c)) { ok = false; break; } }
      if (!ok) continue; T.push([i0, i1, i2]); V.splice(k, 1); clipped = true; break;
    }
    if (!clipped) { for (let k = 1; k + 1 < V.length; k++) T.push([V[0], V[k], V[k + 1]]); V = []; break; }
  }
  if (V.length === 3) T.push([V[0], V[1], V[2]]);
  return T;
}
/** end-plane rings of a closed welded mesh: per end { X, cap:Set(face), loops:[ordered vertex ids] } */
export function endRings(w, L, tolRel = 1e-4) {
  const on = (v, X) => Math.abs(w.pos[v * 3] - X) <= L * tolRel; const res = [];
  for (const X of [0, L]) {
    const cap = new Set(); for (let t = 0; t < w.idx.length; t += 3) if (on(w.idx[t], X) && on(w.idx[t + 1], X) && on(w.idx[t + 2], X)) cap.add(t / 3);
    const cnt = new Map(), E = new Map();
    for (let t = 0; t < w.idx.length; t += 3) { if (cap.has(t / 3)) continue; for (let k = 0; k < 3; k++) { const a = w.idx[t + k], b = w.idx[t + (k + 1) % 3]; if (on(a, X) && on(b, X)) { const key = a < b ? a + '_' + b : b + '_' + a; cnt.set(key, (cnt.get(key) || 0) + 1); E.set(key, [a, b]); } } }
    const adj = new Map(); for (const [k, [a, b]] of E) { if (cnt.get(k) !== 1) continue; (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); }
    const seen = new Set(), loops = [];
    for (const s of adj.keys()) { if (seen.has(s)) continue; const lp = [s]; seen.add(s); let prev = -1, cur = s; for (;;) { const nx = (adj.get(cur) || []).find((v) => v !== prev && !seen.has(v)); if (nx == null) break; lp.push(nx); seen.add(nx); prev = cur; cur = nx; } loops.push(lp); }
    loops.sort((p, q) => q.length - p.length); res.push({ X, cap, loops });
  }
  return res;
}
/** cross-section loops at x = X (largest |area| first) */
export function section(w, X) {
  const p = w.pos, ix = w.idx; const pts = new Map(); const segs = [];
  const key = (a, b) => (a < b ? a + '_' + b : b + '_' + a);
  const pt = (a, b) => { const k = key(a, b); if (!pts.has(k)) { const xa = p[a * 3], xb = p[b * 3]; const t = (X - xa) / (xb - xa); pts.set(k, [p[a * 3 + 1] + t * (p[b * 3 + 1] - p[a * 3 + 1]), p[a * 3 + 2] + t * (p[b * 3 + 2] - p[a * 3 + 2])]); } return k; };
  for (let t = 0; t < ix.length; t += 3) { const f = [ix[t], ix[t + 1], ix[t + 2]]; const s = f.map((v) => p[v * 3] - X > 0); if (s[0] === s[1] && s[1] === s[2]) continue; const cut = []; for (let k = 0; k < 3; k++) if (s[k] !== s[(k + 1) % 3]) cut.push(pt(f[k], f[(k + 1) % 3])); if (cut.length === 2 && cut[0] !== cut[1]) segs.push(cut); }
  const adj = new Map(); for (const [a, b] of segs) { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); }
  const seen = new Set(), loops = [];
  for (const s of adj.keys()) { if (seen.has(s)) continue; const lp = [s]; seen.add(s); let prev = null, cur = s; for (;;) { const nx = adj.get(cur).find((v) => v !== prev && !seen.has(v)); if (nx == null) break; lp.push(nx); seen.add(nx); prev = cur; cur = nx; } if (lp.length >= 3) loops.push(lp.map((k) => pts.get(k))); }
  return loops.map((P) => { const o = []; for (const q of P) { const l = o[o.length - 1]; if (!l || Math.hypot(q[0] - l[0], q[1] - l[1]) > 1e-7) o.push(q); } return o; }).filter((P) => P.length >= 3).sort((A, B) => Math.abs(area2(B)) - Math.abs(area2(A)));
}
/** silhouette envelope (y/z extents, normalised by a/b) along x */
export function profiles(w, L, u, n = 320) { const xs = [], ext = []; for (let i = 0; i <= n; i++) { const X = L * (0.0015 + 0.997 * i / n); let e = [Infinity, -Infinity, Infinity, -Infinity]; for (const P of section(w, X)) for (const q of P) e = [Math.min(e[0], q[0]), Math.max(e[1], q[0]), Math.min(e[2], q[1]), Math.max(e[3], q[1])]; xs.push(X); ext.push([e[0] / u.a, e[1] / u.a, e[2] / u.b, e[3] / u.b]); } return { xs, ext }; }
function extAt(prof, x) { let i = 0; while (i < prof.xs.length - 2 && prof.xs[i + 1] < x) i++; const t = Math.max(0, Math.min(1, (x - prof.xs[i]) / (prof.xs[i + 1] - prof.xs[i]))); return prof.ext[i].map((v, c) => v + t * (prof.ext[i + 1][c] - v)); }
/** stations: `minSlabs` uniform slabs (bendability: max gap L/minSlabs), then `extra` greedy inserts where the linear
 * interpolation of the silhouette envelope is worst (keeps notches / steps / collars) */
export function stations(prof, L, minSlabs, extra) {
  const st = Array.from({ length: minSlabs + 1 }, (_, i) => (L * i) / minSlabs);
  const errAt = (S) => { let worst = 0, wx = null; for (let i = 0; i < prof.xs.length; i++) { const x = prof.xs[i]; if (S.some((s) => Math.abs(s - x) < L * 0.004)) continue; let k = 0; while (k < S.length - 2 && S[k + 1] < x) k++; const e0 = extAt(prof, S[k]), e1 = extAt(prof, S[k + 1]); const t = (x - S[k]) / (S[k + 1] - S[k]); for (let c = 0; c < 4; c++) { const d = Math.abs(e0[c] + t * (e1[c] - e0[c]) - prof.ext[i][c]); if (d > worst) { worst = d; wx = x; } } } return { worst, wx }; };
  for (let k = 0; k < extra; k++) { const { wx } = errAt(st); if (wx == null) break; st.push(wx); st.sort((a, b) => a - b); }
  return { st, err: errAt(st).worst };
}
function align(P, ang0) { let bi = 0, bd = Infinity; P.forEach((q, i) => { let d = Math.abs(Math.atan2(q[1], q[0]) - ang0); d = Math.min(d, 2 * Math.PI - d); if (d < bd) { bd = d; bi = i; } }); return [...P.slice(bi), ...P.slice(0, bi)]; }
const arcFr = (P) => { const d = [0]; for (let i = 1; i <= P.length; i++) d.push(d[i - 1] + Math.hypot(P[i % P.length][0] - P[i - 1][0], P[i % P.length][1] - P[i - 1][1])); return d.map((v) => v / d[P.length]); };
export const signedVol = (m) => { let v = 0; const p = m.pos; for (let t = 0; t < m.idx.length; t += 3) { const a = m.idx[t] * 3, b = m.idx[t + 1] * 3, c = m.idx[t + 2] * 3; v += (p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c])) / 6; } return v; };

/** one low unit: rings at the stations (ports = exact corner rings), stitched by arc length, ear-clipped caps */
export function secLoft(g, u, { minSlabs = 8, extra = 0, Kbody = 16, crease = 35 } = {}) {
  const L = u.L; const w = G.weld({ pos: g.pos, idx: g.idx }); const E = endRings(w, L); const warn = [];
  const ports = E.map((e) => { if (e.loops.length !== 1) throw new Error(`end x=${e.X.toFixed(3)}: ${e.loops.length} port loops (need exactly 1 closed port ring)`); const R = e.loops[0].map((v) => [w.pos[v * 3 + 1], w.pos[v * 3 + 2]]); const keep = simplifyRing(R.map(([y, z]) => [y / u.a, z / u.b]), { eps: 1e-6 }); return { full: R, ring: e.loops[0].length, poly: ccw(keep.map((i) => R[i])) }; });
  const prof = profiles(w, L, u); const { st, err } = stations(prof, L, minSlabs, extra);
  const rings = st.map((x, i) => {
    if (i === 0) return ports[0].poly; if (i === st.length - 1) return ports[1].poly;
    const S = section(w, x); if (!S.length) throw new Error('empty section at x=' + x);
    if (S.length > 1 && Math.abs(area2(S[1])) > 0.05 * Math.abs(area2(S[0]))) warn.push(`x=${x.toFixed(3)}: ${S.length} section loops (2nd ${(100 * Math.abs(area2(S[1])) / Math.abs(area2(S[0]))).toFixed(0)} % area) — kept the largest`);
    const P = ccw(S[0]); const keep = simplifyRing(P.map(([y, z]) => [y / u.a, z / u.b]), { K: Kbody }); return keep.map((k) => P[k]);
  });
  const ang0 = Math.atan2(ports[0].poly[0][1], ports[0].poly[0][0]); const R = rings.map((P) => align(P, ang0));
  const pos = [], start = []; R.forEach((P, i) => { start.push(pos.length / 3); for (const [y, z] of P) pos.push(st[i], y, z); });
  const idx = [];
  for (let i = 0; i + 1 < R.length; i++) { const A = R[i], B = R[i + 1], fa = arcFr(A), fb = arcFr(B); let ia = 0, ib = 0; const sa = start[i], sb = start[i + 1];
    while (ia < A.length || ib < B.length) { const advA = ib >= B.length || (ia < A.length && fa[ia + 1] <= fb[ib + 1]); const a0 = sa + (ia % A.length), b0 = sb + (ib % B.length);
      if (advA) { idx.push(a0, sa + ((ia + 1) % A.length), b0); ia++; } else { idx.push(a0, sb + ((ib + 1) % B.length), b0); ib++; } } }
  for (const k of [0, R.length - 1]) { const s = start[k]; for (const [p, q, r] of earClip(R[k])) { if (k === 0) idx.push(s + p, s + r, s + q); else idx.push(s + p, s + q, s + r); } }
  const m = { pos: Float32Array.from(pos), idx: Uint32Array.from(idx) };
  const v0 = signedVol(w); if (Math.sign(signedVol(m)) !== Math.sign(v0)) for (let t = 0; t < m.idx.length; t += 3) { const q = m.idx[t + 1]; m.idx[t + 1] = m.idx[t + 2]; m.idx[t + 2] = q; }
  const out = G.creasedNormals(m, crease);
  const nrm = (P) => P.map(([y, z]) => [y / u.a, z / u.b]);
  const portDev = [hausdorff(nrm(ports[0].full), nrm(R[0])), hausdorff(nrm(ports[1].full), nrm(R[R.length - 1]))];
  return { g: out, tris: G.triCount(out), stations: st, profErr: err, K: R.map((P) => P.length), portRing: ports.map((p) => p.ring), portCorners: ports.map((p) => p.poly.length), portDev, vol: [v0, signedVol(out)], seg: G.segStats(out, L), warn };
}

// ---------- silhouette scoring (software raster, black silhouettes) ----------
function raster(m, proj, box, W, H) {
  const img = new Uint8Array(W * H); const P = []; for (let i = 0; i < m.pos.length; i += 3) P.push(proj(m.pos[i], m.pos[i + 1], m.pos[i + 2]));
  const sx = (W - 1) / (box[1] - box[0]), sy = (H - 1) / (box[3] - box[2]);
  for (let t = 0; t < m.idx.length; t += 3) {
    const a = P[m.idx[t]], b = P[m.idx[t + 1]], c = P[m.idx[t + 2]];
    const A = [(a[0] - box[0]) * sx, (a[1] - box[2]) * sy], B = [(b[0] - box[0]) * sx, (b[1] - box[2]) * sy], C = [(c[0] - box[0]) * sx, (c[1] - box[2]) * sy];
    const d = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(d) < 1e-12) continue;
    const x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], C[0]))), y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(A[1], B[1], C[1])));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const w0 = ((B[0] - x) * (C[1] - y) - (B[1] - y) * (C[0] - x)) / d, w1 = ((C[0] - x) * (A[1] - y) - (C[1] - y) * (A[0] - x)) / d; if (w0 >= -1e-9 && w1 >= -1e-9 && 1 - w0 - w1 >= -1e-9) img[y * W + x] = 1; }
  }
  return img;
}
export function bend(m, L, a, b, deg, plane) { // kitbash bendModule on an arc of length L, constant section
  const Th = deg * Math.PI / 180, R = L / Th; const out = new Float32Array(m.pos.length);
  for (let i = 0; i < m.pos.length; i += 3) { const u = Math.min(1, Math.max(0, m.pos[i] / L)), yn = m.pos[i + 1] / a, zn = m.pos[i + 2] / b; const t = Th * u, c = Math.cos(t), s = Math.sin(t);
    const [P, U, B] = plane === 'U' ? [[R * s, R * (1 - c), 0], [-s, c, 0], [0, 0, 1]] : [[R * s, 0, R * (1 - c)], [0, 1, 0], [-s, 0, c]];
    for (let k = 0; k < 3; k++) out[i + k] = P[k] + U[k] * yn * a + B[k] * zn * b; }
  return { pos: out, idx: m.idx };
}
const rot = (ax, deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return ax === 'x' ? (x, y, z) => [x, c * y - s * z, s * y + c * z] : (x, y, z) => [c * x + s * z, y, -s * x + c * z]; };
export const VIEWS = { side: (x, y) => [x, y], top: (x, y, z) => [x, z], end: (x, y, z) => [z, y], obl1: (x, y, z) => rot('x', 35)(x, y, z).slice(0, 2), obl2: (x, y, z) => rot('x', 25)(...rot('y', 35)(x, y, z)).slice(0, 2), endobl: (x, y, z) => rot('x', 20)(...rot('y', 60)(x, y, z)).slice(0, 2) };
export function silIoU(ref, test, views = VIEWS, W = 480) {
  const out = {};
  for (const [k, f] of Object.entries(views)) {
    let box = [Infinity, -Infinity, Infinity, -Infinity]; for (const m of [ref, test]) for (let i = 0; i < m.pos.length; i += 3) { const [uu, vv] = f(m.pos[i], m.pos[i + 1], m.pos[i + 2]); box = [Math.min(box[0], uu), Math.max(box[1], uu), Math.min(box[2], vv), Math.max(box[3], vv)]; }
    const pad = 0.02 * Math.max(box[1] - box[0], box[3] - box[2]); box = [box[0] - pad, box[1] + pad, box[2] - pad, box[3] + pad];
    const H = Math.max(16, Math.round(W * (box[3] - box[2]) / (box[1] - box[0]))); const A = raster(ref, f, box, W, H), B = raster(test, f, box, W, H);
    let i = 0, n = 0; for (let q = 0; q < A.length; q++) { if (A[q] && B[q]) i++; if (A[q] || B[q]) n++; } out[k] = n ? i / n : 1;
  }
  return out;
}
/** black-silhouette IoU vs the full unit: 6 straight views + 120° bends toward U and B */
export function silScore(full, lo, u) {
  const s = silIoU(full, lo);
  const bU = silIoU(bend(full, u.L, u.a, u.b, 120, 'U'), bend(lo, u.L, u.a, u.b, 120, 'U'), { side: VIEWS.side });
  const bB = silIoU(bend(full, u.L, u.a, u.b, 120, 'B'), bend(lo, u.L, u.a, u.b, 120, 'B'), { top: VIEWS.top });
  const all = { ...s, bentU_side: bU.side, bentB_top: bB.top }; const v = Object.values(all);
  return { ...Object.fromEntries(Object.entries(all).map(([k, x]) => [k, +x.toFixed(4)])), min: +Math.min(...v).toFixed(4), mean: +(v.reduce((p, q) => p + q, 0) / v.length).toFixed(4) };
}
/** search body-ring size × extra stations inside [minTris, maxTris]; best = max (min IoU + mean IoU) */
export function makeLo(g, u, { minTris = 300, maxTris = 450, minSlabs = 8, crease = 35 } = {}) {
  const full = G.weld({ pos: g.pos, idx: g.idx }); let best = null; const tried = [];
  for (const Kbody of [12, 14, 16, 18, 20, 24, 28]) for (const extra of [0, 1, 2, 3, 4, 5, 6, 8]) {
    let r; try { r = secLoft(g, u, { minSlabs, extra, Kbody, crease }); } catch (e) { tried.push({ Kbody, extra, err: e.message }); continue; }
    if (r.tris < minTris || r.tris > maxTris) continue;
    r.sil = silScore(full, r.g, u); r.Kbody = Kbody; r.extra = extra; tried.push({ Kbody, extra, tris: r.tris, min: r.sil.min, mean: r.sil.mean });
    if (!best || r.sil.min + r.sil.mean > best.sil.min + best.sil.mean) best = r;
  }
  if (!best) throw new Error(`no low unit within ${minTris}-${maxTris} tris (tried ${tried.length})`);
  best.tried = tried; return best;
}
