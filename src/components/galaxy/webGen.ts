import { BY_ID, CELESTIAL_RADIUS, CIVILIZATIONS, VOYAGE_PATH, mulberry32, type Vec3 } from "@/lib/civilizations";

/**
 * 宇宙脉络 v4 — generator.
 * A cellular cosmic web in the manner of Millennium / IllustrisTNG renders:
 *   clusters   Poisson-spaced nodes drawn from a smooth density field that carves real voids,
 *              heavier and closer together toward the core; mass ~ heavy-tailed.
 *   filaments  a relative-neighbourhood graph between clusters (sparse, cell-forming, no
 *              triangulated mesh look), plus extra spokes from the heaviest clusters so they sit
 *              at intersections; gently bowed, thick near clusters and thin mid-span.
 *   walls      a sparse set of very faint second-order strands that hint at sheets between cells.
 *   ties       tributaries into every civilization, braided strands along each voyage leg and
 *              along catalogue links (tagged for the arrival highlight).
 * Growth parameter g = distance from Earth to the nearer end + arc length, so on entry the web is
 * seen to extend outward from Earth along each filament. Everything is deterministic (seeded).
 *
 * Per segment we keep: endpoints, growth parameter (distance-from-Earth wave + arc), density
 * (drives width, colour temperature and dust), two civilization tags (for arrival highlight),
 * a seed and a kind (0 web, 1 route strand, 2 link strand, 3 tributary).
 */

export type WebData = {
  segA: Float32Array;
  segB: Float32Array;
  segGrow: Float32Array; // 2 per seg
  segDens: Float32Array;
  segTag: Float32Array; // 2 per seg
  segSeed: Float32Array;
  segKind: Float32Array;
  segCount: number;
  dustPos: Float32Array;
  dustAttr: Float32Array; // size, dens, grow, seed
  dustCount: number;
  knotPos: Float32Array;
  knotAttr: Float32Array; // size, dens, grow, seed
  knotCount: number;
  hazePos: Float32Array;
  hazeAttr: Float32Array; // scale, dens, grow, alpha
  hazeCount: number;
  maxGrow: number;
};

const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
const len = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
const norm = (a: Vec3): Vec3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function field(p: Vec3, s: number): Vec3 {
  const [x, y, z] = p;
  return [
    Math.sin(y * 0.071 + s) + Math.sin(z * 0.113 + s * 1.7) * 0.6,
    Math.sin(z * 0.067 + s * 2.3) + Math.sin(x * 0.121 + s * 0.9) * 0.6,
    Math.sin(x * 0.083 + s * 3.1) + Math.sin(y * 0.097 + s * 1.3) * 0.6,
  ];
}

function gauss(rng: () => number) {
  const u = Math.max(1e-6, rng());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * rng());
}

export function buildWeb(tier: "low" | "high", seed = 77): WebData {
  const rng = mulberry32(seed);
  const R = CELESTIAL_RADIUS * 0.94;
  const O: Vec3 = [0, 0, 0];
  const EARTH = BY_ID.sol?.position ?? O;
  const step = tier === "low" ? 1.35 : 0.9;
  const nodeTarget = tier === "low" ? 190 : 330;
  const dustBudget = tier === "low" ? 14000 : 42000;

  const A: number[] = [];
  const B: number[] = [];
  const G: number[] = [];
  const D: number[] = [];
  const T: number[] = [];
  const S: number[] = [];
  const K: number[] = [];
  type Sm = { p: Vec3; g: number; dens: number };
  const samples: Sm[] = [];
  const gOf = (p: Vec3) => len(sub(p, EARTH));

  const seg = (a: Vec3, b: Vec3, gA: number, gB: number, dens: number, tagA: number, tagB: number, kind: number, sd: number) => {
    A.push(a[0], a[1], a[2]);
    B.push(b[0], b[1], b[2]);
    G.push(gA, gB);
    D.push(dens);
    T.push(tagA, tagB);
    S.push(sd);
    K.push(kind);
  };

  // ---- clusters ---------------------------------------------------------------------------
  // smooth large-scale density: positive = overdense sheets/filaments, negative = voids
  const rho = (p: Vec3) => {
    const f1 = field(p, 1.7);
    const f2 = field(mul(p, 2.1), 4.2);
    const v = (f1[0] * f1[1] + f1[1] * f1[2] + f1[2] * f1[0]) * 0.35 + (f2[0] + f2[1] + f2[2]) * 0.12;
    return v + 0.55 * Math.exp(-(len(p) ** 2) / (30 * 30));
  };
  type Node = { p: Vec3; m: number; deg: number };
  const nodes: Node[] = [
    { p: O, m: 1, deg: 0 },
    { p: EARTH, m: 0.72, deg: 0 },
  ];
  for (let tries = 0; tries < 60000 && nodes.length < nodeTarget; tries++) {
    const u = Math.cbrt(rng());
    const d = norm([gauss(rng), gauss(rng), gauss(rng)]);
    const p = mul(d, u * R * 0.97);
    const r = rho(p);
    if (rng() > THREE_SMOOTH(-0.35, 0.55, r) * 0.92 + 0.04) continue;
    const minD = 8.2 - 3.4 * THREE_SMOOTH(0, 0.8, r);
    if (nodes.some((n) => len(sub(n.p, p)) < minD)) continue;
    const m = Math.min(1, 0.12 + 0.55 * THREE_SMOOTH(-0.2, 0.9, r) * (0.5 + rng()) + 0.35 * rng() ** 6);
    nodes.push({ p, m, deg: 0 });
  }

  // ---- filaments: relative-neighbourhood graph (+ spokes from heavy clusters) --------------
  const N = nodes.length;
  const dist = (i: number, j: number) => len(sub(nodes[i]!.p, nodes[j]!.p));
  const near: number[][] = nodes.map((_, i) => {
    const c: number[] = [];
    for (let j = 0; j < N; j++) if (j !== i && dist(i, j) < 24) c.push(j);
    return c.sort((x, y) => dist(i, x) - dist(i, y));
  });
  const edges: [number, number, number][] = [];
  const has = new Set<string>();
  const addEdge = (i: number, j: number, w: number) => {
    const key = i < j ? `${i}|${j}` : `${j}|${i}`;
    if (has.has(key)) return;
    has.add(key);
    edges.push([i, j, w]);
    nodes[i]!.deg++;
    nodes[j]!.deg++;
  };
  for (let i = 0; i < N; i++) {
    for (const j of near[i]!) {
      if (j < i) continue;
      const dij = dist(i, j);
      if (dij > 19) continue;
      let blocked = false;
      for (const k of near[i]!) {
        if (k === j) continue;
        if (dist(i, k) >= dij) break;
        if (dist(j, k) < dij) {
          blocked = true;
          break;
        }
      }
      if (!blocked) addEdge(i, j, 1);
    }
  }
  // heavy clusters sit at intersections: give them extra spokes
  for (let i = 0; i < N; i++) {
    const want = Math.round(nodes[i]!.m * 5) - nodes[i]!.deg;
    let k = 0;
    for (const j of near[i]!) {
      if (k >= want) break;
      if (dist(i, j) > 17) break;
      addEdge(i, j, 1);
      k++;
    }
  }
  // walls: very faint second-order strands between cells
  const walls = tier === "low" ? 0.18 : 0.3;
  for (let i = 0; i < N; i++) {
    if (rng() > walls) continue;
    const c = near[i]!.slice(2, 7);
    const j = c[Math.floor(rng() * c.length)];
    if (j !== undefined && dist(i, j) < 20) addEdge(i, j, 0.35);
  }

  const curve = (a: Vec3, b: Vec3, bend: number, g0: number, dens: (t: number) => number, tagA: number, tagB: number, kind: number) => {
    const m = mul(add(a, b), 0.5);
    const ab = sub(b, a);
    const L = len(ab);
    const side = norm(cross(ab, [rng() - 0.5, rng() - 0.5, rng() - 0.5]));
    const side2 = norm(cross(ab, side));
    const c = add(m, mul(side, L * bend));
    const wob = (rng() - 0.5) * 0.07 * L;
    const n = Math.max(3, Math.ceil(L / (step * 1.1)));
    let prev = a;
    let gPrev = g0;
    const sd = rng();
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const w = Math.sin(t * Math.PI * 2) * wob * Math.sin(t * Math.PI);
      const q: Vec3 = [
        (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0] + side2[0] * w,
        (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1] + side2[1] * w,
        (1 - t) * (1 - t) * a[2] + 2 * (1 - t) * t * c[2] + t * t * b[2] + side2[2] * w,
      ];
      const sl = len(sub(q, prev));
      const dd = dens(t - 0.5 / n);
      // running max of distance-from-Earth: monotone along the strand (it visibly extends) yet bounded
      const g1 = Math.max(gPrev + sl * 0.15, gOf(q));
      seg(prev, q, gPrev, g1, dd, tagA, tagB, kind, sd);
      gPrev = g1;
      if (kind === 0 && i % 3 === 0) samples.push({ p: q, g: g1, dens: dd });
      prev = q;
    }
  };

  for (const [i, j, w] of edges) {
    // orient from the end nearer Earth so the filament visibly extends outward on reveal
    const [a, b] = gOf(nodes[i]!.p) <= gOf(nodes[j]!.p) ? [nodes[i]!, nodes[j]!] : [nodes[j]!, nodes[i]!];
    const base = (0.14 + 0.78 * Math.sqrt(a.m * b.m) * (0.75 + 0.25 * rng())) * w;
    const L = len(sub(a.p, b.p));
    const short = 1 - 0.35 * THREE_SMOOTH(8, 19, L);
    curve(a.p, b.p, (rng() - 0.5) * 0.22, gOf(a.p), (t) => {
      const e = Math.abs(2 * t - 1);
      const end = t < 0.5 ? a.m : b.m;
      return Math.min(1, base * short * (0.62 + 0.38 * e ** 1.6 * (0.5 + end)));
    }, -1, -1, 0);
  }

  // ---- civilizations: tributaries, voyage braids, catalogue links ---------------------------
  const idx = (id: string) => CIVILIZATIONS.findIndex((c) => c.id === id);
  CIVILIZATIONS.forEach((civ, ci) => {
    const nearS = samples
      .map((s) => ({ s, d: len(sub(s.p, civ.position)) }))
      .filter((x) => x.d > 2.5 && x.d < 22)
      .sort((x, y) => x.d - y.d);
    const picked: Sm[] = [];
    for (const x of nearS) {
      if (picked.length >= 4) break;
      if (picked.some((p) => len(sub(p.p, x.s.p)) < 4)) continue;
      picked.push(x.s);
    }
    for (const s of picked) {
      const dn = 0.4 + rng() * 0.16;
      curve(s.p, civ.position, 0.14 + rng() * 0.12, s.g, () => dn, ci, ci, 3);
    }
  });
  for (let i = 0; i < VOYAGE_PATH.length - 1; i++) {
    const a = BY_ID[VOYAGE_PATH[i]!];
    const b = BY_ID[VOYAGE_PATH[i + 1]!];
    if (!a || !b) continue;
    const ia = idx(a.id);
    const ib = idx(b.id);
    for (let k = 0; k < 3; k++) {
      const dn = 0.36 + rng() * 0.1;
      const [p, q] = gOf(a.position) <= gOf(b.position) ? [a.position, b.position] : [b.position, a.position];
      curve(p, q, 0.035 + k * 0.03 + rng() * 0.02, gOf(p), () => dn, ia, ib, 1);
    }
  }
  const seen = new Set<string>();
  for (const c of CIVILIZATIONS) {
    for (const lid of c.links) {
      const key = c.id < lid ? `${c.id}|${lid}` : `${lid}|${c.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const o = BY_ID[lid];
      if (!o) continue;
      const vi = VOYAGE_PATH.indexOf(c.id as never);
      const vj = VOYAGE_PATH.indexOf(lid as never);
      if (vi >= 0 && vj >= 0 && Math.abs(vi - vj) === 1) continue;
      const [p, q] = gOf(c.position) <= gOf(o.position) ? [c.position, o.position] : [o.position, c.position];
      curve(p, q, 0.08 + rng() * 0.1, gOf(p), () => 0.3, idx(c.id), idx(lid), 2);
    }
  }

  const segCount = D.length;

  // ---- dust: galaxies strewn along filaments, clustered at knots ----------------------------
  const knots = nodes.map((n) => ({ p: n.p, size: 0.5 + n.m * 2.8, dens: Math.min(1, 0.2 + n.m * 0.95), g: gOf(n.p) }));
  const dp: number[] = [];
  const da: number[] = [];
  const dust = (p: Vec3, size: number, dens: number, g: number) => {
    if (da.length / 4 >= dustBudget) return;
    dp.push(p[0], p[1], p[2]);
    da.push(size, dens, g, rng());
  };
  for (const k of knots) {
    const n = Math.floor(8 + k.dens * k.dens * 70);
    for (let i = 0; i < n; i++) {
      const r = Math.abs(gauss(rng)) * (0.4 + k.size * 0.42);
      const d = norm([gauss(rng), gauss(rng), gauss(rng)]);
      const p = add(k.p, mul(d, r));
      dust(p, 0.16 + rng() * 0.38 + k.dens * 0.2, Math.min(1, k.dens * (1.1 - r * 0.1)), gOf(p));
    }
  }
  for (let i = 0; i < segCount; i++) {
    const dens = D[i]!;
    const n = Math.floor(dens * 3.4 + rng() * (0.8 + dens * 1.5));
    for (let j = 0; j < n; j++) {
      const t = rng();
      const sg = 0.1 + dens * 0.45;
      const p: Vec3 = [
        A[i * 3]! + (B[i * 3]! - A[i * 3]!) * t + gauss(rng) * sg,
        A[i * 3 + 1]! + (B[i * 3 + 1]! - A[i * 3 + 1]!) * t + gauss(rng) * sg,
        A[i * 3 + 2]! + (B[i * 3 + 2]! - A[i * 3 + 2]!) * t + gauss(rng) * sg,
      ];
      dust(p, 0.08 + rng() * 0.22 + dens * 0.14, dens, G[i * 2]! + (G[i * 2 + 1]! - G[i * 2]!) * t);
    }
  }

  // ---- haze sheets: soft gas around heavy clusters and along the denser filaments -----------
  const hp: number[] = [];
  const ha: number[] = [];
  for (const k of knots) {
    if (k.dens < 0.5) continue;
    hp.push(k.p[0], k.p[1], k.p[2]);
    ha.push(2.4 + k.dens * 6.5 + rng() * 2, k.dens, k.g, 0.05 + k.dens * 0.04);
  }
  for (let i = 0; i < samples.length; i += tier === "low" ? 14 : 8) {
    const s = samples[i]!;
    if (s.dens < 0.4) continue;
    hp.push(s.p[0], s.p[1], s.p[2]);
    ha.push(3.5 + rng() * 4.5, s.dens * 0.8, s.g, 0.03);
  }

  let maxGrow = 0;
  for (const g of G) maxGrow = Math.max(maxGrow, g);

  return {
    segA: new Float32Array(A),
    segB: new Float32Array(B),
    segGrow: new Float32Array(G),
    segDens: new Float32Array(D),
    segTag: new Float32Array(T),
    segSeed: new Float32Array(S),
    segKind: new Float32Array(K),
    segCount,
    dustPos: new Float32Array(dp),
    dustAttr: new Float32Array(da),
    dustCount: da.length / 4,
    knotPos: new Float32Array(knots.flatMap((k) => k.p)),
    knotAttr: new Float32Array(knots.flatMap((k) => [k.size, k.dens, k.g, rng()])),
    knotCount: knots.length,
    hazePos: new Float32Array(hp),
    hazeAttr: new Float32Array(ha),
    hazeCount: ha.length / 4,
    maxGrow,
  };
}

function THREE_SMOOTH(e0: number, e1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}
