// @ts-nocheck — verbatim snapshot of 猪's pc29q-jwst16 (2026-10-07). See civgen/v2/README.md
/**
 * Crop-circle / φ / Fibonacci LAYOUT SKELETON only.
 * Does NOT build final mesh — kitbash grows ribbon/deck/blade volume along these paths.
 * Motifs: orrery, radiate, geodesic, soccer, latlong, cloud (placement grammar from site icons).
 * READABILITY: one MAIN silhouette per star; no nested shell / accessory stacks.
 */
import * as THREE from 'three';

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const V3 = THREE.Vector3;

export const GLYPH_KINDS = ['orrery', 'radiate', 'geodesic', 'soccer', 'latlong', 'cloud'];

export function pickGlyphKind(seed) {
  const x = ((seed ^ 0x51ed270b) >>> 0) / 0xffffffff;
  return GLYPH_KINDS[Math.floor(x * GLYPH_KINDS.length) % GLYPH_KINDS.length];
}

export function isGlyphGesture(id) {
  return typeof id === 'string' && id.startsWith('glyph');
}

export function fibonacciDirs(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = GOLDEN * i;
    out.push(new V3(Math.cos(th) * rad, y, Math.sin(th) * rad).normalize());
  }
  return out;
}

function anyPerp(v) {
  const a = Math.abs(v.x) < 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0);
  return new V3().crossVectors(v, a).normalize();
}

/** Equiangular circle samples (strict n-fold). */
export function circlePts(r, n, y = 0, phase = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = phase + (i / n) * TAU;
    return new V3(Math.cos(a) * r, Math.sin(a) * r, y); // pc12b XY
  });
}

/** Closed polyline from points (for loft). */
export function closeLoop(pts) {
  if (!pts.length) return pts;
  return [...pts, pts[0].clone()];
}

/**
 * Ring layout: { radius, n, phase, y, majEvery, gap? }
 * gap = radians removed (broken ring) — crop-circle incomplete arcs.
 */
export function planRing(radius, n, { phase = 0, y = 0, majEvery = 3, gap = 0 } = {}) {
  const pts = [];
  const span = TAU - gap;
  // pc12b: gap centered on +Z (a=π/2 in XY?); ring lies in XY facing +Z (default cam)
  // Angle a=0 → +X, a=π/2 → +Y. Gap phase=0 opens toward +X; we want open toward camera (+Z),
  // so place ring in XY and open gap around phase that faces viewer after mild F.
  const a0 = phase + gap / 2;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * span;
    // XY plane, normal +Z — camera at +Z looks through aperture (not edge-on XZ slab)
    pts.push(new V3(Math.cos(a) * radius, Math.sin(a) * radius, y));
  }
  return { pts, radius, n, phase, y, majEvery, closed: gap < 1e-4, weight: 'maj' };
}

/** Radial spokes from r0→r1 at n equiangular dirs; majEvery marks major. */
export function planSpokes(r0, r1, n, majEvery = 3, y = 0, phase = 0) {
  const spokes = [];
  for (let k = 0; k < n; k++) {
    const a = phase + (k / n) * TAU;
    const c = Math.cos(a); const s = Math.sin(a); // pc12b: used as XY below
    const maj = k % majEvery === 0;
    const rOut = maj ? r1 : r0 + (r1 - r0) * 0.62;
    spokes.push({
      pts: [new V3(c * r0, s * r0, y), new V3(c * rOut, s * rOut, y)], // pc12b XY
      weight: maj ? 'maj' : 'min',
      maj,
    });
  }
  return spokes;
}

/** Fibonacci spherical spikes: core r0 → tip rMaj/rMin. */
export function planRadiate(n, r0, rMin, rMaj, majEvery = 6) {
  const dirs = fibonacciDirs(n);
  return dirs.map((d, i) => {
    const maj = i % majEvery === 0;
    const r1 = maj ? rMaj : rMin;
    return {
      pts: [d.clone().multiplyScalar(r0), d.clone().multiplyScalar(r1)],
      weight: maj ? 'maj' : 'min',
      maj,
    };
  });
}

/** Log spiral arms (crop-circle spiralSeg). */
export function planSpiral(r0, r1, arms, sweep, n = 28) {
  const armsOut = [];
  for (let k = 0; k < arms; k++) {
    const base = (k / arms) * TAU;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const R = r0 * Math.pow(r1 / r0, u);
      const a = base + u * sweep;
      pts.push(new V3(Math.cos(a) * R, Math.sin(a) * R, 0)); // pc12b XY
    }
    armsOut.push({ pts, weight: k === 0 ? 'maj' : 'min', maj: k === 0 });
  }
  return armsOut;
}

/** Great-arc samples on sphere between two unit dirs (NEVER a chord through the star). */
function greatArcPts(A, B, r, n = 6) {
  const a = A.clone().normalize();
  const b = B.clone().normalize();
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    // slerp
    const dot = Math.max(-1, Math.min(1, a.dot(b)));
    const th = Math.acos(dot);
    let p;
    if (th < 1e-4) p = a.clone();
    else {
      const s = Math.sin(th);
      p = a.clone().multiplyScalar(Math.sin((1 - t) * th) / s)
        .addScaledVector(b, Math.sin(t * th) / s);
    }
    pts.push(p.normalize().multiplyScalar(r));
  }
  return pts;
}

/** Icosa / dodeca edge polylines as loft paths ON the sphere surface.
 *  Straight EdgesGeometry chords cut through the star → phallic spike when lofted.
 *  We only keep SHORT edges and resample each as a great-arc on radius r.
 */
export function planPolyhedronEdges(kind, r, detail = 0) {
  let geo;
  if (kind === 'ico') geo = new THREE.IcosahedronGeometry(r, detail);
  else geo = new THREE.DodecahedronGeometry(r, 0);
  const edges = new THREE.EdgesGeometry(geo, 1);
  const pos = edges.attributes.position.array;
  const seen = new Set();
  const paths = [];
  let pi = 0;
  const maxChord = r * 0.95; // drop near-diametric edges that still look like spines
  for (let i = 0; i < pos.length; i += 6) {
    const A = new V3(pos[i], pos[i + 1], pos[i + 2]);
    const B = new V3(pos[i + 3], pos[i + 4], pos[i + 5]);
    const ka = `${A.x.toFixed(3)},${A.y.toFixed(3)},${A.z.toFixed(3)}`;
    const kb = `${B.x.toFixed(3)},${B.y.toFixed(3)},${B.z.toFixed(3)}`;
    const ek = ka < kb ? ka + '>' + kb : kb + '>' + ka;
    if (seen.has(ek)) continue;
    seen.add(ek);
    const chord = A.distanceTo(B);
    if (chord < 1e-4 || chord > maxChord) continue;
    // Skip edges whose midpoint chord depth digs inside ~0.55R (surface only)
    const mid = A.clone().add(B).multiplyScalar(0.5);
    if (mid.length() < r * 0.62) continue;
    const nSeg = chord > r * 0.55 ? 7 : 5;
    const pts = greatArcPts(A, B, r, nSeg);
    paths.push({ pts, weight: pi % 3 === 0 ? 'maj' : 'sec', maj: pi % 3 === 0 });
    pi++;
  }
  geo.dispose();
  edges.dispose();
  return paths;
}

/** Lat-long meridians (maj every 3) + parallels. */
export function planLatLong(r, mer = 12, par = 6, segs = 24) {
  const paths = [];
  const P = (lat, lon) => new V3(
    r * Math.cos(lat) * Math.cos(lon),
    r * Math.sin(lat),
    r * Math.cos(lat) * Math.sin(lon),
  );
  for (let m = 0; m < mer; m++) {
    const lon = (m / mer) * TAU;
    const maj = m % 3 === 0;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const lat = (i / segs) * Math.PI - Math.PI / 2;
      pts.push(P(lat, lon));
    }
    paths.push({ pts, weight: maj ? 'maj' : 'min', maj });
  }
  for (let q = 1; q < par; q++) {
    const lat = (q / par) * Math.PI - Math.PI / 2;
    const maj = q * 2 === par;
    const pts = [];
    const n = segs * 2;
    for (let i = 0; i <= n; i++) {
      const lon = (i / n) * TAU;
      pts.push(P(lat, lon));
    }
    paths.push({ pts, weight: maj ? 'maj' : 'min', maj, closed: true });
  }
  return paths;
}

/** Sparse cloud: short arcs on fibonacci centers. */
export function planCloudArcs(r, nCirc, shortArc = 0.55) {
  const dirs = fibonacciDirs(nCirc);
  const paths = [];
  for (let i = 0; i < nCirc; i++) {
    if (i % 5 === 0) continue;
    const c = dirs[i].clone().multiplyScalar(r);
    const t = anyPerp(dirs[i]);
    const b = new V3().crossVectors(dirs[i], t).normalize();
    const segs = 8;
    const span = shortArc * (0.7 + 0.3 * ((i * 17) % 10) / 10);
    const pts = [];
    for (let k = 0; k <= segs; k++) {
      const u = (k / segs - 0.5) * span;
      pts.push(
        c.clone()
          .addScaledVector(t, Math.sin(u) * r * 0.22)
          .addScaledVector(b, (Math.cos(u) - 1) * r * 0.08),
      );
    }
    paths.push({ pts, weight: i % 7 === 0 ? 'maj' : 'min', maj: i % 7 === 0 });
  }
  return paths;
}

/**
 * Full motif skeleton for one star radius R.
 * Returns { rings, paths, sockets, axis hint } — no meshes.
 */
export function planGlyphLayout(kind, R, { az0 = 0, perf = false } = {}) {
  // READABILITY: ONE clear MAIN silhouette; no nested shell stacks / accessory clutter.
  // Near-star dynamic rings live elsewhere (kitbash NearStarOrbit) — not here.
  const rings = [];
  const paths = [];
  const F = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.12, az0 * 0.15, 0.06, 'YXZ')); // pc12b: keep XY facing +Z
  const apply = (pts) => pts.map((p) => p.clone().applyMatrix4(F));
  const mapPath = (p) => ({ ...p, pts: apply(p.pts) });

  if (kind === 'orrery') {
    // pc12: open star cavity — ring/torus mass, large arc gaps, no cavity-filling spiral
    const rs = [0.88 * R, 1.02 * R, 1.16 * R, 1.30 * R];
    rs.forEach((r, i) => {
      const gap = 0.55 + i * 0.12; // wide arc openings
      // phase so gap sits on +X (side); camera through face still sees core
      const ring = planRing(r, perf ? 36 : 52, { phase: Math.PI * 0.5 + az0 * 0.2 + i * 0.08, gap, majEvery: 2 });
      rings.push({ ...ring, pts: apply(ring.pts), weight: i < 3 ? 'maj' : 'sec' });
    });
    planSpokes(0.78 * R, rs[rs.length - 1], 2, 1, 0, az0).forEach((s) => paths.push(mapPath({ ...s, weight: 'sec', maj: false })));
    // outer-only thin arc (not through star)
    planSpiral(1.08 * R, 1.22 * R, 1, 0.85, perf ? 12 : 18).forEach((s) => paths.push(mapPath({ ...s, weight: 'sec', maj: false })));
  } else if (kind === 'radiate') {
    const n = perf ? 10 : 12;
    planRadiate(n, 0.62 * R, 0.88 * R, 1.08 * R, 2).forEach((p) => {
      paths.push(mapPath({ ...p, weight: 'maj', maj: true }));
    });
    [0.78, 0.96, 1.12].forEach((k, i) => {
      const ring = planRing(k * R, 40, { phase: az0 + i * 0.15, gap: 0.24 + i * 0.08 });
      rings.push({ ...ring, pts: apply(ring.pts), weight: i < 2 ? 'maj' : 'sec' });
    });
  } else if (kind === 'geodesic') {
    // pc12: tunnel aperture — stronger tilt, large gaps, clear core LOS
    const rs = [0.90 * R, 1.04 * R, 1.18 * R, 1.32 * R];
    rs.forEach((r, i) => {
      // Mild concentric tip around X — depth tunnel while keeping aperture toward +Z
      const tip = 0.08 + i * 0.10;
      const roll = az0 * 0.12 + i * 0.18;
      const gap = 0.55 + i * 0.12;
      const ring = planRing(r, perf ? 36 : 52, { phase: Math.PI * 0.5 + az0 * 0.15 + i * 0.09, gap, majEvery: 2 });
      ring.pts = ring.pts.map((p) => {
        const q = p.clone();
        // tip around X: (y,z) → tunnel depth along Z
        const y = q.y * Math.cos(tip) - q.z * Math.sin(tip);
        const z = q.y * Math.sin(tip) + q.z * Math.cos(tip);
        q.y = y; q.z = z;
        return q.applyAxisAngle(new V3(0, 0, 1), roll).applyMatrix4(F);
      });
      rings.push({ ...ring, weight: i < 3 ? 'maj' : 'sec' });
    });
    planSpokes(0.80 * R, rs[rs.length - 1], 2, 1, 0, az0).forEach((s) => paths.push(mapPath({ ...s, weight: 'sec', maj: false })));
    for (let k = 0; k < 2; k++) {
      const rr = (0.78 + k * 0.16) * R;
      const n = perf ? 22 : 30;
      const a0 = az0 + k * 1.05;
      const span = Math.PI * 1.25;
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const t = a0 + (i / n) * span;
        const elev = Math.sin((i / n) * Math.PI) * 0.24 * R * (k === 0 ? 1 : -0.9);
        pts.push(new V3(Math.cos(t) * rr, Math.sin(t) * rr, elev).applyMatrix4(F)); // pc12b XY
      }
      paths.push({ pts, weight: 'maj', maj: true });
    }
  } else if (kind === 'soccer') {
    const cage = planPolyhedronEdges('dodeca', 0.92 * R, 0);
    cage.slice(0, perf ? 4 : 6).forEach((p, i) => {
      paths.push(mapPath({ ...p, weight: i % 2 === 0 ? 'maj' : 'sec', maj: i % 2 === 0 }));
    });
    for (let k = 0; k < 3; k++) {
      const tilt = 0.24 + k * 0.34;
      const ring = planRing((0.78 + k * 0.14) * R, 44, { phase: az0 + k * 0.22, gap: 0.22 + k * 0.10 });
      ring.pts = ring.pts.map((p) => {
        const q = p.clone();
        const y = q.y * Math.cos(tilt) - q.z * Math.sin(tilt);
        const z = q.y * Math.sin(tilt) + q.z * Math.cos(tilt);
        q.y = y; q.z = z;
        return q.applyAxisAngle(new V3(0, 1, 0), az0 + k * 0.7).applyMatrix4(F);
      });
      rings.push({ ...ring, weight: k < 2 ? 'maj' : 'sec' });
    }
  } else if (kind === 'latlong') {
    planLatLong(0.98 * R, perf ? 6 : 8, 4, perf ? 16 : 24).forEach((p) => paths.push(mapPath(p)));
    for (let i = 0; i < 2; i++) {
      const a = az0 + i * (Math.PI / 2);
      paths.push(mapPath({
        pts: [
          new V3(Math.cos(a) * 0.55 * R, Math.sin(a) * 0.55 * R, 0),
          new V3(Math.cos(a) * 1.12 * R, Math.sin(a) * 1.12 * R, 0),
        ],
        weight: 'maj',
        maj: true,
      }));
    }
    [0.82, 1.00, 1.14].forEach((k, i) => {
      const ring = planRing(k * R, 40, { phase: az0 + i * 0.1, gap: 0.22 + i * 0.08 });
      rings.push({ ...ring, pts: apply(ring.pts), weight: i < 2 ? 'maj' : 'sec' });
    });
  } else {
    planCloudArcs(0.94 * R, perf ? 14 : 22, 0.9).forEach((p) => paths.push(mapPath({ ...p, weight: 'maj', maj: true })));
    [0.84, 1.02, 1.16].forEach((k, i) => {
      const ring = planRing(k * R, 36, { phase: az0 + i * 0.2, gap: 0.30 + i * 0.1 });
      rings.push({ ...ring, pts: apply(ring.pts), weight: i < 2 ? 'maj' : 'sec' });
    });
  }

  const axis = new V3(0, 1, 0).transformDirection(F);
  // Fewer sockets → fewer bead pods + cleaner bridge attach
  const sockets = [];
  for (let i = 0; i < 8; i++) {
    const a = az0 + (i / 8) * TAU;
    const P = new V3(Math.cos(a) * R, Math.sin(a) * R, 0).applyMatrix4(F); // pc12b XY
    sockets.push({ P, N: P.clone().normalize(), T: axis.clone() });
  }
  return {
    kind,
    F,
    axis,
    rings,
    paths,
    sockets,
    ring: { F, axis, radius: R, a0: 0, a1: TAU, closed: true, virtual: true }, // virtual — sockets from layout.sockets only
  };
}

/* pc29d: companion form skeletons -- same ring family as the glyphs (crop-circle gapped arcs, phi radii),
 * curved members only (no spokes / cages / spikes). Local frame: plane XY, normal +Z; kitbash applies the
 * companion's own orientation. upMode: 'flat' (deck width in the ring plane) | 'hoop' (wall band). */
export const COMPANION_FORMS = ['gimbal', 'crescent', 'tunnel', 'spiral', 'saddle'];
export function planCompanionForm(form, R, { phase = 0, k = 0.5, n = 64 } = {}) {
  const PHI_ = (1 + Math.sqrt(5)) / 2; const IP = 1 / PHI_;
  const Z = new V3(0, 0, 1);
  const arc = (r, a0, span, z = null, m = n) => Array.from({ length: m + 1 }, (_, i) => {
    const a = a0 + (i / m) * span; return new V3(Math.cos(a) * r, Math.sin(a) * r, z ? z(a, i / m) : 0); });
  const gapRing = (r, gap, centre, z = null) => arc(r, centre + gap / 2, TAU - gap, z);
  const mem = (pts, r, weight, upMode, nrm = Z, stack = false) => ({ pts, radius: r, weight, maj: weight === 'maj', upMode, nrm: nrm.clone(), stack });
  const out = [];
  if (form === 'gimbal') { // two gapped rings in crossed planes (armillary pair)
    const r1 = 1.12 * R, r2 = r1 * Math.sqrt(IP);
    out.push(mem(gapRing(r1, 0.50 + 0.30 * k, phase), r1, 'maj', 'flat', Z, true));
    const d = new V3(Math.cos(phase + Math.PI / 2), Math.sin(phase + Math.PI / 2), 0);
    const q = new THREE.Quaternion().setFromAxisAngle(d, 0.95 + 0.35 * k);
    out.push(mem(gapRing(r2, 0.85, phase + Math.PI).map((p) => p.applyQuaternion(q)), r2, 'sec', 'hoop', Z.clone().applyQuaternion(q)));
  } else if (form === 'crescent') { // wide C deck + inner wall arc opposite the opening
    const r1 = 1.18 * R, r2 = r1 * Math.pow(IP, 0.4);
    out.push(mem(gapRing(r1, 2.1 + 0.4 * k, phase), r1, 'maj', 'flat', Z, true));
    out.push(mem(arc(r2, phase + Math.PI - 1.2, 2.4), r2, 'sec', 'hoop'));
  } else if (form === 'tunnel') { // two coaxial wall rings offset along the normal, openings staggered
    const r = 1.0 * R, h = R * IP * IP * 0.8;
    out.push(mem(gapRing(r, 0.70, phase, () => h), r, 'maj', 'hoop'));
    out.push(mem(gapRing(r * (1 - 0.04 * k), 0.70, phase + Math.PI, () => -h), r, 'maj', 'hoop'));
  } else if (form === 'spiral') { // gapped ring + one outer log-spiral arm (orrery arm)
    const r1 = 0.92 * R, rA = 1.02 * R, rB = rA * Math.sqrt(PHI_), sweep = Math.PI * (1.25 + 0.4 * k), m = 48;
    out.push(mem(gapRing(r1, 0.80, phase), r1, 'maj', 'flat', Z, true));
    const pts = Array.from({ length: m + 1 }, (_, i) => { const u = i / m; const rr = rA * Math.pow(rB / rA, u); const a = phase + Math.PI + u * sweep;
      return new V3(Math.cos(a) * rr, Math.sin(a) * rr, 0.10 * R * Math.sin(u * Math.PI)); });
    out.push(mem(pts, rA, 'sec', 'flat'));
  } else { // saddle: ONE warped (pringle) stacked deck ring -- the simplest companion
    const r1 = 1.10 * R, amp = 0.18 * R;
    out.push(mem(gapRing(r1, 0.55, phase, (a) => amp * Math.sin(2 * (a - phase) + Math.PI / 2)), r1, 'maj', 'flat', Z, true));
  }
  return { form, members: out };
}

/**
 * Bridge skeleton between two star centers: great-arc + 12 tick marks.
 * Kitbash lofts this with civ language (not hairline tubes).
 */
export function planRitualBridge(A, B, { bow = 0.1, normal = null } = {}) {
  const p0 = A.center.clone();
  const p1 = B.center.clone();
  const mid = new V3().addVectors(p0, p1).multiplyScalar(0.5);
  const span = Math.max(p0.distanceTo(p1), 1e-3);
  const nrm = (normal && normal.clone().normalize()) || new V3(0, 1, 0);
  mid.addScaledVector(nrm, span * bow);
  const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
  const n = 16;
  const pts = Array.from({ length: n + 1 }, (_, i) => curve.getPoint(i / n));
  // READABILITY: 4 maj ticks only (was 12) — bridge spine owns the silhouette
  const ticks = [];
  for (let k = 0; k < 4; k++) {
    const u = (k + 0.5) / 4;
    const P = curve.getPoint(u);
    const tan = curve.getTangent(u).normalize();
    const side = new V3().crossVectors(tan, nrm);
    if (side.lengthSq() < 1e-8) side.copy(anyPerp(tan));
    side.normalize();
    const h = 0.09 * Math.min(A.radius, B.radius);
    ticks.push({
      pts: [P.clone().addScaledVector(side, -h), P.clone().addScaledVector(side, h)],
      weight: 'maj',
      maj: true,
    });
  }
  return { spine: { pts, weight: 'maj', maj: true }, ticks, normal: nrm };
}

// Back-compat stubs (old hairline API) — kitbash no longer calls these for mesh.
export function buildGlyphStructure() {
  throw new Error('buildGlyphStructure removed — use planGlyphLayout + kitbash loft');
}
export function buildRitualBridge() {
  throw new Error('buildRitualBridge removed — use planRitualBridge + kitbash loft');
}
