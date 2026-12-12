import { useEffect, useRef } from "react";

/**
 * Numeric micro-motion for instrument readouts. One shared interval drives every
 * ticker and writes textContent directly, so the cinema HUD never re-renders for it.
 */
type Entry = { el: Element; base: number; spread: number; digits: number; pad: number; every: number; next: number; suffix: string; seed: number };
const entries = new Set<Entry>();
let timer = 0;

function rnd(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function loop() {
  const now = performance.now();
  for (const e of entries) {
    if (now < e.next) continue;
    e.seed += 1;
    e.next = now + e.every * (0.7 + rnd(e.seed * 3.1) * 0.6);
    const v = e.base + (rnd(e.seed) - 0.5) * e.spread;
    const s = Math.abs(v).toFixed(e.digits).padStart(e.pad, "0");
    e.el.textContent = `${v < 0 ? "−" : ""}${s}${e.suffix}`;
  }
}

export function useTicker(base: number, spread: number, digits = 2, every = 600, pad = 0, suffix = "") {
  const ref = useRef<SVGTextElement & HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || spread === 0) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const e: Entry = { el, base, spread, digits, pad, every, next: performance.now() + every, suffix, seed: Math.floor(base * 1000 + every) };
    entries.add(e);
    if (!timer) timer = window.setInterval(loop, 120);
    return () => {
      entries.delete(e);
      if (!entries.size && timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };
  }, [base, spread, digits, every, pad, suffix]);
  const s = Math.abs(base).toFixed(digits).padStart(pad, "0");
  return { ref, initial: `${base < 0 ? "−" : ""}${s}${suffix}` };
}

export function TickText({
  base,
  spread,
  digits = 2,
  every = 600,
  pad = 0,
  suffix = "",
  ...rest
}: { base: number; spread: number; digits?: number; every?: number; pad?: number; suffix?: string } & React.SVGProps<SVGTextElement>) {
  const { ref, initial } = useTicker(base, spread, digits, every, pad, suffix);
  return (
    <text ref={ref} {...rest}>
      {initial}
    </text>
  );
}

export function TickSpan({
  base,
  spread,
  digits = 2,
  every = 600,
  pad = 0,
  suffix = "",
  className,
}: { base: number; spread: number; digits?: number; every?: number; pad?: number; suffix?: string; className?: string }) {
  const { ref, initial } = useTicker(base, spread, digits, every, pad, suffix);
  return (
    <span ref={ref} className={className}>
      {initial}
    </span>
  );
}
