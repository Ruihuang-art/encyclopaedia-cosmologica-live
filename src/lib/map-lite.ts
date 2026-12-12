/**
 * Studio "lite" map (CHUNK 8): the kiosk's background star map is visually quieter AND cheaper so
 * the GPU budget goes to 猪's civ render in the panel. Set by <GalaxyCanvas lite> before its scene
 * mounts; read once at mount by scene components (no React subscriptions). Main site: always off.
 *  - quality tier forced to "low" (fewer stars / catalog seeds / web strands)
 *  - decorative layers off (scale rings, space grids, holo deck, voyage route)
 *  - no post-processing composer (bloom / CA / vignette → a CSS vignette in the studio)
 *  - render loop on demand: every frame only while flying / easing / lighting up (kick()), else IDLE_FPS
 * StudioDesk sets dimLock≈0.38 (was 0.3) + a softer CSS veil so the cosmic web still reads.
 */
export const mapLite = {
  on: false,
  /**
   * performance.now() until which a throttled map renders hot (every budget frame).
   * Lite idle loop and the attract budget clock (full nebula on screen) both read this.
   */
  busyUntil: 0,
  kick(ms = 1500) {
    const t = (typeof performance !== "undefined" ? performance.now() : 0) + ms;
    if (t > mapLite.busyUntil) mapLite.busyUntil = t;
  },
};

/** idle frame rate of the lite map when nothing moves (subtle twinkle / slow arcs only) */
export const LITE_IDLE_FPS = 8;

/**
 * Studio map anchor (ui12): StudioDesk sets `target` (a claim's world position); the map's
 * <MapAnchor> projects it every rendered frame into viewport CSS px. DOM cards / the archive
 * ceremony read x/y in their own rAF (no React updates per frame). ok = in front of the camera.
 */
export const mapAnchor: {
  target: readonly [number, number, number] | null;
  x: number;
  y: number;
  ok: boolean;
  stamp: number;
  /**
   * ui13: called from the map's render loop right after the projection (same frame as the WebGL
   * draw) — DOM followers set their transform here instead of in a separate rAF, so a card never
   * trails its marker by a frame and nothing reads layout per frame.
   */
  listeners: Set<() => void>;
} = { target: null, x: 0, y: 0, ok: false, stamp: 0, listeners: new Set() };
// QA hook (read-only): shot scripts read the live anchor
if (typeof window !== "undefined")
  (window as unknown as { __mapAnchor?: typeof mapAnchor }).__mapAnchor = mapAnchor;
