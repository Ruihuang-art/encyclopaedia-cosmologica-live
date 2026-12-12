/**
 * Lightweight CSS/SVG stand-in for 猪's iframe when `?nociv=1` (box / SwiftShader).
 * Seed-stable décor only — never replaces the real iframe path on a GPU kiosk.
 */
import { useEffect, useMemo, useRef } from "react";

function hash(seed: number) {
  let h = (seed ^ 0x51ed270b) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  return (h ^ (h >>> 12)) >>> 0;
}

export function CivStub({
  seed,
  hold = false,
  onReady,
  className,
}: {
  seed: number;
  hold?: boolean;
  onReady?: (seed: number) => void;
  className?: string;
}) {
  const s = seed >>> 0;
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const look = useMemo(() => {
    const h = hash(s);
    const hue = 180 + (h % 40); // cyan–teal family
    const hue2 = 24 + ((h >>> 8) % 28); // amber cliff
    const rot = ((h >>> 16) % 360) - 180;
    return { hue, hue2, rot, a: 0.35 + ((h >>> 4) % 40) / 100 };
  }, [s]);

  useEffect(() => {
    if (hold) return;
    const id = window.setTimeout(() => readyRef.current?.(s), 280);
    return () => window.clearTimeout(id);
  }, [s, hold]);

  return (
    <div
      className={className ?? "absolute inset-0"}
      data-slot="civ-stub"
      aria-hidden
      style={{
        background: `
          radial-gradient(ellipse 55% 48% at 48% 42%, hsla(${look.hue}, 55%, 38%, ${look.a}) 0%, transparent 62%),
          radial-gradient(ellipse 40% 55% at 62% 58%, hsla(${look.hue2}, 70%, 42%, 0.22) 0%, transparent 55%),
          radial-gradient(ellipse 80% 70% at 50% 50%, #05080e 0%, #02040a 100%)
        `,
      }}
    >
      {/* star dust */}
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 100 56" preserveAspectRatio="none">
        {Array.from({ length: 48 }, (_, i) => {
          const r = hash(s + i * 97);
          const x = (r % 1000) / 10;
          const y = ((r >>> 10) % 560) / 10;
          const o = 0.25 + ((r >>> 20) % 60) / 100;
          return <circle key={i} cx={x} cy={y} r={((r >>> 26) % 3) * 0.12 + 0.08} fill="#d8e8f0" fillOpacity={o} />;
        })}
      </svg>
      {/* hairline reticle — seed-stable rotation */}
      <div
        className="civ-stub-reticle absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2"
        style={{ transform: `translate(-50%, -50%) rotate(${look.rot * 0.08}deg)` }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <g fill="none" stroke="#9fc9da" strokeWidth="0.6" strokeOpacity="0.55">
            <circle cx="50" cy="50" r="38" strokeDasharray="2 4" className="civ-stub-spin" />
            <circle cx="50" cy="50" r="22" strokeOpacity="0.35" />
            <path d="M50 8v10M50 82v10M8 50h10M82 50h10" strokeOpacity="0.7" />
            <path d="M32 32l6 6M68 32l-6 6M32 68l6-6M68 68l-6-6" stroke="#e2a463" strokeOpacity="0.7" />
            <circle cx="50" cy="50" r="3" stroke="#e2a463" strokeOpacity="0.85" />
          </g>
        </svg>
      </div>
      <p className="absolute bottom-[8%] left-0 right-0 text-center font-mono text-[10px] tracking-[0.28em] text-[#9fc9da]/45">
        STUB · ?nociv=1 · SEED {s}
      </p>
    </div>
  );
}
