/**
 * Kiosk / exhibition multi-touch helpers for /studio (desktop touchscreen).
 * - Block browser pinch-zoom / two-finger scroll stealing gestures from the 3D panel.
 * - Primary-pointer guard so a second finger on a CTA does not double-fire.
 * Page pinch-zoom stays blocked. The backdrop map may still orbit (Three OrbitControls)
 * where StudioDesk marks it interactive; this lock does not disable that.
 */

/** THREE.TOUCH enum values — avoid importing three into the desk path. */
export const TOUCH = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 } as const;

const STUDIO_VIEWPORT =
  "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";

/**
 * Lock page-level gestures while /studio is mounted: no pinch-zoom of the page,
 * no two-finger overscroll. Restores the previous viewport meta on cleanup.
 */
export function lockStudioPageGestures(root: HTMLElement): () => void {
  root.classList.add("studio-kiosk");
  root.style.touchAction = "none";
  (root.style as CSSStyleDeclaration & { msTouchAction?: string }).msTouchAction = "none";
  root.style.overscrollBehavior = "none";

  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "viewport");
    document.head.appendChild(meta);
  }
  const prev = meta.getAttribute("content");
  meta.setAttribute("content", STUDIO_VIEWPORT);

  const blockGesture = (e: Event) => {
    e.preventDefault();
  };
  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 1) {
      e.preventDefault();
      return;
    }
    const t = e.target;
    if (!(t instanceof Element)) {
      e.preventDefault();
      return;
    }
    const tag = t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || t.closest("[data-scroll]")) return;
    e.preventDefault();
  };
  document.addEventListener("gesturestart", blockGesture, { passive: false, capture: true });
  document.addEventListener("gesturechange", blockGesture, { passive: false, capture: true });
  document.addEventListener("gestureend", blockGesture, { passive: false, capture: true });
  document.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });

  return () => {
    root.classList.remove("studio-kiosk");
    root.style.touchAction = "";
    (root.style as CSSStyleDeclaration & { msTouchAction?: string }).msTouchAction = "";
    root.style.overscrollBehavior = "";
    if (prev != null) meta!.setAttribute("content", prev);
    else meta!.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover");
    document.removeEventListener("gesturestart", blockGesture, true);
    document.removeEventListener("gesturechange", blockGesture, true);
    document.removeEventListener("gestureend", blockGesture, true);
    document.removeEventListener("touchmove", onTouchMove, true);
  };
}

/** Drop accidental second-finger presses on CTAs (no double-fire). */
export function ignoreSecondaryPointer(e: {
  isPrimary: boolean;
  preventDefault: () => void;
  stopPropagation: () => void;
}) {
  if (!e.isPrimary) {
    e.preventDefault();
    e.stopPropagation();
  }
}
