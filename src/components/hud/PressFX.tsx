import { useEffect } from "react";

const SELECTOR = "button, a.hud-btn, .hud-btn, [role='button'], a[href]";

/** Global click feedback: every pressable element gets a full flash, even on a quick tap. */
export function PressFX() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const el = t?.closest?.(SELECTOR) as HTMLElement | null;
      if (!el || (el as HTMLButtonElement).disabled) return;
      el.classList.remove("fx-press");
      void el.offsetWidth;
      el.classList.add("fx-press");
      window.setTimeout(() => el.classList.remove("fx-press"), 480);
    };
    document.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    return () => document.removeEventListener("pointerdown", onDown, { capture: true } as EventListenerOptions);
  }, []);
  return null;
}
