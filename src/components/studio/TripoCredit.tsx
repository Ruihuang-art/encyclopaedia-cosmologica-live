import { useEffect, useRef, useState } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import { TRIPO_CREDIT } from "@/lib/studio-config";
import { ignoreSecondaryPointer } from "@/lib/studio-touch";

/**
 * Tripo credit badge (ui11): lives in the bottom HUD bar, centred between the cockpit readouts
 * (never on the panel frame or the heading tape). Hairline corner brackets that converge from the
 * sides + a faint rail, reading 「3D 模型由 Tripo 生成」. The word "Tripo" is the entry point
 * (amber, gentle pulse, bracket + underline on hover/focus); the whole badge is one button
 * (keyboard: Tab + Enter/Space; touch: enlarged hit area) that opens the Tripo card.
 */
export function TripoBadge({ onOpen }: { onOpen: () => void }) {
  const { line, word } = TRIPO_CREDIT;
  const at = line.indexOf(word);
  const pre = at >= 0 ? line.slice(0, at) : `${line} `;
  const post = at >= 0 ? line.slice(at + word.length) : "";
  return (
    <button
      type="button"
      data-slot="tripo-cta"
      aria-haspopup="dialog"
      aria-label={`${line} · 查看 ${TRIPO_CREDIT.name}`}
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      data-primary-tap
      onPointerDownCapture={ignoreSecondaryPointer}
      className="tripo-badge pointer-events-auto relative flex min-h-11 cursor-pointer select-none items-center px-3 py-1.5 touch-manipulation opacity-70 hover:opacity-100 focus-visible:opacity-100"
    >
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <g fill="none" stroke="#d0dee6" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {/* converging corner brackets (left / right), faint centre rails, amber end ticks */}
          <path
            className="tb-br tb-l"
            d="M4 0H0V100H4"
            strokeOpacity="0.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="tb-br tb-r"
            d="M96 0H100V100H96"
            strokeOpacity="0.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="tb-rail"
            d="M9 100H91"
            stroke="#9fc9da"
            strokeOpacity="0.28"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="tb-rail tb-d2"
            d="M9 0H91"
            stroke="#9fc9da"
            strokeOpacity="0.14"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="tb-tick"
            d="M-3 38V62M103 38V62"
            stroke="#e2a463"
            strokeOpacity="0.85"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
      <span
        aria-hidden
        className="tb-text whitespace-nowrap font-sans text-[0.6875rem] tracking-[0.14em] text-ivory/75"
      >
        <DecodeText text={pre.trimEnd()} delay={900} duration={600} />
        <span className="tb-word mx-[0.7em]" aria-hidden>
          <span className="tb-glow" />
          {word}
        </span>
        {post.trim() ? <DecodeText text={post.trim()} delay={1150} duration={500} /> : null}
      </span>
    </button>
  );
}

/** Module matrix → one SVG path (bundled qrcode lib, runs offline in the kiosk). */
export function useQrPath(text: string | null) {
  const [qr, setQr] = useState<{ d: string; n: number } | null>(null);
  useEffect(() => {
    let live = true;
    if (!text) {
      setQr(null);
      return;
    }
    void import("qrcode").then((QR) => {
      const m = QR.create(text, { errorCorrectionLevel: "M" }).modules;
      let d = "";
      for (let y = 0; y < m.size; y++)
        for (let x = 0; x < m.size; x++) if (m.get(x, y)) d += `M${x} ${y}h1v1h-1z`;
      if (live) setQr({ d, n: m.size });
    });
    return () => {
      live = false;
    };
  }, [text]);
  return qr;
}

/**
 * Tripo card: hairline HUD plate with a per-structure entrance; close button, tap outside,
 * and auto-close after TRIPO_CREDIT.idleCloseMs without a touch (any touch in the card restarts it).
 */
export function TripoCard({ onClose, onTouch }: { onClose: () => void; onTouch?: () => void }) {
  const qr = useQrPath(TRIPO_CREDIT.url);
  const last = useRef(Date.now());
  const [closing, setClosing] = useState(false);
  const close = useRef(() => {});
  close.current = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 260);
  };
  // `?cardidle=<s>` = QA-only override (software-GL screenshots take longer than 20 s)
  const idleMs = useRef(
    (() => {
      const v = Number(new URLSearchParams(window.location.search).get("cardidle"));
      return v >= 5 && v <= 900 ? v * 1000 : TRIPO_CREDIT.idleCloseMs;
    })(),
  );
  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() - last.current > idleMs.current) close.current();
    }, 500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  const touch = () => {
    last.current = Date.now();
    onTouch?.();
  };
  return (
    <div
      className={`tripo-scrim fixed inset-0 z-40 flex items-center justify-center ${closing ? "is-closing" : ""}`}
      onPointerDown={(e) => {
        e.stopPropagation();
        onTouch?.();
        if (e.target === e.currentTarget) close.current();
      }}
    >
      {/* scaled with the console (--k) so the card keeps its share of the screen */}
      <div className="tripo-card-k" style={{ transform: "scale(var(--kt, 1.2))" }}>
        <section
          role="dialog"
          aria-modal="true"
          aria-label={TRIPO_CREDIT.name}
          data-slot="tripo-card"
          className="tripo-card relative w-[min(34rem,90vw)] px-9 pb-8 pt-9"
          onPointerDown={(e) => {
            e.stopPropagation();
            touch();
          }}
        >
          <svg
            aria-hidden
            className="absolute inset-0 h-full w-full overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
              <rect
                className="tc-draw"
                pathLength={1}
                x="0"
                y="0"
                width="100"
                height="100"
                stroke="#9fc9da"
                strokeOpacity="0.28"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="tc-draw tc-d2"
                pathLength={1}
                d="M0 14V0h9M91 0h9v14M100 86v14h-9M9 100H0V86"
                stroke="#d3e0e7"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="tc-draw tc-d3"
                pathLength={1}
                d="M9 0h22"
                stroke="#e2a463"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </svg>
          <button
            type="button"
            aria-label="关闭"
            onClick={() => close.current()}
            className="tc-in absolute right-3 top-3 grid h-10 w-10 place-items-center text-muted hover:text-ivory"
            style={{ animationDelay: "500ms" }}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>
          <p
            className="tc-in font-display text-micro tracking-[0.24em] text-path"
            style={{ animationDelay: "350ms" }}
          >
            3D 模型合作 · SPONSOR
          </p>
          <span
            className="tc-in mt-1 block h-px w-14 bg-[#e2a463]"
            style={{ animationDelay: "420ms" }}
          />
          <div className="mt-6 flex items-center gap-8">
            <div className="min-w-0 flex-1">
              <p
                className="tc-in tc-name text-4xl font-medium tracking-[0.12em] text-ivory"
                style={{ animationDelay: "520ms" }}
              >
                {TRIPO_CREDIT.name}
              </p>
              <p
                className="tc-in mt-1 font-display text-micro tracking-[0.3em] text-cyan/70"
                style={{ animationDelay: "600ms" }}
              >
                {TRIPO_CREDIT.nameSub}
              </p>
              <p
                className="tc-in mt-5 font-sans text-base tracking-[0.08em] text-ivory/90"
                style={{ animationDelay: "700ms" }}
              >
                {TRIPO_CREDIT.description}
              </p>
              <p
                className="tc-in mt-4 font-mono text-sm tracking-[0.12em] text-cyan"
                style={{ animationDelay: "800ms" }}
              >
                {TRIPO_CREDIT.urlLabel}
              </p>
              <p
                className="tc-in mt-1 font-sans text-2xs tracking-[0.14em] text-muted"
                style={{ animationDelay: "860ms" }}
              >
                扫码访问官网
              </p>
            </div>
            <div
              className="tc-in relative shrink-0 p-2"
              style={{ animationDelay: "650ms" }}
              data-slot="tripo-qr"
            >
              <span className="absolute inset-0 border border-[#9fc9da]/30" aria-hidden />
              <div className="bg-[#e9f1f4] p-2">
                {qr ? (
                  <svg
                    viewBox={`0 0 ${qr.n} ${qr.n}`}
                    className="block h-36 w-36"
                    shapeRendering="crispEdges"
                    aria-label={TRIPO_CREDIT.url}
                  >
                    <path d={qr.d} fill="#03050a" />
                  </svg>
                ) : (
                  <div className="h-36 w-36" />
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
