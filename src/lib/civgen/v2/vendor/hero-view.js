// @ts-nocheck — verbatim snapshot of 猪's pc29q-jwst16 (2026-10-07). See civgen/v2/README.md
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
      const hit = occluders.length ? ray.intersectObjects(occluders, true).length > 0 : false;
      if (!hit) clear++;
    }
    rec.sVis = clear / offs.length;
    rec.score = rec.pre * (rec.sVis >= 1 ? 1 : 0.05 * rec.sVis);
    if (!best || rec.score > best.score) best = rec;
    if (rec.sVis >= 1) break; // best-first: score <= pre, so the first fully clear candidate is optimal
  }
  return { position: best.position.clone(), target: target.clone(), fov, score: best.score, meta: { seed: seed >>> 0, distance: best.dist, distanceCap: distance, cov: best.cov, pick: best.i, az: best.az, el: best.el, sVis: best.sVis, T: best.T, frame: best.frame, frameLegacy: best.frameLegacy, candidates: scored.map(({ position, ...r }) => r), rays: scored.filter((r) => r.sVis != null).length } };
}
