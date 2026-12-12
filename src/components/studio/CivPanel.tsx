import type { ReactNode } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import type { ClaimView } from "@/lib/claims";

/** Panel frame geometry, viewBox units (panel = 1000 × 562.5, always 16:9 → uniform scale). */
const VB_H = 562.5;
const MID = VB_H / 2;
const CH = 22; // 45° corner chamfer
/**
 * Shallow header notch on the top edge (boresight caret under the heading tape). It carries no
 * text: the Tripo credit lives in the bottom bar (ui11), so nothing sits on the top edge any more.
 */
export const PANEL_TAB = { x0: 404, x1: 596, r: 12 };
/** the dock below the panel spans this fraction of the panel width (centered) */
export const DOCK_FRAC = 0.72;
const DOCK_X0 = ((1 - DOCK_FRAC) / 2) * 1000;
const DOCK_X1 = 1000 - DOCK_X0;

/** outer rim as two halves that start at the notch apex and meet at the bottom centre (draw outward) */
const rimHalves = (() => {
  const { x0, x1, r } = PANEL_TAB;
  const l = `M500 ${-r}H${x0 + r}L${x0} 0H${CH}L0 ${CH}V${VB_H - CH}L${CH} ${VB_H}H500`;
  const rr = `M500 ${-r}H${x1 - r}L${x1} 0H${1000 - CH}L1000 ${CH}V${VB_H - CH}L${1000 - CH} ${VB_H}H500`;
  return [l, rr];
})();
const I = 8;
const inner = `M${CH + I * 0.4} ${I}H${1000 - CH - I * 0.4}L${1000 - I} ${CH + I * 0.4}V${VB_H - CH - I * 0.4}L${1000 - CH - I * 0.4} ${VB_H - I}H${CH + I * 0.4}L${I} ${VB_H - CH - I * 0.4}V${CH + I * 0.4}Z`;
/** chamfered clip for the render + inner glow, matching the frame */
const CLIP = `polygon(${(CH / 10).toFixed(2)}% 0, ${(100 - CH / 10).toFixed(2)}% 0, 100% ${((CH / VB_H) * 100).toFixed(2)}%, 100% ${(100 - (CH / VB_H) * 100).toFixed(2)}%, ${(100 - CH / 10).toFixed(2)}% 100%, ${(CH / 10).toFixed(2)}% 100%, 0 ${(100 - (CH / VB_H) * 100).toFixed(2)}%, 0 ${((CH / VB_H) * 100).toFixed(2)}%)`;

/**
 * Corner pieces: a bright chamfered L laid over the rim + a ghost L 6 units outside (parallel to
 * the chamfer). Each corner locks in from outside (dx, dy = its outward diagonal).
 */
const corner = (
  sx: 1 | -1,
  sy: 1 | -1,
  ox: number,
  oy: number,
  off: number,
  a: number,
  b: number,
) => {
  const c = CH - off * Math.SQRT2 + off; // chamfer offset (45°) measured along the edge lines
  const P = (x: number, y: number) => `${ox + sx * x} ${oy + sy * y}`;
  return `M${P(-off, c + b)}L${P(-off, c)}L${P(c, -off)}L${P(c + a, -off)}`;
};
const CORNERS = (
  [
    [1, 1, 0, 0],
    [-1, 1, 1000, 0],
    [-1, -1, 1000, VB_H],
    [1, -1, 0, VB_H],
  ] as const
).map(([sx, sy, ox, oy]) => ({
  key: `${ox}-${oy}`,
  bright: corner(sx, sy, ox, oy, 0, 84, 58),
  ghost: corner(sx, sy, ox, oy, 6, 44, 30),
  dx: -sx * 12,
  dy: -sy * 12,
}));

// segmented edge ticks (outside the frame): side scales with a gap around the mid registration
// chevrons, top/bottom graduations that leave the header notch and the dock gap clear
const sideTicks = (() => {
  let d = "";
  for (let i = 0; i < 26; i++) {
    const y = 60 + i * 17.5;
    if (i % 6 === 5 || Math.abs(y - MID) < 40) continue;
    const w = i % 6 === 0 ? 11 : 5;
    d += `M-9 ${y}h${-w}M1009 ${y}h${w}`;
  }
  return d;
})();
const edgeTicks = (() => {
  let d = "";
  for (let x = 60; x <= 940; x += 20) {
    const big = (x - 60) % 100 === 0;
    if (!(x > PANEL_TAB.x0 - 24 && x < PANEL_TAB.x1 + 24)) d += `M${x} -8v${big ? -8 : -3.5}`;
    if (!(x > DOCK_X0 - 10 && x < DOCK_X1 + 10)) d += `M${x} ${VB_H + 8}v${big ? 8 : 3.5}`;
  }
  return d;
})();
/** mid-edge registration: inward chevron (amber) + short double bar hugging the rim */
const midMarks = {
  bars: `M-4 ${MID - 30}V${MID - 10}M-4 ${MID + 10}V${MID + 30}M1004 ${MID - 30}V${MID - 10}M1004 ${MID + 10}V${MID + 30}`,
  chev: `M-22 ${MID - 6}L-14 ${MID}L-22 ${MID + 6}M1022 ${MID - 6}L1014 ${MID}L1022 ${MID + 6}`,
};
// corner reticles (inside): open crosshairs, each rotates in on its own centre
const RETICLES = [
  [56, 50],
  [944, 50],
  [944, VB_H - 50],
  [56, VB_H - 50],
].map(([x, y]) => `M${x! - 11} ${y}h7M${x! + 4} ${y}h7M${x} ${y! - 11}v7M${x} ${y! + 4}v7`);

/** Seed-stable decorative readouts for the callouts (no meaning claimed). */
function signalOf(seed: number) {
  let h = (seed ^ 0x51ed270b) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  h = (h ^ (h >>> 12)) >>> 0;
  return `−${(68 + (h % 2400) / 100).toFixed(1)} dBm`;
}
function sectorOf(view: ClaimView) {
  const l = parseFloat(view.coords.l) || 0;
  const b = parseFloat(view.coords.b) || 0;
  return `S${String(Math.floor((((l % 360) + 360) % 360) / 15)).padStart(2, "0")}·${b >= 0 ? "N" : "S"}${Math.min(9, Math.floor(Math.abs(b) / 10))}`;
}

function Callout({
  side,
  top,
  label,
  value,
  delay,
}: {
  side: "left" | "right";
  top: string;
  label: string;
  value: ReactNode;
  delay: number;
}) {
  const left = side === "left";
  // leader: panel-side node → elbow → long run under the label, drawn from the panel outward
  return (
    <div
      className={`cp-callout absolute flex items-center gap-2.5 ${left ? "right-full mr-[30px] flex-row" : "left-full ml-[30px] flex-row-reverse"}`}
      style={{
        top,
        transform: "translateY(-50%) scale(var(--kt, 1.2))",
        transformOrigin: left ? "right center" : "left center",
        ["--cd" as string]: `${delay}ms`,
      }}
    >
      <div
        className={`cp-callout-text font-mono leading-tight ${left ? "text-right" : "text-left"}`}
      >
        <p className="text-[0.5625rem] tracking-[0.3em] text-[#9fc9da]/50">{label}</p>
        <p className="mt-0.5 whitespace-nowrap text-[0.625rem] tracking-[0.18em] text-ivory/70">
          {value}
        </p>
      </div>
      <svg aria-hidden width="54" height="14" className="shrink-0 overflow-visible">
        <g transform={left ? undefined : "translate(54 0) scale(-1 1)"} fill="none" strokeWidth="1">
          <path
            className="cp-lead"
            pathLength={1}
            d="M54 7h-10l-7 -5H0"
            stroke="#9fc9da"
            strokeOpacity="0.5"
          />
          <path className="cp-lead-cap" d="M0 -1v6" stroke="#d3e0e7" strokeOpacity="0.55" />
          <rect
            className="cp-lead-node"
            x="51.5"
            y="4.5"
            width="5"
            height="5"
            stroke="#e2a463"
            strokeOpacity="0.9"
            transform="rotate(45 54 7)"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Console window (ui11 frame): dim double rim drawn outward from a shallow header notch (amber
 * boresight caret under the heading tape), bright chamfered corner pieces + ghost corners that
 * lock in from outside, an inner hairline that flickers on, side scales with mid registration
 * chevrons, open reticles that rotate in, and leader-line callouts (CH-01 / SIGNAL / SECTOR).
 * Every frame type has its own entrance. The render inside is clipped to the chamfer; a scan
 * line sweeps it once per stop. No sliders, no progress bars, no text on the frame edge.
 */
export function CivPanel({
  view,
  children,
  bare = false,
  callouts = true,
}: {
  /** ui17: false = no side callouts (the carousel stage sits against the screen's right edge) */
  callouts?: boolean;
  /** ui14 full-screen: no window frame — the render fills the screen, thin edge labels only */
  bare?: boolean;
  /** the header never names the civ (no auto names anywhere, chunk 8): coordinates only */
  view: ClaimView | null;
  children?: ReactNode;
}) {
  const ns = { vectorEffect: "non-scaling-stroke" as const };
  if (bare) return <CivFull view={view}>{children}</CivFull>;
  return (
    <div data-slot="civ-panel" className="civ-panel pointer-events-none relative h-full w-full">
      <div className="absolute inset-0 overflow-hidden bg-black" style={{ clipPath: CLIP }}>
        {children}
        <span key={view?.code ?? "none"} className="cp-scan" aria-hidden />
        <div className="cp-glow pointer-events-none absolute inset-0" />
      </div>
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 1000 ${VB_H}`}
        preserveAspectRatio="none"
      >
        <g fill="none" strokeWidth="1">
          {/* rim: two halves drawn outward from the notch apex */}
          {rimHalves.map((d) => (
            <path
              key={d}
              d={d}
              stroke="#a9cbd9"
              strokeOpacity="0.42"
              pathLength={1}
              {...ns}
              className="cp-draw"
            />
          ))}
          <path d={inner} stroke="#6fb6cf" strokeOpacity="0.26" {...ns} className="cp-flicker" />
          <g className="cp-spread" style={{ ["--cd" as string]: "520ms" }}>
            <path d={sideTicks} stroke="#9fc9da" strokeOpacity="0.4" {...ns} />
          </g>
          <g className="cp-spread is-x" style={{ ["--cd" as string]: "640ms" }}>
            <path d={edgeTicks} stroke="#9fc9da" strokeOpacity="0.32" {...ns} />
          </g>
          <path
            d={midMarks.bars}
            stroke="#d3e0e7"
            strokeOpacity="0.55"
            {...ns}
            className="cp-in"
            style={{ animationDelay: "760ms" }}
          />
          <path
            d={midMarks.chev}
            stroke="#e2a463"
            strokeOpacity="0.85"
            {...ns}
            className="cp-chev"
          />
          {/* corner pieces: bright L on the rim + ghost L outside, locking in from the diagonal */}
          {CORNERS.map((c, i) => (
            <g
              key={c.key}
              className="cp-lock"
              style={{
                ["--dx" as string]: `${c.dx}px`,
                ["--dy" as string]: `${c.dy}px`,
                ["--cd" as string]: `${240 + i * 90}ms`,
              }}
            >
              <path d={c.bright} stroke="#eaf2f6" strokeOpacity="0.92" strokeWidth="1.5" {...ns} />
              <path d={c.ghost} stroke="#9fc9da" strokeOpacity="0.38" {...ns} />
            </g>
          ))}
          {RETICLES.map((d, i) => (
            <path
              key={d}
              d={d}
              stroke="#d3e0e7"
              strokeOpacity="0.4"
              {...ns}
              className="cp-reticle"
              style={{ ["--cd" as string]: `${900 + i * 70}ms` }}
            />
          ))}
          {/* boresight caret in the header notch + ember accents below / above the corners */}
          <path
            d={`M492 ${-PANEL_TAB.r + 3}L500 -3L508 ${-PANEL_TAB.r + 3}`}
            stroke="#f0b878"
            strokeOpacity="0.95"
            {...ns}
            className="cp-caret"
          />
          <path
            d={`M0 ${CH + 66}V${CH + 112}M1000 ${VB_H - CH - 66}V${VB_H - CH - 112}M${PANEL_TAB.x0 - 6} 0H${PANEL_TAB.x0 - 46}M${PANEL_TAB.x1 + 6} 0H${PANEL_TAB.x1 + 46}`}
            stroke="#e2a463"
            strokeOpacity="0.85"
            pathLength={1}
            {...ns}
            className="cp-draw cp-d3"
          />
        </g>
      </svg>

      {/* callouts in the side gutters */}
      {callouts ? (
        <>
          <Callout side="left" top="12%" label="CH-01" value="实时渲染 · LIVE" delay={1000} />
          <Callout
            side="left"
            top="66%"
            label="SIGNAL"
            value={view ? signalOf(view.seed) : "—"}
            delay={1120}
          />
          <Callout
            side="right"
            top="90%"
            label="SECTOR"
            value={view ? sectorOf(view) : "—"}
            delay={1240}
          />
        </>
      ) : null}
      <div className="cp-k absolute left-[3.6%] top-[4.2%] z-10 origin-top-left">
        <div className="flex items-baseline gap-3 font-display text-micro tracking-[0.22em] text-cyan/80">
          <span className="cp-in" style={{ animationDelay: "700ms" }}>
            实时渲染
          </span>
          <span className="cp-in text-muted" style={{ animationDelay: "780ms" }}>
            LIVE
          </span>
        </div>
      </div>
      {view ? (
        <div
          key={`c-${view.code}`}
          className="cp-k absolute right-[3.6%] top-[4.2%] z-10 origin-top-right font-mono text-micro tracking-[0.16em] text-cyan/70"
        >
          <DecodeText
            text={`${view.coords.l} ${view.coords.b} · ${view.coords.dist}`}
            delay={200}
          />
        </div>
      ) : null}
    </div>
  );
}

/** thin edge label (no box): hairline tick toward the screen centre */
function EdgeLabel({
  side,
  top,
  label,
  value,
  delay,
}: {
  side: "left" | "right";
  top: string;
  label: string;
  value: ReactNode;
  delay: number;
}) {
  const left = side === "left";
  return (
    <div
      className={`cp-edge absolute flex items-center gap-2.5 ${left ? "flex-row" : "flex-row-reverse"}`}
      data-slot="edge-label"
      style={{
        top,
        [left ? "left" : "right"]: "4.6vw",
        transform: "translateY(-50%) scale(var(--kt, 1.2))",
        transformOrigin: left ? "left center" : "right center",
        ["--cd" as string]: `${delay}ms`,
      }}
    >
      <div className={`font-mono leading-tight ${left ? "text-left" : "text-right"}`}>
        <p className="text-[0.5625rem] tracking-[0.3em] text-[#9fc9da]/55">{label}</p>
        <p className="mt-0.5 whitespace-nowrap text-[0.625rem] tracking-[0.18em] text-ivory/75">
          {value}
        </p>
      </div>
      <svg aria-hidden width="34" height="10" className="shrink-0 overflow-visible">
        <g transform={left ? undefined : "translate(34 0) scale(-1 1)"} fill="none" strokeWidth="1">
          <path d="M0 5h26" stroke="#9fc9da" strokeOpacity="0.45" />
          <path d="M28 2l4 3l-4 3" stroke="#e2a463" strokeOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
}

/**
 * ui14 full-screen civ view: 猪's render fills the whole screen (no window, no frame). Only a soft
 * edge vignette (legibility of the edge HUD), the one-shot scan line, and thin edge labels —
 * header (实时渲染 · LIVE / coordinates) under the heading tape, CH-01 / SIGNAL left, SECTOR right.
 * Nothing sits over the centre subject.
 */
function CivFull({ view, children }: { view: ClaimView | null; children?: ReactNode }) {
  return (
    <div
      data-slot="civ-panel"
      data-full="1"
      className="civ-panel civ-full pointer-events-none absolute inset-0"
    >
      <div className="absolute inset-0 overflow-hidden bg-black">
        {children}
        <span key={view?.code ?? "none"} className="cp-scan" aria-hidden />
        <div className="cf-vignette pointer-events-none absolute inset-0" aria-hidden />
      </div>
      <div
        className="cp-k absolute left-[4.6vw] top-[7.4vh] z-10 origin-top-left"
        data-slot="edge-head"
      >
        <div className="flex items-baseline gap-3 font-display text-micro tracking-[0.22em] text-cyan/85">
          <span className="cp-in" style={{ animationDelay: "500ms" }}>
            实时渲染
          </span>
          <span className="cp-in text-muted" style={{ animationDelay: "580ms" }}>
            LIVE
          </span>
          <span className="cf-rule cp-in" style={{ animationDelay: "640ms" }} aria-hidden />
        </div>
      </div>
      {view ? (
        <div
          key={`c-${view.code}`}
          className="cp-k absolute right-[4.6vw] top-[7.4vh] z-10 origin-top-right font-mono text-micro tracking-[0.16em] text-cyan/75"
          data-slot="edge-head"
        >
          <DecodeText
            text={`${view.coords.l} ${view.coords.b} · ${view.coords.dist}`}
            delay={200}
          />
        </div>
      ) : null}
      <EdgeLabel side="left" top="22%" label="CH-01" value="实时渲染 · LIVE" delay={700} />
      <EdgeLabel
        side="left"
        top="74%"
        label="SIGNAL"
        value={view ? signalOf(view.seed) : "—"}
        delay={820}
      />
      <EdgeLabel
        side="right"
        top="22%"
        label="SECTOR"
        value={view ? sectorOf(view) : "—"}
        delay={940}
      />
    </div>
  );
}
