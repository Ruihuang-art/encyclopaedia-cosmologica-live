// Kit modules (modules.glb mod_<band|deck>_<A|B>) rebuilt from the installed Tripo GLYPHSEG units:
// alternating A-B-A… chain along x (each unit at its own length), internal port caps dropped and the ports welded,
// optional 90° roll about x (deck: unit section is ~square, module section is a thin plate), then fit to the
// ORIGINAL module bbox / pivot by the caller.
import * as G from './geom.mjs';
import * as LO from './lo.mjs';

const ENDTOL = 1e-4;
/** nearest point on a closed 2D polyline */
function snapTo(p, P) {
  let best = null, bd = Infinity;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]; const abx = b[0] - a[0], aby = b[1] - a[1]; const l2 = abx * abx + aby * aby || 1e-18;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * abx + (p[1] - a[1]) * aby) / l2)); const q = [a[0] + t * abx, a[1] + t * aby]; const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d < bd) { bd = d; best = q; }
  }
  return { q: best, d: bd };
}

/**
 * units: { A: {g,u}, B: {g,u} } (u = manifest entry L/a/b). seq: string like 'ABA'. roll: 0 | 90 (degrees about x).
 * Returns { mesh:{pos,idx}, L, joints:[x], snapMax (section units), seq, roll }.
 */
export function buildChain(units, seq, roll = 0) {
  const ref = units.A.u; const parts = []; let x0 = 0; const joints = []; let snapMax = 0; let prevRing = null;
  for (let k = 0; k < seq.length; k++) {
    const { g, u } = units[seq[k]]; const sy = ref.a / u.a, sz = ref.b / u.b;
    const w = G.weld({ pos: Float32Array.from(g.pos, (v, i) => (i % 3 === 0 ? v : i % 3 === 1 ? v * sy : v * sz)), idx: g.idx });
    const rings = LO.endRings(w, u.L, ENDTOL); const drop = new Set();
    if (k > 0) for (const t of rings[0].cap) drop.add(t);
    if (k < seq.length - 1) for (const t of rings[1].cap) drop.add(t);
    const pos = Float32Array.from(w.pos); for (let i = 0; i < pos.length; i += 3) pos[i] += x0;
    // weld this unit's x=0 port onto the previous unit's x=L outline (snap in the section plane)
    if (k > 0 && prevRing) {
      for (let v = 0; v < pos.length / 3; v++) if (Math.abs(w.pos[v * 3]) <= u.L * ENDTOL) {
        const s = snapTo([pos[v * 3 + 1], pos[v * 3 + 2]], prevRing); snapMax = Math.max(snapMax, s.d / Math.min(ref.a, ref.b));
        pos[v * 3] = x0; pos[v * 3 + 1] = s.q[0]; pos[v * 3 + 2] = s.q[1];
      }
    }
    const idx = []; for (let t = 0; t < w.idx.length / 3; t++) if (!drop.has(t)) idx.push(w.idx[t * 3], w.idx[t * 3 + 1], w.idx[t * 3 + 2]);
    const lp = rings[1].loops[0] || []; prevRing = lp.map((v) => [pos[v * 3 + 1], pos[v * 3 + 2]]);
    for (const v of lp) pos[v * 3] = x0 + u.L; // exact joint plane
    parts.push({ pos, idx }); x0 += u.L; if (k < seq.length - 1) joints.push(x0);
  }
  // concatenate + weld coincident joint vertices
  let nV = 0; const P = [], I = [];
  for (const p of parts) { for (const v of p.pos) P.push(v); for (const i of p.idx) I.push(i + nV); nV += p.pos.length / 3; }
  let mesh = G.weld({ pos: Float32Array.from(P), idx: Uint32Array.from(I) }, 2e-6);
  if (roll) mesh = G.applyMat3(mesh, G.rotAxis('x', roll));
  return { mesh, L: x0, joints, snapMax, seq, roll };
}

/** all alternating chains starting with `first`, 1..maxN units */
export function chainCandidates(first, maxN = 7) { const o = first === 'A' ? 'B' : 'A'; const out = []; for (let n = 1; n <= maxN; n++) out.push(Array.from({ length: n }, (_, i) => (i % 2 ? o : first)).join('')); return out; }

/** per-axis fit scales chain bbox → target bbox, normalised to their geometric mean; aniso = max/min */
export function stretch(size, tsize) {
  const s = [0, 1, 2].map((k) => tsize[k] / size[k]); const gm = Math.cbrt(s[0] * s[1] * s[2]); const rel = s.map((v) => v / gm);
  return { s, rel, aniso: Math.max(...s) / Math.min(...s), xy: s[0] / s[1], xz: s[0] / s[2], yz: s[1] / s[2] };
}
