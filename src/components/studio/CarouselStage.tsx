import { useEffect, useRef, useState, type ReactNode } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import { mapAnchor } from "@/lib/map-lite";
import type { ClaimView } from "@/lib/claims";
import { discoveryTime } from "./CivDossier";
import { CivPanel } from "./CivPanel";

/**
 * ui15 carousel stage: the stop's LIVE 3D civ in a big framed display on the right (PANEL_W wide,
 * 16:9), the full-quality star map visible and flying on the left. Map ↔ 3D are linked: a leader
 * runs from the stop's marker (mapAnchor, projected in the map's own render loop — written straight
 * to the SVG, no React per frame) into the display's left edge; it draws in once the flight has
 * settled, together with the 3D cross-fade (CivShowcase `hold`). Info strip under the display:
 * coordinates / 发现者 / 发现于, 进入观测, 探索新文明, Tripo credit.
 */
export function CarouselStage({
  view,
  ready,
  panelW,
  children,
  tripo,
  onExplore,
  hint = false,
  onHintEnd,
}: {
  view: ClaimView;
  /** the map has arrived + settled at this stop (leader + 3D promotion) */
  ready: boolean;
  panelW: string;
  children: ReactNode;
  tripo?: ReactNode;
  onExplore: () => void;
  /** first-visit touch hint over the nebula. Parent clears it after ~6s or a real drag. */
  hint?: boolean;
  onHintEnd?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const lead = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let r = el.getBoundingClientRect();
    let lx = -1;
    let ly = -1;
    const place = (force = false) => {
      if (!mapAnchor.ok) return;
      const ax = mapAnchor.x;
      const ay = mapAnchor.y;
      if (!force && Math.abs(ax - lx) < 0.25 && Math.abs(ay - ly) < 0.25) return;
      lx = ax;
      ly = ay;
      const ex = r.left;
      const ey = Math.max(r.top + r.height * 0.18, Math.min(r.bottom - r.height * 0.18, ay));
      const mx = ax + Math.min((ex - ax) * 0.4, Math.abs(ey - ay) + 18);
      lead.current?.setAttribute(
        "d",
        `M${ax.toFixed(1)} ${ay.toFixed(1)}L${mx.toFixed(1)} ${ey.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`,
      );
      dot.current?.setAttribute("transform", `translate(${ax.toFixed(1)} ${ay.toFixed(1)})`);
    };
    const ro = new ResizeObserver(() => {
      r = el.getBoundingClientRect();
      place(true);
    });
    ro.observe(el);
    const cb = () => place();
    mapAnchor.listeners.add(cb);
    place(true);
    return () => {
      ro.disconnect();
      mapAnchor.listeners.delete(cb);
    };
  }, []);
  const when = discoveryTime(view.createdAt);
  useEffect(() => {
    if (!hint || !onHintEnd) return;
    const id = window.setTimeout(onHintEnd, 6000);
    return () => window.clearTimeout(id);
  }, [hint, onHintEnd]);
  return (
    <>
      <svg
        aria-hidden
        className={`cs-lead pointer-events-none absolute inset-0 z-[7] h-full w-full overflow-visible ${ready ? "is-on" : ""}`}
      >
        <path
          ref={lead}
          key={`l-${view.code}`}
          className="cs-lead-path"
          pathLength={1}
          fill="none"
        />
        <g ref={dot} key={`d-${view.code}`}>
          <circle className="cs-ring" r="14" fill="none" />
          <circle className="cs-ring2" r="22" fill="none" strokeDasharray="2 5" />
          <circle className="cs-core" r="2.4" />
        </g>
      </svg>
      <div
        className="carousel-stage pointer-events-none absolute right-[3vw] top-[9vh] z-[7]"
        data-slot="carousel-stage"
        style={{ width: panelW }}
      >
        <div
          ref={box}
          className="cs-panel relative aspect-video w-full"
          data-slot="stage-panel"
          data-civ-touch-surface
        >
          {/* ui17: the ui11 premium frame (rim, notch, corners, reticles) drawn OVER the live iframe */}
          <CivPanel view={view} callouts={false}>
            {children}
          </CivPanel>
          <NebulaTouchHint show={hint} />
        </div>
        <div
          key={`s-${view.code}`}
          className="cs-strip pointer-events-auto relative mt-[2.2vh] grid items-center gap-[1.6vw] px-6 py-3"
          data-slot="stage-strip"
        >
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <g fill="none" vectorEffect="non-scaling-stroke">
              <rect
                x="0"
                y="0"
                width="100"
                height="100"
                className="cs-s-rim"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 22V0h3M97 0h3v22M100 78v22h-3M3 100H0V78"
                className="cs-s-corner"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M8 0h14" className="cs-s-ember" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          <dl className="grid grid-cols-[3.5rem_1fr] gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em]">
            <dt className="text-muted">坐标</dt>
            <dd className="whitespace-nowrap text-cyan">
              <DecodeText text={`${view.coords.l} ${view.coords.b}`} delay={120} />{" "}
              <span className="text-muted">{view.coords.dist}</span>
            </dd>
            <dt className="text-muted">发现者</dt>
            <dd className="font-sans tracking-[0.1em] text-ivory">
              {view.nickname?.trim() || "匿名观测者"}
            </dd>
            {when ? (
              <>
                <dt className="text-muted">发现于</dt>
                <dd className="text-cyan/90">{when}</dd>
              </>
            ) : null}
          </dl>
          <ExploreCta onExplore={onExplore} />
          {tripo ? <span aria-hidden className="cs-divider" data-slot="strip-divider" /> : null}
          {tripo ? (
            <div className="justify-self-end" data-slot="tripo-slot">
              {tripo}
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

/**
 * Thin HUD over the carousel nebula (not the camera GestureHud). Shown once on enter,
 * fades after ~6s or when the parent hears a real drag on the civ surface.
 * pointer-events none so it never steals 探索新文明 or the nebula.
 */
function NebulaTouchHint({ show }: { show: boolean }) {
  const [phase, setPhase] = useState<"off" | "in" | "on" | "leave">("off");
  useEffect(() => {
    let live = true;
    if (!show) {
      setPhase((p) => (p === "off" ? "off" : "leave"));
      const id = window.setTimeout(() => {
        if (live) setPhase("off");
      }, 720);
      return () => {
        live = false;
        window.clearTimeout(id);
      };
    }
    setPhase("in");
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => {
        if (live) setPhase("on");
      });
    });
    return () => {
      live = false;
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [show]);
  if (phase === "off") return null;
  return (
    <div
      className={`cs-touch-hint pointer-events-none absolute bottom-[7%] left-1/2 z-20 w-max -translate-x-1/2 text-center ${phase === "on" ? "is-on" : ""}`}
      data-slot="nebula-touch-hint"
      data-state={phase === "on" ? "on" : phase === "leave" ? "leave" : "in"}
      aria-hidden
    >
      <span className="cs-hint-rule" />
      <p className="font-display text-micro tracking-[0.28em] text-[#d7e7ee]/88">单指拖动旋转 · 双指缩放</p>
      <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.34em] text-[#e2a463]/80">触摸星云文明</p>
    </div>
  );
}

/**
 * ui16 primary call-to-action: amber hairline plate with corner brackets that breathe (opacity /
 * transform only), a reticle whose dashed ring turns slowly, invitation copy and a bracketed pip
 * (non-directional, ui18).
 * Visibly the main action next to the 3D display; Tripo stays a small secondary credit.
 */
function ExploreCta({ onExplore }: { onExplore: () => void }) {
  return (
    <button
      type="button"
      onClick={onExplore}
      data-primary-tap
      data-slot="stage-explore"
      className="cta-explore group relative flex h-[4.75rem] w-[25rem] items-center gap-4 px-5 text-left touch-manipulation focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f0b878]/80"
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <rect className="cx-box" x="0.5" y="0.5" width="99.6%" height="98%" fill="none" />
      </svg>
      <span aria-hidden className="cx-c tl" />
      <span aria-hidden className="cx-c tr" />
      <span aria-hidden className="cx-c bl" />
      <span aria-hidden className="cx-c br" />
      <span aria-hidden className="cx-sweep" />
      <svg
        aria-hidden
        viewBox="0 0 48 48"
        className="cx-ico relative h-11 w-11 shrink-0 overflow-visible"
      >
        <g fill="none" strokeWidth="1.2">
          <circle cx="24" cy="24" r="17" className="cx-ring" strokeDasharray="3 5" />
          <circle cx="24" cy="24" r="8.5" className="cx-core" />
          <path d="M24 1v8M24 39v8M1 24h8M39 24h8" className="cx-tick" />
          <circle cx="24" cy="24" r="2.2" className="cx-dot" stroke="none" />
        </g>
      </svg>
      <span className="relative min-w-0 flex-1">
        <span className="block font-display text-micro tracking-[0.24em] text-[#f0b878]">
          轻触开始 · TAP TO BEGIN
        </span>
        <span className="mt-0.5 block font-sans text-[1.35rem] leading-tight tracking-[0.14em] text-ivory">
          探索新文明
        </span>
        <span className="mt-0.5 block font-sans text-xs tracking-[0.18em] text-cyan/80">
          发现属于你的文明
        </span>
      </span>
      {/* ui18: non-directional end mark (bracketed lock pip) — the old chevron run pointed at Tripo */}
      <svg aria-hidden viewBox="0 0 22 30" className="cx-end relative h-7 w-5 shrink-0">
        <path d="M6 2H2v26h4M16 2h4v26h-4" fill="none" strokeWidth="1" className="cx-tick" />
        <rect x="8.5" y="12.5" width="5" height="5" className="cx-pip" />
      </svg>
    </button>
  );
}
