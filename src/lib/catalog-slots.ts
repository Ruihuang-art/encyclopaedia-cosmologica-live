import { CELESTIAL_RADIUS, CIVILIZATIONS, mulberry32, type Vec3 } from "@/lib/civilizations";

const SLOT_COUNT = 5000;

function buildSlots(): Vec3[] {
  const rng = mulberry32(20260922);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const blocked = CIVILIZATIONS.map((c) => c.position);
  const out: Vec3[] = [];
  let i = 0;
  while (out.length < SLOT_COUNT && i < SLOT_COUNT * 4) {
    const y = 1 - (i / Math.max(1, SLOT_COUNT * 3 - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const shell = 18 + rng() * (CELESTIAL_RADIUS - 26);
    const x = Math.cos(th) * rad * shell;
    const yy = y * shell * (0.82 + rng() * 0.22);
    const z = Math.sin(th) * rad * shell;
    i += 1;
    let near = false;
    for (const p of blocked) {
      const dx = p[0] - x;
      const dy = p[1] - yy;
      const dz = p[2] - z;
      if (dx * dx + dy * dy + dz * dz < 36) {
        near = true;
        break;
      }
    }
    if (near) continue;
    out.push([x, yy, z]);
  }
  return out;
}

let cache: Vec3[] | null = null;

export function catalogSlots(): Vec3[] {
  if (!cache) cache = buildSlots();
  return cache;
}

export function catalogSlot(seed: number): Vec3 {
  const slots = catalogSlots();
  const i = ((seed % slots.length) + slots.length) % slots.length;
  return slots[i]!;
}

export function slotCoords(pos: Vec3): { l: string; b: string; dist: string } {
  const [x, y, z] = pos;
  const r = Math.hypot(x, y, z) || 1;
  const l = ((Math.atan2(z, x) * 180) / Math.PI + 360) % 360;
  const b = (Math.asin(y / r) * 180) / Math.PI;
  const dist = r * 48.2;
  const fmt = (n: number, sign = false) => {
    const s = n < 0 ? "−" : sign ? "+" : "";
    return `${s}${Math.abs(n).toFixed(1)}°`;
  };
  const distStr =
    dist > 9000 ? `${(dist / 1000).toFixed(2)} kly` : `${dist.toFixed(0)} ly`;
  return { l: fmt(l), b: fmt(b, true), dist: distStr };
}

export const CATALOG_SLOT_COUNT = SLOT_COUNT;
