import { CIVILIZATIONS, VOYAGE_PATH, voyageIndex } from "./civilizations";
import { useNav } from "./nav-store";
import { beatAt } from "./show";
import { useShow } from "./show-store";

/**
 * Route focus during a jump. While the main route jumps (transit / cinema fly beat) and for a short
 * hold after arriving, only the active leg (previous → current) stays prominent, the next leg stays
 * faintly; every other route line drops to ~15 %, desaturated and without pulses, then comes back
 * smoothly. Read by RouteRibbon / RouteRuler and the 宇宙脉络 route & link strands.
 * Cinema is derived from show.t only (seek-safe; no timing changes).
 */
export const routeFocus = {
  amt: 0,
  /** active leg index (VOYAGE_PATH[act] → VOYAGE_PATH[act + 1]); -1 = none */
  act: -1,
  next: -1,
  actTag: [-10, -10] as [number, number],
  nextTag: [-10, -10] as [number, number],
  stamp: -1,
  lastPhase: "",
  holdUntil: -1,
};

/** seconds after arrival before the other routes come back */
export const ROUTE_HOLD = 2.6;

const IDX: Record<string, number> = Object.fromEntries(CIVILIZATIONS.map((c, i) => [c.id, i]));
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Idempotent per frame: call from any useFrame that needs routeFocus. */
export function updateRouteFocus(t: number, dt: number) {
  if (routeFocus.stamp === t) return;
  routeFocus.stamp = t;
  const show = useShow.getState();
  let act = routeFocus.act;
  if (show.mode === "cinema") {
    const beat = beatAt(show.t);
    const hop = voyageIndex(beat.to);
    let amt = 0;
    if (beat.kind === "fly") {
      amt = smooth(beat.t, beat.t + 0.6, show.t);
      act = hop - 1;
    } else if (beat.t > 0) {
      amt = 1 - smooth(ROUTE_HOLD - 1.6, ROUTE_HOLD, show.t - beat.t);
      act = hop - 1;
    }
    routeFocus.amt = amt;
  } else {
    const nav = useNav.getState();
    const dest = nav.telemetry?.destId;
    let target = 0;
    if (nav.phase === "transit") {
      target = 1;
      act = dest && dest !== "overview" ? voyageIndex(dest) - 1 : -1;
    } else if (nav.phase === "arrived") {
      if (routeFocus.lastPhase === "transit") routeFocus.holdUntil = t + ROUTE_HOLD;
      target = t < routeFocus.holdUntil ? 1 : 0;
      if (target) act = nav.selectedId ? voyageIndex(nav.selectedId) - 1 : -1;
    } else {
      routeFocus.holdUntil = -1;
    }
    routeFocus.lastPhase = nav.phase;
    // quick to focus, slow and smooth to give the other routes back
    routeFocus.amt += (target - routeFocus.amt) * (1 - Math.exp(-dt * (target ? 4.5 : 1.3)));
  }
  // dev-only A/B for QA stills: window.__noRouteFocus = true shows the pre-focus look at the same moment
  if (import.meta.env.DEV && typeof window !== "undefined" && (window as unknown as { __noRouteFocus?: boolean }).__noRouteFocus) routeFocus.amt = 0;
  routeFocus.act = act;
  routeFocus.next = act >= 0 && act + 2 < VOYAGE_PATH.length ? act + 1 : -1;
  const tag = (i: number): [number, number] =>
    i >= 0 ? [IDX[VOYAGE_PATH[i]!] ?? -10, IDX[VOYAGE_PATH[i + 1]!] ?? -10] : [-10, -10];
  routeFocus.actTag = tag(act);
  routeFocus.nextTag = tag(routeFocus.next);
}
