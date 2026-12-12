/** civgen PRNG (site-side names only) — FROZEN. mulberry32 + FNV-1a named sub-streams.
 * The "civgen:v1:" stream key is historical and kept so v2 names stay stable. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashStr(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Independent stream per purpose: editing one stream's consumer never shifts another. */
export function stream(seed: number, key: string): () => number {
  const r = mulberry32(((seed >>> 0) ^ hashStr("civgen:v1:" + key)) >>> 0);
  r();
  r(); // decorrelate adjacent seeds
  return r;
}

export function pick<T>(arr: readonly T[], r: () => number): T {
  return arr[Math.floor(r() * arr.length) % arr.length]!;
}
