import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Shared hairline frame. Every framed panel uses this; `variant` picks an entrance
 * choreography built for that panel's structure (see `.pf[data-v]` in styles.css):
 *   card    — archive cards: corner brackets launch from the centre and lock, outline draws, media aperture, rows type in
 *   transit — cruise / jump indicators: centre node, calipers slide to the ends, rails draw outward
 *   rail    — lists & side panels: top rail draws, frame drops open, rows cascade
 *   sheet   — dialogs: brackets fly in from outside and lock, outline draws, content rises
 *   dock    — bottom docks: baseline draws from centre, frame rises from it
 * No travelling comets / sweep trails: idle motion is limited to a status node and a slow accent breath.
 */
export type FrameVariant = "card" | "transit" | "rail" | "sheet" | "dock";

const ION = "#d0dee6";
const EMBER = "#e2a463";

function geometry(w: number, h: number, inner = false) {
  const c = Math.round(Math.min(14, Math.max(7, Math.min(w, h) * 0.12)));
  const s = Math.round(c * 0.45);
  const x0 = 0.5;
  const y0 = 0.5;
  const x1 = w - 0.5;
  const y1 = h - 0.5;
  const midY = Math.round((y0 + y1) / 2);
  const gap = h > 70 ? 6 : 0;
  // Wash: TL big chamfer, TR small chamfer, BR big chamfer, BL square.
  const wash = `M${x0 + c} ${y0} H${x1 - s} L${x1} ${y0 + s} V${y1 - c} L${x1 - c} ${y1} H${x0} V${y0 + c} Z`;
  // Outline as two strokes that start at the TL chamfer and meet at the BR chamfer.
  const a = `M${x0 + c / 2} ${y0 + c / 2} L${x0 + c} ${y0} H${x1 - s} L${x1} ${y0 + s} V${midY - gap}${gap ? ` M${x1} ${midY + gap}` : ""} V${y1 - c} L${x1 - c / 2} ${y1 - c / 2}`;
  const b = `M${x0 + c / 2} ${y0 + c / 2} L${x0} ${y0 + c} V${y1} H${x1 - c} L${x1 - c / 2} ${y1 - c / 2}`;
  const k = Math.round(Math.min(16, Math.max(8, Math.min(w, h) * 0.14)));
  const o = inner ? -1 : 3.5;
  const corners = {
    tl: `M${-o} ${k - o} V${-o} H${k - o}`,
    tr: `M${w + o - k} ${-o} H${w + o} V${k - o}`,
    bl: `M${-o} ${h + o - k} V${h + o} H${k - o}`,
    br: `M${w + o - k} ${h + o} H${w + o} V${h + o - k}`,
  };
  const accent = `M${x1 - s - 4 - Math.min(26, w * 0.12)} ${y0 + 2.5} H${x1 - s - 4}`;
  const ticks: string[] = [];
  const tickN = h > 120 ? 5 : 3;
  for (let n = 0; n < tickN; n++) {
    const y = y0 + c + 6 + ((y1 - y0 - c * 2 - 12) * n) / Math.max(1, tickN - 1);
    ticks.push(`M${x0 + 2.5} ${y.toFixed(1)} H${x0 + (n % 2 === 0 ? 7 : 5)}`);
  }
  const g0 = -2.5;
  const ghost = `M${g0 + c + 1} ${g0} H${w - g0 - s - 1} L${w - g0} ${g0 + s + 1} V${h - g0 - c - 1} L${w - g0 - c - 1} ${h - g0} H${g0} V${g0 + c + 1} Z`;
  return { wash, ghost, a, b, corners, accent, ticks, w, h, x1, y0, s };
}

export function PlateStroke({
  amber = false,
  variant = "sheet",
}: {
  amber?: boolean;
  variant?: FrameVariant;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const gid = useId().replace(/:/g, "");

  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const r = parent.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const w = Math.max(40, Math.round(r.width));
      const h = Math.max(30, Math.round(r.height));
      setSize((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  const g = geometry(size?.w ?? 240, size?.h ?? 96, variant === "rail");
  const line = amber ? EMBER : ION;
  const accent = amber ? ION : EMBER;

  return (
    <svg
      ref={ref}
      className="pf pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible"
      data-v={variant}
      data-ready={size ? "1" : "0"}
      style={{ ["--hw" as string]: `${g.w / 2}px`, ["--hh" as string]: `${g.h / 2}px` }}
      viewBox={`0 0 ${g.w} ${g.h}`}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${gid}-wash`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a111a" stopOpacity="0.95" />
          <stop offset="1" stopColor="#05080d" stopOpacity="0.93" />
        </linearGradient>
        <linearGradient id={`${gid}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={line} stopOpacity="0" />
          <stop offset="0.35" stopColor={line} stopOpacity="0.5" />
          <stop offset="1" stopColor={line} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="pf-wash" d={g.wash} fill={`url(#${gid}-wash)`} />
      <path className="pf-rim pf-ghost" d={g.ghost} stroke={line} strokeOpacity="0.32" strokeWidth="0.5" fill="none" />
      <path className="pf-rim" d={`M${g.w * 0.08} 1.5 H${g.w * 0.7}`} stroke={`url(#${gid}-rim)`} strokeWidth="1" fill="none" />
      <g className="pf-line" fill="none" stroke={line} strokeWidth="1" vectorEffect="non-scaling-stroke">
        <path className="pf-draw" pathLength={1} d={g.a} />
        <path className="pf-draw" pathLength={1} d={g.b} />
      </g>
      <g className="pf-ticks" stroke={line} strokeWidth="0.75" opacity="0.5">
        {g.ticks.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path className="pf-accent" d={g.accent} stroke={accent} strokeWidth="1.5" fill="none" />
      <rect className="pf-node" x={g.x1 - g.s - 2} y={g.y0 + g.s + 4} width="2" height="2" fill={accent} />
      <g className="pf-corners" fill="none" stroke={line} strokeWidth="1.25" strokeLinecap="square">
        <path className="pf-c pf-tl" d={g.corners.tl} />
        <path className="pf-c pf-tr" d={g.corners.tr} />
        <path className="pf-c pf-bl" d={g.corners.bl} />
        <path className="pf-c pf-br" d={g.corners.br} />
      </g>
    </svg>
  );
}

/** Small decorative marks that sit on a frame corner. Static geometry, gentle idle only. */
export function Mark({ kind = "arc" }: { kind?: "arc" | "chevron" | "ring" | "stub" }) {
  if (kind === "chevron") {
    return (
      <svg className="mark br pf-mark" viewBox="0 0 48 40" aria-hidden>
        <path d="M6 26 L18 14 L32 24" fill="none" stroke={EMBER} strokeWidth="1" />
        <path d="M18 14 L23 10" fill="none" stroke={ION} strokeWidth="0.8" />
        <rect x="16.8" y="12.8" width="2.4" height="2.4" fill={ION} />
      </svg>
    );
  }
  if (kind === "ring") {
    return (
      <svg className="mark tl pf-mark" viewBox="0 0 48 48" aria-hidden>
        <g className="spin-slow">
          <path d="M24 9 a15 15 0 0 1 12.5 6.7" fill="none" stroke={ION} strokeWidth="1" />
          <path d="M38.5 28 a15 15 0 0 1 -20.5 9.8" fill="none" stroke={EMBER} strokeWidth="1" />
        </g>
        <circle cx="24" cy="24" r="2" fill="none" stroke={ION} strokeWidth="0.75" />
      </svg>
    );
  }
  if (kind === "stub") {
    return (
      <svg className="mark br pf-mark" viewBox="0 0 46 40" aria-hidden>
        <path d="M6 28 H20 L28 16 H40" fill="none" stroke={ION} strokeWidth="1" />
        <rect x="18.8" y="26.8" width="2.4" height="2.4" fill={EMBER} className="blink-node" />
        <rect x="38.8" y="14.8" width="2.4" height="2.4" fill={EMBER} />
      </svg>
    );
  }
  return (
    <svg className="mark tl pf-mark" viewBox="0 0 52 48" aria-hidden>
      <path d="M10 32 a16 16 0 0 1 20-16" fill="none" stroke={ION} strokeWidth="1" />
      <rect x="8.8" y="30.8" width="2.4" height="2.4" fill={EMBER} />
      <path d="M32 12 l8 2 -2 8" fill="none" stroke={ION} strokeWidth="0.9" />
    </svg>
  );
}

export function Plate({
  amber = false,
  mark,
  variant = "sheet",
  className = "",
  children,
}: {
  amber?: boolean;
  mark?: "arc" | "chevron" | "ring" | "stub";
  variant?: FrameVariant;
  className?: string;
  children: ReactNode;
}) {
  // Positioned callers (absolute/fixed) must not get `relative` too: in Tailwind's
  // order `relative` wins, which drops the plate into flow (the reel card slid off-screen).
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);
  return (
    <div className={`${positioned ? "" : "relative "}${className}`}>
      <PlateStroke amber={amber} variant={variant} />
      {mark ? <Mark kind={mark} /> : null}
      {children}
    </div>
  );
}

/**
 * Keeps the last value mounted for `ms` after it goes away so frames can play their exit.
 * Returns the value to render and whether it is leaving.
 */
export function usePresence<T>(value: T | null, ms = 260): { shown: T | null; leaving: boolean } {
  const [state, setState] = useState<{ shown: T | null; leaving: boolean }>({ shown: value, leaving: false });
  const timer = useRef(0);
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (value !== null) {
      setState({ shown: value, leaving: false });
      return;
    }
    setState((s) => (s.shown === null ? s : { shown: s.shown, leaving: true }));
    timer.current = window.setTimeout(() => setState({ shown: null, leaving: false }), ms);
    return () => window.clearTimeout(timer.current);
  }, [value, ms]);
  return value !== null ? { shown: value, leaving: false } : state;
}
