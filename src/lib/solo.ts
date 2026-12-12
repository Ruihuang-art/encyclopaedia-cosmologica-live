/**
 * Dev-only isolation mode for realtime verification under software rendering:
 *   ?solo=web | grid | axes | route | intro | card
 * renders only that element (no other 3D layers, no bloom/optics, no HUD except the card).
 * Always null in production builds.
 */
export type Solo = "web" | "grid" | "axes" | "route" | "intro" | "card" | null;
let cached: Solo | undefined;
export function solo(): Solo {
  if (!import.meta.env.DEV || typeof window === "undefined") return null;
  if (cached !== undefined) return cached;
  const v = new URLSearchParams(window.location.search).get("solo");
  cached = v && ["web", "grid", "axes", "route", "intro", "card"].includes(v) ? (v as Solo) : null;
  return cached;
}
/** True when layer `k` should render (always true outside solo mode). */
export function soloShows(...k: Exclude<Solo, null>[]) {
  const s = solo();
  return !s || k.includes(s);
}
