/**
 * Studio kiosk URL flags (client-only; SSR returns safe defaults).
 *  - ?nociv=1  → stub the 3D civ iframe (box / SwiftShader). Real GPU path unchanged when unset.
 *  - ?maplite=0 → A/B back to the full map (see StudioDesk).
 */
function param(name: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(name);
}

let _nociv: boolean | undefined;
/** Skip 猪's WebGL iframe; show a procedural CSS stub. Does not alter the real-iframe code path. */
export function studioNoCiv(): boolean {
  if (typeof window === "undefined") return false; // never cache SSR
  if (_nociv === undefined) {
    const v = param("nociv");
    _nociv = v === "1" || v === "true" || v === "stub";
  }
  return _nociv;
}
