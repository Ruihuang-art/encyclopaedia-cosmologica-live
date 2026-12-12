import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** y (px from the dock's top) where the dock outline meets the panel's bottom frame line */
export const DOCK_JOIN = 28;
const TOP = 10; // dock top edge (the raised tab rises from TOP to 0)
const SH = DOCK_JOIN - TOP; // 45° shoulder from the panel line up to the top edge
const C = 16; // bottom chamfer

function outline(w: number, h: number) {
  const t0 = w * 0.34;
  const t1 = w * 0.66;
  return `M0 ${DOCK_JOIN}L${SH} ${TOP}H${t0 - TOP}L${t0} 0H${t1}L${t1 + TOP} ${TOP}H${w - SH}L${w} ${DOCK_JOIN}V${h - C}L${w - C} ${h}H${C}L0 ${h - C}Z`;
}
/** outline as two halves from the tab centre, meeting at the bottom centre (draws outward) */
function halves(w: number, h: number) {
  const t0 = w * 0.34;
  const t1 = w * 0.66;
  const m = w / 2;
  return [
    `M${m} 0H${t0}L${t0 - TOP} ${TOP}H${SH}L0 ${DOCK_JOIN}V${h - C}L${C} ${h}H${m}`,
    `M${m} 0H${t1}L${t1 + TOP} ${TOP}H${w - SH}L${w} ${DOCK_JOIN}V${h - C}L${w - C} ${h}H${m}`,
  ];
}
function innerLine(w: number, h: number) {
  const i = 6;
  return `M${i} ${DOCK_JOIN + 2}L${SH + 2} ${TOP + i}H${w - SH - 2}L${w - i} ${DOCK_JOIN + 2}V${h - C - 2}L${w - C - 2} ${h - i}H${C + 2}L${i} ${h - C - 2}Z`;
}
/** bright corner pieces on the bottom chamfers + the shoulders (lock in from outside) */
function corners(w: number, h: number) {
  const a = 54;
  const b = 26;
  return [
    { d: `M0 ${h - C - b}V${h - C}L${C} ${h}H${C + a}`, dx: -8, dy: 8 },
    { d: `M${w} ${h - C - b}V${h - C}L${w - C} ${h}H${w - C - a}`, dx: 8, dy: 8 },
    { d: `M0 ${DOCK_JOIN + b}V${DOCK_JOIN}L${SH} ${TOP}H${SH + a * 0.7}`, dx: -8, dy: -4 },
    {
      d: `M${w} ${DOCK_JOIN + b}V${DOCK_JOIN}L${w - SH} ${TOP}H${w - SH - a * 0.7}`,
      dx: 8,
      dy: -4,
    },
  ];
}

/**
 * Console dock (ui11 frame): the card docked under the civ panel. Its outline starts ON the
 * panel's bottom frame line (45° shoulders), carries a slim raised centre tab (amber index +
 * ticks) and chamfered bottom corners: dim double hairline drawn outward from the tab, bright
 * corner pieces locking in, soft inner glow, glass gradient body. Entrance = the dock unfolds
 * downward from the panel line (distinct from the panel's corner lock). Measured in px
 * (ResizeObserver, local units — the console scales it with --k) so chamfers stay 45°.
 */
export function Dock({ children, amber = false }: { children: ReactNode; amber?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const fid = `dock-glow-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const accent = amber ? "#f3c28c" : "#e2a463";
  return (
    <div
      ref={ref}
      data-slot="console-dock"
      className={`dock pointer-events-auto relative w-full${amber ? " is-amber" : ""}`}
      style={{ paddingTop: DOCK_JOIN + 14 }}
    >
      {box ? (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${box.w} ${box.h}`}
        >
          <defs>
            <filter id={fid} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <linearGradient id={`${fid}-g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(10,18,28,0.94)" />
              <stop offset="0.55" stopColor="rgba(4,8,15,0.92)" />
              <stop offset="1" stopColor="rgba(3,6,12,0.95)" />
            </linearGradient>
          </defs>
          <g className="dk-unfold">
            <path d={outline(box.w, box.h)} fill={`url(#${fid}-g)`} />
            <path
              d={innerLine(box.w, box.h)}
              fill="none"
              stroke="#6fb6cf"
              strokeOpacity="0.32"
              strokeWidth="3"
              filter={`url(#${fid})`}
              className="dk-in"
            />
          </g>
          <g fill="none" strokeWidth="1">
            {halves(box.w, box.h).map((d) => (
              <path
                key={d.slice(0, 24)}
                d={d}
                stroke="#a9cbd9"
                strokeOpacity="0.45"
                pathLength={1}
                className="dk-draw"
              />
            ))}
            <path
              d={innerLine(box.w, box.h)}
              stroke="#6fb6cf"
              strokeOpacity="0.24"
              strokeDasharray="2 3"
              className="dk-in"
            />
            {corners(box.w, box.h).map((c, i) => (
              <path
                key={i}
                d={c.d}
                stroke="#eaf2f6"
                strokeOpacity="0.85"
                strokeWidth="1.5"
                className="dk-lock"
                style={{
                  ["--dx" as string]: `${c.dx}px`,
                  ["--dy" as string]: `${c.dy}px`,
                  ["--cd" as string]: `${380 + i * 70}ms`,
                }}
              />
            ))}
            {/* tab: amber index segment centred + index ticks; bottom graduations */}
            <path
              d={`M${box.w / 2 - 36} 0.5H${box.w / 2 + 36}`}
              stroke={accent}
              strokeOpacity="0.95"
              strokeWidth="1.5"
              className="dk-index"
            />
            <path
              d={`M${box.w * 0.34 + 10} ${TOP - 4}v4M${box.w * 0.34 + 18} ${TOP - 4}v4M${box.w * 0.66 - 10} ${TOP - 4}v4M${box.w * 0.66 - 18} ${TOP - 4}v4`}
              stroke="#9fc9da"
              strokeOpacity="0.5"
              className="dk-in"
            />
            <path
              d={Array.from(
                { length: 9 },
                (_, i) => `M${box.w / 2 - 48 + i * 12} ${box.h + 6}v${i === 4 ? 7 : 3}`,
              ).join("")}
              stroke="#9fc9da"
              strokeOpacity="0.4"
              className="dk-in"
            />
          </g>
        </svg>
      ) : null}
      <div className="dk-body relative px-6 pb-5">{children}</div>
    </div>
  );
}

/** small title row used inside docks: label + amber rule */
export function DockTitle({
  children,
  tone = "path",
}: {
  children: ReactNode;
  tone?: "path" | "cyan";
}) {
  return (
    <>
      <p
        className={`font-display text-micro tracking-[0.16em] ${tone === "cyan" ? "text-cyan" : "text-path"}`}
      >
        {children}
      </p>
      <span className="mt-1 block h-px w-14 bg-[#e2a463]" />
    </>
  );
}
