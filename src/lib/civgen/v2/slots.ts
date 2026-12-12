/**
 * civgen v2 coordinates: the site's 5000-slot table, but the slot is NOT derived
 * from the seed — it is drawn from a separate random stream at discovery time and
 * stored. Light module (no generator) so the server can use it.
 */
import { catalogSlots, slotCoords, CATALOG_SLOT_COUNT } from "@/lib/catalog-slots";

export const SLOT_COUNT = CATALOG_SLOT_COUNT;
export { catalogSlots, slotCoords };

/** Separate random stream for coordinates (crypto, never the civ seed). */
function slotRand(): number {
  const a = new Uint32Array(1);
  globalThis.crypto.getRandomValues(a);
  return a[0]! / 0x100000000;
}

/** A random free map slot, independent of the civ (null when the map is full). */
export function pickFreeSlot(taken: { has(slot: number): boolean }, rand: () => number = slotRand): number | null {
  for (let i = 0; i < 64; i++) {
    const s = Math.floor(rand() * SLOT_COUNT) % SLOT_COUNT;
    if (!taken.has(s)) return s;
  }
  const s0 = Math.floor(rand() * SLOT_COUNT) % SLOT_COUNT;
  for (let k = 0; k < SLOT_COUNT; k++) {
    const s = (s0 + k) % SLOT_COUNT;
    if (!taken.has(s)) return s;
  }
  return null;
}
