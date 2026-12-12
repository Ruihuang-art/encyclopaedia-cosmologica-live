import { BY_ID, CELESTIAL_RADIUS, CIVILIZATIONS, VOYAGE_PATH, mulberry32, type Vec3 } from "@/lib/civilizations";

/**
 * 宇宙脉络 v5 — neural generator.
 * The web is grown as a nervous system rather than a cosmic-web mesh:
 *   ganglia   hubs of neurons (somas of varied, heavy-tailed size) packed around a giant hub soma;
 *             dense local connectivity (k-nearest synapses inside each ganglion).
 *   dendrites curved, tapering strands; every soma also grows a small arbor of free dendrites that
 *             fork once or twice and thin out to nothing.
 *   axons     long, gently S-curved links between ganglia that split into 2–3 terminal branches
 *             as they reach the target ganglion.
 *   ties      tributaries into every civilization, braided strands along each voyage leg and along
 *             catalogue links (tagged for the arrival highlight) — same roles as v4.
 *   haze      soft coloured gas around ganglia and along the main axons; faint glial dust.
 * Signalling is baked as per-vertex arrival times, so the shader only compares against the clock:
 *   tg  global cascade: Earth's ganglion fires, the impulse runs the shortest-path tree outward
 *       (axons fast, dendrites slow) and every soma flashes as it is reached.
 *   tl  local firing: each ganglion fires on its own period; impulses run outward from its hub.
 * Colour is a hue coordinate on a curated ramp (signal cyan → deep teal → violet → magenta → amber),
 * assigned per ganglion, drifting with radius; the shader adds depth tint and pulse heat.
 * Growth parameter g = running max of distance from Earth (the web is seen to extend outward from
 * Earth on entering). Deterministic (seeded).
 */

export type NeuralData = {
  segA: Float32Array;
  segB: Float32Array;
  segGrow: Float32Array; // gA, gB
  segW: Float32Array; // half width (world) at A, B
  segArc: Float32Array; // arc length along the strand (world) at A, B — anchors the star-dust texture
  segPrev: Float32Array; // polyline point before A (= A at the start): mitred joins for wide rivers
  segNext: Float32Array; // polyline point after B (= B at the end)
  segShell: Float32Array; // packed shell / relative height in the nearest ganglion at A, B (see shellAt)
  segHue: Float32Array; // hue at A, B
  segT: Float32Array; // tgA, tgB, tlA, tlB
  segMisc: Float32Array; // dens, local period, tree (global cascade carrier 0/1), kind
  segAcc: Float32Array; // accent id, accent amount at A, B (secondary colour layer)
  segTag: Float32Array; // civ tags
  segSeed: Float32Array;
  segCount: number;
  somaPos: Float32Array;
  somaAttr: Float32Array; // size, hue, grow, seed
  somaShell: Float32Array;
  somaAcc: Float32Array; // accent id, amount
  somaT: Float32Array; // tg, tl, local period, hubness
  somaCount: number;
  dustPos: Float32Array;
  dustAttr: Float32Array; // size, hue, grow, seed
  dustShell: Float32Array;
  dustAcc: Float32Array; // accent id, amount
  dustCount: number;
  hazePos: Float32Array;
  hazeAttr: Float32Array; // scale, hue, grow, alpha
  hazeShell: Float32Array;
  hazeAcc: Float32Array; // accent id, amount (-1 = cluster hue)
  hazeCount: number;
  maxGrow: number;
  globalPeriod: number;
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
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function gauss(rng: () => number) {
  const u = Math.max(1e-6, rng());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * rng());
}
const randDir = (rng: () => number): Vec3 => norm([gauss(rng), gauss(rng), gauss(rng)]);

/** curated hue anchors on the ramp: cyan 0.03, teal 0.22, violet 0.5, magenta 0.7, amber 0.9 */
const HUES: [number, number][] = [
  [0.03, 0.27],
  [0.2, 0.22],
  [0.48, 0.25],
  [0.68, 0.16],
  [0.9, 0.1],
];
function pickHue(rng: () => number) {
  let r = rng();
  for (const [h, w] of HUES) {
    if (r < w) return h;
    r -= w;
  }
  return HUES[0]![0];
}

/**
 * Secondary colour layer. Accent ids index the shader's ACC table:
 *   0 pale blue-white  1 teal-green  2 violet  3 magenta  4 indigo  5 rose  6 coral  7 pale gold
 *   8 deep blue  9 nebula indigo  10 dusky rose  11 nebula teal   (8–11: nebula tones, unused since the v5.2 veils removal)
 * Each ganglion family lists [accent, weight]; strands pick one (or none) and blend it in by an
 * amount that varies along the strand (tips / mid-span carry more of the accent than the soma end).
 */
const FAMILY: { max: number; acc: [number, number][]; neb: number[] }[] = [
  { max: 0.12, acc: [[1, 0.32], [0, 0.3], [2, 0.18], [4, 0.1], [5, 0.03]], neb: [8, 11, 9] }, // cyan
  { max: 0.35, acc: [[1, 0.3], [0, 0.26], [4, 0.18], [2, 0.12]], neb: [11, 8, 9] }, // teal
  { max: 0.6, acc: [[3, 0.3], [4, 0.3], [5, 0.2], [0, 0.06]], neb: [9, 10, 8] }, // violet
  { max: 0.8, acc: [[5, 0.32], [2, 0.28], [4, 0.2], [7, 0.04]], neb: [10, 9, 8] }, // magenta
  { max: 2, acc: [[6, 0.34], [7, 0.34], [5, 0.18]], neb: [10, 9, 11] }, // amber
];
const famOf = (hue: number) => FAMILY.find((f) => hue < f.max) ?? FAMILY[0]!;

const V_AXON = 21; // world units / s
const V_DEND = 8.5;
export const GLOBAL_PERIOD = 16;

export function buildNeural(tier: "low" | "high", seed = 5): NeuralData {
  const rng = mulberry32(seed);
  const low = tier === "low";
  const R = CELESTIAL_RADIUS * 0.94;
  const EARTH = BY_ID.sol?.position ?? ([0, 0, 0] as Vec3);
  const gOf = (p: Vec3) => len(sub(p, EARTH));

  // ---- ganglia ------------------------------------------------------------------------------
  type Hub = { c: Vec3; m: number; hue: number; period: number; phase: number; members: number[] };
  const hubs: Hub[] = [];
  const hubTarget = low ? 17 : 27;
  hubs.push({ c: EARTH, m: 0.95, hue: 0.06, period: 7.5, phase: 0, members: [] });
  for (let tries = 0; tries < 20000 && hubs.length < hubTarget; tries++) {
    const p = mul(randDir(rng), Math.cbrt(0.04 + rng() * 0.96) * R * 0.9);
    const minD = 17 + 6 * rng();
    if (hubs.some((h) => len(sub(h.c, p)) < minD)) continue;
    // outer ganglia lean violet / magenta, inner ones cyan / teal; amber stays rare
    let hue = pickHue(rng);
    const rr = len(p) / R;
    if (hue < 0.3 && rng() < rr * 0.55) hue = 0.48 + rng() * 0.22;
    hubs.push({ c: p, m: Math.min(1, 0.28 + 0.72 * rng() ** 1.6), hue, period: 5.5 + rng() * 7, phase: rng() * 12, members: [] });
  }

  // ---- neurons ------------------------------------------------------------------------------
  type Neuron = { p: Vec3; size: number; hue: number; hub: number; tg: number; tl: number; hubness: number };
  const ns: Neuron[] = [];
  hubs.forEach((h, hi) => {
    // the giant hub soma
    h.members.push(ns.length);
    ns.push({ p: h.c, size: 1.5 + h.m * 1.2, hue: h.hue, hub: hi, tg: 0, tl: 0, hubness: 1 });
    const n = Math.round((low ? 0.55 : 1) * (9 + 26 * h.m));
    const rad = 4.5 + 7 * h.m;
    for (let i = 0; i < n; i++) {
      const d = randDir(rng);
      const r = rad * Math.pow(rng(), 0.7);
      const p = add(h.c, [d[0] * r, d[1] * r * 0.8, d[2] * r]);
      if (len(p) > R) continue;
      const size = 0.32 + 0.9 * rng() ** 3 + (rng() < 0.08 ? 0.5 : 0);
      const hue = Math.min(0.97, Math.max(0, h.hue + gauss(rng) * 0.05 + (rng() < 0.12 ? 0.18 : 0)));
      h.members.push(ns.length);
      ns.push({ p, size, hue, hub: hi, tg: 0, tl: 0, hubness: 0 });
    }
  });
  const nearestHub = (p: Vec3) => {
    let best = 0;
    let bd = 1e9;
    hubs.forEach((h, i) => {
      const d = len(sub(h.c, p));
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  };
  /** position inside the nearest ganglion, packed into one float (no rng): integer part = radial shell × 256
   *  (0 at the hub soma, 256 at the cluster rim, clamped < 4), fraction = height relative to the hub in [-1, 1]
   *  (sign flipped on odd hubs) — the shader turns it into three hue bands per cluster */
  const shellAt = (p: Vec3) => {
    let b = 9;
    let ry = 0;
    hubs.forEach((h, hi) => {
      const cr = 4.5 + 7 * h.m;
      const d = len(sub(h.c, p)) / cr;
      if (d < b) {
        b = d;
        ry = Math.max(-1, Math.min(1, (p[1] - h.c[1]) / (cr * 0.8))) * (hi % 2 ? -1 : 1);
      }
    });
    return Math.round(Math.min(b, 3.99) * 256) + (ry * 0.5 + 0.5) * 0.98;
  };
  const fieldN = low ? 60 : 250;
  for (let i = 0; i < fieldN; i++) {
    const p = mul(randDir(rng), Math.cbrt(rng()) * R * 0.96);
    const hb = nearestHub(p);
    ns.push({ p, size: 0.25 + 0.5 * rng() ** 2, hue: Math.min(0.97, hubs[hb]!.hue + gauss(rng) * 0.08), hub: -1 - hb, tg: 0, tl: -1, hubness: 0 });
  }

  // ---- connectivity ---------------------------------------------------------------------------
  type Edge = { a: number; b: number; kind: "dend" | "axon"; via?: Vec3[] };
  const edges: Edge[] = [];
  const has = new Set<string>();
  const addEdge = (a: number, b: number, kind: Edge["kind"]) => {
    if (a === b) return false;
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (has.has(key)) return false;
    has.add(key);
    edges.push({ a, b, kind });
    return true;
  };
  const dist = (i: number, j: number) => len(sub(ns[i]!.p, ns[j]!.p));
  for (const h of hubs) {
    const mem = h.members;
    for (const i of mem) {
      const sorted = mem.filter((j) => j !== i).sort((x, y) => dist(i, x) - dist(i, y));
      const k = ns[i]!.hubness ? 7 : 2 + Math.floor(rng() * 2);
      for (let t = 0; t < Math.min(k, sorted.length); t++) addEdge(i, sorted[t]!, "dend");
      if (!ns[i]!.hubness && rng() < 0.45) addEdge(i, mem[0]!, "dend");
    }
  }
  // field neurons wire to their two nearest neighbours
  for (let i = 0; i < ns.length; i++) {
    if (ns[i]!.hub >= 0) continue;
    const c: number[] = [];
    for (let j = 0; j < ns.length; j++) if (j !== i && dist(i, j) < 19) c.push(j);
    c.sort((x, y) => dist(i, x) - dist(i, y));
    for (let t = 0; t < Math.min(low ? 2 : 3, c.length); t++) addEdge(i, c[t]!, "dend");
  }
  // axons: ganglion ↔ ganglion (nearest 2–3 + occasional long-range), forking at the terminal
  const hubPairs = new Set<string>();
  hubs.forEach((h, i) => {
    const order = hubs.map((_, j) => j).filter((j) => j !== i).sort((x, y) => len(sub(hubs[x]!.c, h.c)) - len(sub(hubs[y]!.c, h.c)));
    const want = 2 + (rng() < 0.5 ? 1 : 0);
    const picks = order.slice(0, want);
    if (rng() < 0.4) {
      const far = order.filter((j) => {
        const d = len(sub(hubs[j]!.c, h.c));
        return d > 32 && d < 70;
      });
      const f = far[Math.floor(rng() * far.length)];
      if (f !== undefined) picks.push(f);
    }
    for (const j of picks) {
      const key = i < j ? `${i}|${j}` : `${j}|${i}`;
      if (hubPairs.has(key)) continue;
      hubPairs.add(key);
      addEdge(hubs[i]!.members[0]!, hubs[j]!.members[0]!, "axon");
    }
  });

  // ---- signalling times -----------------------------------------------------------------------
  const adj: { j: number; w: number; e: number }[][] = ns.map(() => []);
  edges.forEach((e, ei) => {
    const d = dist(e.a, e.b) * (e.kind === "axon" ? 1.12 : 1.18);
    const w = d / (e.kind === "axon" ? V_AXON : V_DEND);
    adj[e.a]!.push({ j: e.b, w, e: ei });
    adj[e.b]!.push({ j: e.a, w, e: ei });
  });
  const dijkstra = (src: number, allow: (e: Edge) => boolean) => {
    const D = new Float64Array(ns.length).fill(Infinity);
    const P = new Int32Array(ns.length).fill(-1);
    const done = new Uint8Array(ns.length);
    D[src] = 0;
    for (;;) {
      let u = -1;
      let best = Infinity;
      for (let i = 0; i < ns.length; i++) if (!done[i] && D[i]! < best) { best = D[i]!; u = i; }
      if (u < 0) break;
      done[u] = 1;
      for (const { j, w, e } of adj[u]!) {
        if (!allow(edges[e]!)) continue;
        if (D[u]! + w < D[j]!) { D[j] = D[u]! + w; P[j] = e; }
      }
    }
    return { D, P };
  };
  const glob = dijkstra(hubs[0]!.members[0]!, () => true);
  const tree = new Uint8Array(edges.length);
  let maxTg = 0;
  ns.forEach((n, i) => {
    n.tg = Number.isFinite(glob.D[i]!) ? glob.D[i]! : -100;
    if (glob.P[i]! >= 0) tree[glob.P[i]!] = 1;
    maxTg = Math.max(maxTg, n.tg);
  });
  hubs.forEach((h) => {
    const set = new Set(h.members);
    const loc = dijkstra(h.members[0]!, (e) => e.kind === "dend" && set.has(e.a) && set.has(e.b));
    for (const i of h.members) ns[i]!.tl = Number.isFinite(loc.D[i]!) ? h.phase + loc.D[i]! : -100;
  });

  // ---- geometry -------------------------------------------------------------------------------
  const A: number[] = [];
  const B: number[] = [];
  const G: number[] = [];
  const W: number[] = [];
  const L: number[] = [];
  const PV: number[] = [];
  const NX: number[] = [];
  const SH: number[] = [];
  const Hh: number[] = [];
  const T: number[] = [];
  const M: number[] = [];
  const TG: number[] = [];
  const S: number[] = [];
  const AC: number[] = [];
  /** accent for the next polyline(s): id (-1 none) and base amount */
  let acc = { id: -1, amt: 0 };
  const pickAcc = (hue: number, chance: number) => {
    const f = famOf(hue);
    if (rng() > chance) return { id: -1, amt: 0 };
    let r = rng() * f.acc.reduce((a, [, w]) => a + w, 0);
    for (const [id, w] of f.acc) {
      if (r < w) return { id, amt: 0.55 + rng() * 0.45 };
      r -= w;
    }
    return { id: f.acc[0]![0], amt: 0.6 };
  };
  const kindCode = { dend: 0, route: 1, link: 2, trib: 3, axon: 4, arbor: 5 } as const;
  type Pt = { p: Vec3; w: number; hue: number; tg: number; tl: number; am?: number };
  const polyline = (pts: Pt[], g0: number, dens: number, period: number, treeF: number, kind: number, tagA: number, tagB: number) => {
    const sd = rng();
    let gPrev = g0;
    let arc = sd * 97.0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]!;
      const b = pts[i]!;
      const g1 = Math.max(gPrev + len(sub(b.p, a.p)) * 0.15, gOf(b.p));
      A.push(...a.p);
      B.push(...b.p);
      G.push(gPrev, g1);
      W.push(a.w, b.w);
      const sl = len(sub(b.p, a.p));
      L.push(arc, arc + sl);
      PV.push(...(i > 1 ? pts[i - 2]!.p : a.p));
      NX.push(...(i < pts.length - 1 ? pts[i + 1]!.p : b.p));
      SH.push(i === 1 ? shellAt(a.p) : SH[SH.length - 1]!, shellAt(b.p));
      arc += sl;
      Hh.push(a.hue, b.hue);
      T.push(a.tg, b.tg, a.tl, b.tl);
      M.push(dens, period, treeF, kind);
      AC.push(acc.id, acc.id >= 0 ? acc.amt * (a.am ?? 1) : 0, acc.id >= 0 ? acc.amt * (b.am ?? 1) : 0);
      TG.push(tagA, tagB);
      S.push(sd);
      gPrev = g1;
    }
  };
  const step = low ? 2.2 : 1.3;
  /** quadratic bow + a little S-wobble, sampled; widths taper by `wAt(t)` */
  const bowed = (a: Vec3, b: Vec3, bend: number, wobble: number) => {
    const ab = sub(b, a);
    const L = len(ab);
    const side = norm(cross(ab, randDir(rng)));
    const side2 = norm(cross(ab, side));
    const c = add(mul(add(a, b), 0.5), mul(side, L * bend));
    const wob = (rng() - 0.5) * wobble * L;
    const n = Math.max(3, Math.ceil(L / step));
    const out: { p: Vec3; t: number }[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const w = Math.sin(t * Math.PI * 2) * wob * Math.sin(t * Math.PI);
      out.push({
        t,
        p: [
          (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0] + side2[0] * w,
          (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1] + side2[1] * w,
          (1 - t) * (1 - t) * a[2] + 2 * (1 - t) * t * c[2] + t * t * b[2] + side2[2] * w,
        ],
      });
    }
    return out;
  };
  const nearEarth = (i: number, j: number) => (gOf(ns[i]!.p) <= gOf(ns[j]!.p) ? [i, j] : [j, i]) as [number, number];
  const somaW = (n: Neuron) => 0.05 + 0.07 * Math.min(1.6, n.size);

  edges.forEach((e, ei) => {
    const [i, j] = nearEarth(e.a, e.b);
    const a = ns[i]!;
    const b = ns[j]!;
    const hubPeriod = a.hub >= 0 ? hubs[a.hub]!.period : 0;
    const local = e.kind === "dend" && a.hub >= 0 && a.hub === b.hub;
    if (e.kind === "dend") {
      // synapse strand: thick at each soma, pinched mid-span; secondary colour peaks mid-span
      acc = pickAcc(a.hue, 0.72);
      const jit = gauss(rng) * 0.025;
      const pts = bowed(a.p, b.p, (rng() - 0.5) * 0.5, 0.12).map(({ p, t }) => ({
        p,
        w: lerp(somaW(a), somaW(b), t) * (0.22 + 0.78 * Math.abs(2 * t - 1) ** 1.5),
        hue: Math.min(0.97, Math.max(0, lerp(a.hue, b.hue, t) + jit)),
        tg: lerp(a.tg, b.tg, t),
        tl: local ? lerp(a.tl, b.tl, t) : -100,
        am: 0.35 + 0.65 * Math.sin(Math.PI * t),
      }));
      polyline(pts, gOf(a.p), local ? 0.55 : 0.45, local ? hubPeriod : 0, tree[ei]!, kindCode.dend, -1, -1);
      return;
    }
    // axon: long S-curve, splitting into terminal branches near the target ganglion
    const target = hubs[b.hub]!;
    acc = pickAcc(b.hue, 0.45);
    const pts = bowed(a.p, b.p, (rng() - 0.5) * 0.3, 0.16);
    const split = 0.78 + rng() * 0.08;
    const trunk = pts.filter((q) => q.t <= split + 1e-6);
    const at = (t: number) => ({ tg: lerp(a.tg, b.tg, t), hue: lerp(a.hue, b.hue, t) });
    polyline(
      trunk.map(({ p, t }) => ({ p, w: 0.07 * (1 - 0.45 * t), hue: at(t).hue, tg: at(t).tg, tl: -100 })),
      gOf(a.p),
      0.85,
      0,
      tree[ei]!,
      kindCode.axon,
      -1,
      -1,
    );
    const from = trunk[trunk.length - 1]!;
    const ends = target.members.slice(1).sort(() => rng() - 0.5).slice(0, low ? 1 : 2);
    ends.unshift(target.members[0]!);
    for (const k of ends) {
      const n = ns[k]!;
      const br = bowed(from.p, n.p, (rng() - 0.5) * 0.6, 0.1).map(({ p, t }) => ({
        p,
        w: lerp(0.04, 0.012 + 0.03 * Math.min(1, n.size), t),
        hue: lerp(at(split).hue, n.hue, t),
        tg: lerp(at(split).tg, Math.max(at(split).tg, n.tg), t),
        tl: -100,
      }));
      polyline(br, gOf(from.p), 0.7, 0, k === target.members[0] ? tree[ei]! : 0, kindCode.axon, -1, -1);
    }
  });

  // free dendrite arbors: every soma grows a few curved, forking, tapering branches
  const arbor = (start: Vec3, dir: Vec3, length: number, w0: number, n: Neuron, depth: number) => {
    const myAcc = depth === 0 ? pickAcc(n.hue, 0.68) : acc;
    const jit = gauss(rng) * 0.03;
    const pts: Pt[] = [{ p: start, w: w0, hue: Math.min(0.97, Math.max(0, n.hue + jit)), tg: n.tg, tl: n.tl, am: depth ? 0.6 : 0.1 }];
    let p = start;
    let d = dir;
    const segs = Math.max(3, Math.round(length / 1.1));
    const stepL = length / segs;
    const forkAt = depth < (low ? 0 : n.size > 0.55 || n.hubness ? 2 : 1) && segs > 2 ? 1 + Math.floor(rng() * (segs - 2)) : -1;
    for (let s = 1; s <= segs; s++) {
      d = norm(add(d, mul(randDir(rng), 0.38)));
      p = add(p, mul(d, stepL));
      const t = s / segs;
      pts.push({ p, am: depth ? 1 : 0.1 + 0.9 * t, w: w0 * (1 - t) ** 1.3 + 0.004, hue: Math.min(0.97, Math.max(0, n.hue + jit + t * 0.05)), tg: n.tg + (t * length) / V_DEND, tl: n.tl >= 0 ? n.tl + (t * length) / V_DEND : -100 });
      if (s === forkAt) {
        acc = myAcc;
        const side = norm(cross(d, randDir(rng)));
        const ang = 0.55 + rng() * 0.5;
        const cd = norm(add(mul(d, Math.cos(ang)), mul(side, Math.sin(ang))));
        arbor(p, cd, length * (1 - t) * (0.6 + rng() * 0.3), w0 * (1 - t) * 0.8, { ...n, tg: n.tg + (t * length) / V_DEND, tl: n.tl >= 0 ? n.tl + (t * length) / V_DEND : -100 }, depth + 1);
      }
    }
    acc = myAcc;
    polyline(pts, gOf(start), 0.5, n.hub >= 0 ? hubs[n.hub]!.period : 0, 0, kindCode.arbor, -1, -1);
  };
  for (const n of ns) {
    const k = 1 + Math.floor(rng() * 2) + (n.hubness ? 3 : 0);
    for (let i = 0; i < k; i++) arbor(n.p, randDir(rng), (1.2 + rng() * 2.6) * (0.7 + n.size * 0.5) * (n.hubness ? 1.6 : 1), somaW(n) * 0.9, n, 0);
  }

  // ---- civilizations: tributaries, voyage braids, catalogue links ----------------------------
  const civIdx = (id: string) => CIVILIZATIONS.findIndex((c) => c.id === id);
  const tie = (p: Vec3, q: Vec3, bend: number, hueA: number, hueB: number, tgA: number, w: number, dens: number, kind: number, ta: number, tb: number) => {
    const [s, e, hs, he] = gOf(p) <= gOf(q) ? [p, q, hueA, hueB] : [q, p, hueB, hueA];
    const L = len(sub(e, s));
    const pts = bowed(s, e, bend, 0.08).map(({ p: x, t }) => ({ p: x, w: w * (0.6 + 0.4 * Math.abs(2 * t - 1)), hue: lerp(hs, he, t), tg: tgA + (t * L) / V_AXON, tl: -100 }));
    acc = { id: -1, amt: 0 };
    polyline(pts, gOf(s), dens, 0, 0, kind, ta, tb);
  };
  CIVILIZATIONS.forEach((civ, ci) => {
    const cand = ns
      .map((n, i) => ({ i, d: len(sub(n.p, civ.position)) }))
      .filter((x) => x.d > 2.5 && x.d < 24)
      .sort((x, y) => x.d - y.d);
    const picked: number[] = [];
    for (const x of cand) {
      if (picked.length >= 4) break;
      if (picked.some((k) => dist(k, x.i) < 4)) continue;
      picked.push(x.i);
    }
    for (const k of picked) {
      const n = ns[k]!;
      tie(n.p, civ.position, 0.16 + rng() * 0.14, n.hue, 0.12, n.tg, 0.05, 0.55, kindCode.trib, ci, ci);
    }
  });
  for (let i = 0; i < VOYAGE_PATH.length - 1; i++) {
    const a = BY_ID[VOYAGE_PATH[i]!];
    const b = BY_ID[VOYAGE_PATH[i + 1]!];
    if (!a || !b) continue;
    for (let k = 0; k < 3; k++) tie(a.position, b.position, 0.035 + k * 0.03 + rng() * 0.02, 0.06, 0.2, i * 1.6, 0.045, 0.5, kindCode.route, civIdx(a.id), civIdx(b.id));
  }
  const seenL = new Set<string>();
  for (const c of CIVILIZATIONS) {
    for (const lid of c.links) {
      const key = c.id < lid ? `${c.id}|${lid}` : `${lid}|${c.id}`;
      if (seenL.has(key)) continue;
      seenL.add(key);
      const o = BY_ID[lid];
      if (!o) continue;
      const vi = VOYAGE_PATH.indexOf(c.id as never);
      const vj = VOYAGE_PATH.indexOf(lid as never);
      if (vi >= 0 && vj >= 0 && Math.abs(vi - vj) === 1) continue;
      tie(c.position, o.position, 0.08 + rng() * 0.1, 0.48, 0.66, 2 + rng() * 4, 0.035, 0.42, kindCode.link, civIdx(c.id), civIdx(lid));
    }
  }
  const segCount = M.length / 4;

  // ---- somas --------------------------------------------------------------------------------
  const somaPos = new Float32Array(ns.length * 3);
  const somaAttr = new Float32Array(ns.length * 4);
  const somaAcc = new Float32Array(ns.length * 2);
  const somaT = new Float32Array(ns.length * 4);
  ns.forEach((n, i) => {
    somaPos.set(n.p, i * 3);
    somaAttr.set([n.size, n.hue, gOf(n.p), rng()], i * 4);
    const r = rng();
    if (!n.hubness && n.size < 0.6 && r < 0.07) somaAcc.set([rng() < 0.55 ? 7 : 5, 0.75 + rng() * 0.25], i * 2);
    else if (r < 0.35) {
      const a = pickAcc(n.hue, 1);
      somaAcc.set([a.id, a.amt * 0.7], i * 2);
    } else somaAcc.set([-1, 0], i * 2);
    somaT.set([n.tg, n.tl, n.hub >= 0 ? hubs[n.hub]!.period : 0, n.hubness], i * 4);
  });

  // ---- glial dust and haze ------------------------------------------------------------------
  const dp: number[] = [];
  const da: number[] = [];
  const dc: number[] = [];
  const dustBudget = low ? 3500 : 11000;
  for (const h of hubs) {
    const n = Math.floor((low ? 40 : 110) * (0.4 + h.m));
    for (let i = 0; i < n && da.length / 4 < dustBudget; i++) {
      const r = Math.abs(gauss(rng)) * (5 + 8 * h.m);
      const p = add(h.c, mul(randDir(rng), r));
      if (len(p) > R) continue;
      dp.push(...p);
      da.push(0.06 + rng() * 0.16, Math.min(0.97, h.hue + gauss(rng) * 0.08), gOf(p), rng());
      const a = pickAcc(h.hue, 0.5);
      dc.push(a.id, a.amt);
    }
  }
  for (let i = 0; i < segCount && da.length / 4 < dustBudget; i++) {
    const kind = M[i * 4 + 3]!;
    if (kind !== kindCode.axon || rng() > 0.55) continue;
    const t = rng();
    const p: Vec3 = [
      lerp(A[i * 3]!, B[i * 3]!, t) + gauss(rng) * 0.6,
      lerp(A[i * 3 + 1]!, B[i * 3 + 1]!, t) + gauss(rng) * 0.6,
      lerp(A[i * 3 + 2]!, B[i * 3 + 2]!, t) + gauss(rng) * 0.6,
    ];
    dp.push(...p);
    da.push(0.05 + rng() * 0.1, lerp(Hh[i * 2]!, Hh[i * 2 + 1]!, t), lerp(G[i * 2]!, G[i * 2 + 1]!, t), rng());
    dc.push(AC[i * 3]!, (AC[i * 3 + 1]! + AC[i * 3 + 2]!) * 0.5);
  }
  const hp: number[] = [];
  const ha: number[] = [];
  const hc: number[] = [];
  if (!low) {
    for (const h of hubs) {
      const k = 2 + Math.floor(rng() * 3);
      for (let i = 0; i < k; i++) {
        const p = add(h.c, mul(randDir(rng), rng() * 4 * h.m));
        hp.push(...p);
        ha.push(6 + h.m * 10 + rng() * 5, Math.min(0.97, h.hue + gauss(rng) * 0.06), gOf(p), 0.018 + h.m * 0.018); // v5.3: halved — the multi-band puffs carry the gas colour
        hc.push(-1, 0);
      }
    }
    // v5.3 nebula gas: puffs spread through each ganglion, each tinted by the hue field where it sits, so a cluster
    // reads as several coloured gas patches (Cas A) rather than one tinted cloud. Own rng stream: structure unchanged.
    let gs = 0x9e3779b9;
    const grng = () => ((gs = (Math.imul(gs ^ (gs >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0) / 4294967296);
    for (const h of hubs) {
      const cr = 4.5 + 7 * h.m;
      const k = 5 + Math.floor(h.m * 6 + grng() * 2);
      for (let i = 0; i < k; i++) {
        const d = randDir(grng);
        const p = add(h.c, [d[0] * cr * (0.35 + 0.6 * grng()), d[1] * cr * 0.8 * (0.35 + 0.6 * grng()), d[2] * cr * (0.35 + 0.6 * grng())]);
        if (len(p) > R) continue;
        hp.push(...p);
        ha.push(cr * (0.55 + 0.35 * grng()), h.hue, gOf(p), 0.04 + 0.04 * h.m);
        hc.push(-1, 0);
      }
    }
    // v5.4 Cas A gas volume: three large, faint veils per ganglion, one in each hue band (low / mid / high),
    // so the cluster's colour reads as volume and not only as lines (own rng stream continues: structure unchanged)
    for (const h of hubs) {
      const cr = 4.5 + 7 * h.m;
      for (const yb of [-0.55, 0, 0.55]) {
        const d = randDir(grng);
        const p = add(h.c, [d[0] * cr * 0.35, yb * cr * 0.8 + d[1] * cr * 0.08, d[2] * cr * 0.35]);
        if (len(p) > R) continue;
        hp.push(...p);
        ha.push(cr * (1.15 + 0.3 * grng()), h.hue, gOf(p), 0.04 + 0.03 * h.m);
        hc.push(-2, 0); // -2 = veil (never a dark cloud)
      }
    }
    for (let i = 0; i < segCount; i += 23) {
      if (M[i * 4 + 3] !== kindCode.axon) continue;
      const p: Vec3 = [A[i * 3]!, A[i * 3 + 1]!, A[i * 3 + 2]!];
      hp.push(...p);
      ha.push(4 + rng() * 4, Hh[i * 2]!, G[i * 2]!, 0.022);
      hc.push(-1, 0);
    }
  }

  let maxGrow = 0;
  for (const g of G) maxGrow = Math.max(maxGrow, g);
  void smooth;
  void maxTg;

  return {
    segA: new Float32Array(A),
    segB: new Float32Array(B),
    segGrow: new Float32Array(G),
    segW: new Float32Array(W),
    segArc: new Float32Array(L),
    segPrev: new Float32Array(PV),
    segNext: new Float32Array(NX),
    segShell: new Float32Array(SH),
    segHue: new Float32Array(Hh),
    segT: new Float32Array(T),
    segMisc: new Float32Array(M),
    segAcc: new Float32Array(AC),
    segTag: new Float32Array(TG),
    segSeed: new Float32Array(S),
    segCount,
    somaPos,
    somaAttr,
    somaShell: Float32Array.from(ns, (n) => shellAt(n.p)),
    somaAcc,
    somaT,
    somaCount: ns.length,
    dustPos: new Float32Array(dp),
    dustAttr: new Float32Array(da),
    dustShell: Float32Array.from({ length: dp.length / 3 }, (_, i) => shellAt([dp[i * 3]!, dp[i * 3 + 1]!, dp[i * 3 + 2]!])),
    dustAcc: new Float32Array(dc),
    dustCount: da.length / 4,
    hazePos: new Float32Array(hp),
    hazeAttr: new Float32Array(ha),
    hazeShell: Float32Array.from({ length: hp.length / 3 }, (_, i) => shellAt([hp[i * 3]!, hp[i * 3 + 1]!, hp[i * 3 + 2]!])),
    hazeAcc: new Float32Array(hc),
    hazeCount: ha.length / 4,
    maxGrow,
    globalPeriod: GLOBAL_PERIOD,
  };
}
