import { memo, useLayoutEffect, useRef } from "react";

const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟΔΛΞΦΨΩЖЮ0123456789";
const KEEP = new Set([" ", "·", "《", "》", "/", "-", ".", ":", "°", "→"]);

/**
 * One-shot text decode for HUD labels. Renders the final text for SSR / a11y and only
 * scrambles on mount (or when `text` changes). The resolved string is always exactly `text`.
 */
export const DecodeText = memo(function DecodeText({
  text,
  delay = 0,
  duration = 520,
  className = "",
}: {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = Array.from(text);
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    el.classList.add("is-run");
    const step = (now: number) => {
      const local = now - t0;
      if (local < 0) {
        el.textContent = chars.map((ch) => (KEEP.has(ch) ? ch : "\u2002")).join("");
        raf = requestAnimationFrame(step);
        return;
      }
      const u = Math.min(1, local / duration);
      const resolved = Math.floor(u * chars.length);
      const tick = Math.floor(now / 45);
      el.textContent = chars
        .map((ch, i) => (i < resolved || KEEP.has(ch) ? ch : GLYPHS[(tick + i * 7) % GLYPHS.length]!))
        .join("");
      if (u < 1) raf = requestAnimationFrame(step);
      else {
        el.textContent = text;
        el.classList.remove("is-run");
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = text;
      el.classList.remove("is-run");
    };
  }, [text, delay, duration]);
  return (
    <span ref={ref} className={`dx ${className}`} aria-label={text} suppressHydrationWarning />
  );
});
