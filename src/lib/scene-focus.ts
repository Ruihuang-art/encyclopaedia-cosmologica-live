/** Camera-driven scene dim (`lock` = constant dim target, e.g. the studio kiosk: no brighten on flights). Written every frame, read in useFrame — no React subscriptions. */
export const sceneFocus: { dim: number; radius: number; lock: number | null } = {
  dim: 1,
  radius: 0,
  lock: null,
};

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
