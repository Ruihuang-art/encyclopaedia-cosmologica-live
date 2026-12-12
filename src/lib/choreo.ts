import { useNav } from "@/lib/nav-store";
import { SHOW_ENTER_AT } from "@/lib/show";
import { useShow } from "@/lib/show-store";

/**
 * Shared, seek-safe choreography clock for 3D reveals (round 2).
 * Live: seconds since the map was entered (boot → map). Cinema/watch: seconds since the show's
 * enter beat, derived from show.t so seeking backwards replays and forwards completes instantly.
 * Also tracks seconds since the latest arrival (any civilization) for arrival choreography.
 */
const S = { enteredAt: -1, arrivedAt: -1, arrivedId: "" as string, last: -1 };

export function choreoTick(t: number) {
  if (S.last === t) return S;
  S.last = t;
  const nav = useNav.getState();
  const entered = nav.phase !== "boot" || (typeof document !== "undefined" && document.documentElement.dataset.enterMap === "1");
  if (!entered) S.enteredAt = -1;
  else if (S.enteredAt < 0) S.enteredAt = t;
  const id = nav.phase === "arrived" && nav.selectedId ? nav.selectedId : "";
  if (id !== S.arrivedId) {
    S.arrivedId = id;
    S.arrivedAt = id ? t : -1;
  }
  return S;
}

/** Seconds since the map reveal began (−1 before). */
export function sinceEnter(t: number) {
  const show = useShow.getState();
  if (show.mode === "cinema") return show.t - SHOW_ENTER_AT;
  const s = choreoTick(t);
  return s.enteredAt < 0 ? -1 : t - s.enteredAt;
}

/** Seconds since arriving at `id` (or at anything when id is omitted); −1 when not arrived. */
export function sinceArrive(t: number, id?: string) {
  const s = choreoTick(t);
  if (!s.arrivedId || (id && s.arrivedId !== id)) return -1;
  return t - s.arrivedAt;
}

export function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function easeOut3(u: number) {
  const x = clamp01(u);
  return 1 - (1 - x) ** 3;
}

export function easeInOut(u: number) {
  const x = clamp01(u);
  return x * x * (3 - 2 * x);
}
