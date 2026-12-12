import { mulberry32, CELESTIAL_RADIUS } from "@/lib/civilizations";

function randDir(rng: () => number): [number, number, number] {
  const z = rng() * 2 - 1;
  const t = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return [r * Math.cos(t), z, r * Math.sin(t)];
}

function clipToSphere(x: number, y: number, z: number, r: number): [number, number, number] {
  const d = Math.hypot(x, y, z);
  if (d <= r || d < 1e-6) return [x, y, z];
  const s = r / d;
  return [x * s, y * s, z * s];
}

function norm(v: [number, number, number]): [number, number, number] {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function fibonacciDirs(n: number): [number, number, number][] {
  const out: [number, number, number][] = [];
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = ga * i;
    out.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }
  return out;
}

function gauss(rng: () => number) {
  const u = Math.max(1e-6, rng());
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v);
}

const PALETTES: [number, number, number][] = [
  [0.28, 0.72, 1.0],
  [0.55, 0.88, 1.0],
  [0.58, 0.42, 0.98],
  [0.22, 0.86, 0.78],
  [0.92, 0.4, 0.72],
  [0.95, 0.62, 0.32],
];

function pickPalette(rng: () => number): [number, number, number] {
  const r = rng();
  if (r < 0.38) return PALETTES[0]!;
  if (r < 0.62) return PALETTES[1]!;
  if (r < 0.78) return PALETTES[2]!;
  if (r < 0.9) return PALETTES[3]!;
  if (r < 0.97) return PALETTES[4]!;
  return PALETTES[5]!;
}

type Hub = { p: [number, number, number]; knot: boolean };

export type CosmicWebData = {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  trunk: Float32Array;
  hair: Float32Array;
  volPos: Float32Array;
  volTan: Float32Array;
  volScl: Float32Array;
  volCol: Float32Array;
  volOp: Float32Array;
  volCount: number;
};

export function buildCosmicWeb(budget: number, seed = 41): CosmicWebData {
  const rng = mulberry32(seed);
  const R = CELESTIAL_RADIUS * 0.9;
  const hubs: Hub[] = [];

  const superN = budget > 20000 ? 16 : 10;
  for (const d of fibonacciDirs(superN)) {
    const r = 14 + rng() * (R * 0.7);
    const p: [number, number, number] = [d[0] * r, d[1] * r, d[2] * r];
    hubs.push({ p, knot: true });
    const sats = budget > 20000 ? 22 : 14;
    for (let i = 0; i < sats; i++) {
      const dir = randDir(rng);
      const rad = 3.5 + rng() * 18;
      hubs.push({
        p: clipToSphere(p[0] + dir[0] * rad, p[1] + dir[1] * rad, p[2] + dir[2] * rad, R),
        knot: rng() > 0.72,
      });
    }
  }
  const field = budget > 20000 ? 90 : 50;
  for (let i = 0; i < field; i++) {
    const d = randDir(rng);
    const r = 8 + rng() * R;
    hubs.push({ p: [d[0] * r, d[1] * r, d[2] * r], knot: rng() > 0.85 });
  }

  const nH = hubs.length;
  const k = 4;
  const maxD = 22;
  const edges: { a: number; b: number; pal: [number, number, number] }[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < nH; i++) {
    const a = hubs[i]!;
    const nn: { j: number; d: number }[] = [];
    for (let j = 0; j < nH; j++) {
      if (j === i) continue;
      const b = hubs[j]!;
      const d = Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]);
      if (d < maxD) nn.push({ j, d });
    }
    nn.sort((x, y) => x.d - y.d);
    const take = a.knot ? k + 1 : k;
    for (let t = 0; t < Math.min(take, nn.length); t++) {
      const j = nn[t]!.j;
      const key = i < j ? `${i}|${j}` : `${j}|${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ a: i, b: j, pal: pickPalette(rng) });
    }
  }

  const pos: number[] = [];
  const col: number[] = [];
  const siz: number[] = [];
  const trunk: number[] = [];
  const hair: number[] = [];
  const vol: {
    p: [number, number, number];
    t: [number, number, number];
    along: number;
    across: number;
    c: [number, number, number];
    op: number;
  }[] = [];

  const emit = (
    x: number,
    y: number,
    z: number,
    c: [number, number, number],
    bright: number,
    size: number,
  ) => {
    if (pos.length / 3 >= budget) return;
    pos.push(x, y, z);
    col.push(c[0] * bright, c[1] * bright, c[2] * bright);
    siz.push(size);
  };

  for (const h of hubs) {
    if (!h.knot) continue;
    const n = 70 + Math.floor(rng() * 80);
    const pal = pickPalette(rng);
    for (let i = 0; i < n; i++) {
      const d = randDir(rng);
      const rad = Math.abs(gauss(rng)) * 1.35;
      emit(
        h.p[0] + d[0] * rad,
        h.p[1] + d[1] * rad,
        h.p[2] + d[2] * rad,
        pal,
        0.55 + rng() * 0.5,
        0.28 + rng() * 0.7,
      );
    }
    vol.push({
      p: h.p,
      t: randDir(rng),
      along: 2.4 + rng() * 1.6,
      across: 2.4 + rng() * 1.6,
      c: pal,
      op: 0.045,
    });
  }

  for (const e of edges) {
    const A = hubs[e.a]!;
    const B = hubs[e.b]!;
    trunk.push(A.p[0], A.p[1], A.p[2], B.p[0], B.p[1], B.p[2]);
    const dx = B.p[0] - A.p[0];
    const dy = B.p[1] - A.p[1];
    const dz = B.p[2] - A.p[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.2) continue;
    const tan = norm([dx, dy, dz]);
    const perp = norm(randDir(rng));
    const along = Math.max(8, Math.ceil(len / 0.28));
    const knotty = A.knot || B.knot;
    for (let i = 0; i <= along; i++) {
      const t = i / along;
      const knotProx = Math.min(t, 1 - t);
      const dens = knotty ? 5 : 3;
      const sigma = 0.18 + (1 - knotProx) * 0.08;
      for (let j = 0; j < dens; j++) {
        const ox = gauss(rng) * sigma;
        const oy = gauss(rng) * sigma;
        const oz = gauss(rng) * sigma;
        const px = A.p[0] + dx * t + perp[0] * ox * 0.4 + tan[1] * oy * 0.3;
        const py = A.p[1] + dy * t + perp[1] * oy * 0.4 + tan[2] * oz * 0.3;
        const pz = A.p[2] + dz * t + perp[2] * oz * 0.4 + tan[0] * ox * 0.3;
        const bright = (0.22 + rng() * 0.28) * (0.75 + (1 - knotProx) * 0.5);
        emit(px, py, pz, e.pal, bright, 0.12 + rng() * 0.32 + (knotProx < 0.12 ? 0.22 : 0));
      }
    }
    if (rng() > 0.55) {
      vol.push({
        p: [(A.p[0] + B.p[0]) * 0.5, (A.p[1] + B.p[1]) * 0.5, (A.p[2] + B.p[2]) * 0.5],
        t: tan,
        along: len * 0.55,
        across: 0.55 + rng() * 0.45,
        c: e.pal,
        op: 0.03,
      });
    }
  }

  const hairN = budget > 20000 ? 280 : 140;
  for (let i = 0; i < hairN; i++) {
    const e = edges[Math.floor(rng() * edges.length)];
    if (!e) continue;
    const A = hubs[e.a]!;
    const B = hubs[e.b]!;
    const t = 0.2 + rng() * 0.6;
    const start: [number, number, number] = [
      A.p[0] + (B.p[0] - A.p[0]) * t,
      A.p[1] + (B.p[1] - A.p[1]) * t,
      A.p[2] + (B.p[2] - A.p[2]) * t,
    ];
    const dir = randDir(rng);
    const hlen = 2.5 + rng() * 8;
    const end = clipToSphere(start[0] + dir[0] * hlen, start[1] + dir[1] * hlen, start[2] + dir[2] * hlen, R);
    hair.push(start[0], start[1], start[2], end[0], end[1], end[2]);
    const segs = 6 + Math.floor(rng() * 6);
    for (let s = 0; s <= segs; s++) {
      const u = s / segs;
      emit(
        start[0] + (end[0] - start[0]) * u + gauss(rng) * 0.12,
        start[1] + (end[1] - start[1]) * u + gauss(rng) * 0.12,
        start[2] + (end[2] - start[2]) * u + gauss(rng) * 0.12,
        e.pal,
        0.16 + rng() * 0.18,
        0.1 + rng() * 0.18,
      );
    }
  }

  const n = pos.length / 3;
  const vn = vol.length;
  const volPos = new Float32Array(vn * 3);
  const volTan = new Float32Array(vn * 3);
  const volScl = new Float32Array(vn * 2);
  const volCol = new Float32Array(vn * 3);
  const volOp = new Float32Array(vn);
  for (let i = 0; i < vn; i++) {
    const v = vol[i]!;
    volPos[i * 3] = v.p[0];
    volPos[i * 3 + 1] = v.p[1];
    volPos[i * 3 + 2] = v.p[2];
    volTan[i * 3] = v.t[0];
    volTan[i * 3 + 1] = v.t[1];
    volTan[i * 3 + 2] = v.t[2];
    volScl[i * 2] = v.along;
    volScl[i * 2 + 1] = v.across;
    volCol[i * 3] = v.c[0] * 0.45;
    volCol[i * 3 + 1] = v.c[1] * 0.45;
    volCol[i * 3 + 2] = v.c[2] * 0.45;
    volOp[i] = v.op;
  }

  return {
    positions: new Float32Array(pos),
    colors: new Float32Array(col),
    sizes: new Float32Array(siz),
    trunk: new Float32Array(trunk),
    hair: new Float32Array(hair),
    volPos,
    volTan,
    volScl,
    volCol,
    volOp,
    volCount: vn,
  };
}

export function buildFilamentSplats(budget: number, seed = 41) {
  return buildCosmicWeb(budget, seed);
}
