/**
 * Award-level loading / transit overlays inside the civ panel (no progress bars).
 * Hairline reticle + sweep; text via DecodeText. Used for IN TRANSIT / LINKING / SCAN.
 */
import { DecodeText } from "@/components/hud/DecodeText";

export type PanelStageKind = "transit" | "linking" | "scan";

const COPY: Record<PanelStageKind, { title: string; tone: string }> = {
  transit: { title: "跃迁至坐标 · IN TRANSIT", tone: "text-cyan/80" },
  linking: { title: "接收实时渲染 · LINKING", tone: "text-cyan/85" },
  scan: { title: "正在侦测空坐标 · SCAN", tone: "text-cyan" },
};

export function PanelStage({
  kind,
  line,
  lineKey,
}: {
  kind: PanelStageKind;
  /** secondary mono line (coords) */
  line: string;
  lineKey?: string | number;
}) {
  const c = COPY[kind];
  return (
    <div
      className="panel-stage absolute inset-0 grid place-items-center text-center"
      data-slot="panel-stage"
      data-kind={kind}
    >
      <div className="panel-stage-veil absolute inset-0" aria-hidden />
      <svg
        aria-hidden
        className="panel-stage-ring pointer-events-none absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        viewBox="0 0 100 100"
      >
        <g fill="none" strokeWidth="0.7">
          <circle
            className="ps-spin"
            cx="50"
            cy="50"
            r="42"
            stroke="#9fc9da"
            strokeOpacity="0.45"
            strokeDasharray="1.5 5"
          />
          <circle cx="50" cy="50" r="28" stroke="#6fb6cf" strokeOpacity="0.28" />
          <path
            d="M50 4v8M50 88v8M4 50h8M88 50h8"
            stroke="#d3e0e7"
            strokeOpacity="0.55"
          />
          <path
            d="M28 28l5 5M72 28l-5 5M28 72l5-5M72 72l-5-5"
            stroke="#e2a463"
            strokeOpacity="0.75"
          />
          <circle cx="50" cy="50" r="2.2" stroke="#e2a463" strokeOpacity="0.9" />
        </g>
      </svg>
      {/* copy sits above the 38% reticle (top edge is 69% from the bottom).
          Centered copy used to paint through the reticle's centre pip. */}
      <div className="pointer-events-none absolute left-1/2 z-[1] w-max -translate-x-1/2 whitespace-nowrap px-6 text-center bottom-[calc(69%+18px)]">
        <p className={`font-display text-micro tracking-[0.3em] ${c.tone}`}>
          <DecodeText key={kind} text={c.title} duration={kind === "scan" ? 900 : 700} />
        </p>
        <p
          className={`mt-2.5 font-mono tracking-[0.18em] ${
            kind === "scan" ? "text-sm text-path-hot" : "text-xs text-ivory/70"
          }`}
        >
          <DecodeText key={lineKey ?? line} text={line} duration={kind === "scan" ? 1400 : 800} />
        </p>
        {kind === "scan" ? (
          <span className="ps-scan-rule mx-auto mt-4 block h-px w-24 bg-gradient-to-r from-transparent via-[#e2a463]/80 to-transparent" />
        ) : null}
      </div>
    </div>
  );
}
