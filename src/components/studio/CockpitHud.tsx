import { useEffect, useRef } from "react";
import { useNav } from "@/lib/nav-store";

/**
 * Decorative spaceship-cockpit HUD for the studio (thin-line, low contrast). Lives only in the
 * free margins: screen corners, a heading tape above the panel, a pitch ladder in the left
 * gutter and a readout strip under the panel. Numbers follow the map flight telemetry
 * (CameraRig → nav.telemetry) and hold while the map holds. No progress bars, no sliders.
 */
export function CockpitHud({
  target,
  panelW = "min(62.4vw, 103.2vh)",
  dockFrac = 0.72,
}: {
  target: { l: string; b: string; dist: string } | null;
  /** centered console width (CSS length) and dock fraction: readouts stay clear of the dock */
  panelW?: string;
  dockFrac?: number;
}) {
  const tape = useRef<SVGGElement>(null);
  const hdg = useRef<HTMLSpanElement>(null);
  const pit = useRef<HTMLSpanElement>(null);
  const rng = useRef<HTMLSpanElement>(null);
  const vel = useRef<HTMLSpanElement>(null);
  const eta = useRef<HTMLSpanElement>(null);
  const mode = useRef<HTMLSpanElement>(null);
  const ladder = useRef<SVGGElement>(null);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    let prev = 0;
    let h = 0;
    let p = 0;
    let th = 0;
    let tp = 0;
    let sh = NaN;
    let sp0 = NaN;
    // ui13: the heading tape + pitch ladder glide every frame (frame-rate independent easing,
    // writes only when they move ≥ 0.02° — nothing repaints while the camera holds); the text
    // readouts stay throttled to ~9 Hz (was: everything stepped at 9 Hz → visible judder in flight)
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      // skip work while the tab is hidden (kiosk screensaver / background tab)
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      const dt = prev ? Math.min(0.1, (t - prev) / 1000) : 0.016;
      prev = t;
      const { telemetry, phase } = useNav.getState();
      const c = telemetry?.cam;
      if (c) {
        const r = Math.hypot(c.x, c.y, c.z) || 1;
        th = ((Math.atan2(c.x, c.z) * 180) / Math.PI + 360) % 360;
        tp = (Math.asin(Math.max(-1, Math.min(1, c.y / r))) * 180) / Math.PI;
      }
      const k = 1 - Math.exp(-dt * 4.2);
      h += (((((th - h) % 360) + 540) % 360) - 180) * k;
      p += (tp - p) * k;
      const hh = (h + 360) % 360;
      if (!(Math.abs(hh - sh) < 0.02)) {
        sh = hh;
        tape.current?.setAttribute("transform", `translate(${(-hh * 4).toFixed(2)} 0)`);
      }
      if (!(Math.abs(p - sp0) < 0.02)) {
        sp0 = p;
        ladder.current?.setAttribute("transform", `translate(0 ${(p * 3).toFixed(2)})`);
      }
      if (t - last < 110) return;
      last = t;
      const flying = phase === "transit" && telemetry != null && telemetry.progress < 1;
      if (c && rng.current) {
        const v = `${((Math.hypot(c.x, c.y, c.z) || 1) * 0.1).toFixed(2)} kly`;
        if (rng.current.textContent !== v) rng.current.textContent = v;
      }
      const set = (el: HTMLElement | null, v: string) => {
        if (el && el.textContent !== v) el.textContent = v;
      };
      set(hdg.current, hh.toFixed(1).padStart(5, "0") + "°");
      set(pit.current, `${p >= 0 ? "+" : "−"}${Math.abs(p).toFixed(1)}°`);
      const sp = flying && telemetry ? telemetry.speed : 0;
      set(vel.current, `${(sp * 0.0213).toFixed(3)} c`);
      set(eta.current, flying && telemetry ? `${telemetry.remaining.toFixed(1)}` : "0.0");
      if (mode.current) {
        set(mode.current, flying ? "跃迁中 · CRUISE" : "定点 · HOLD");
        const f = flying ? "1" : "0";
        if (mode.current.dataset.flight !== f) mode.current.dataset.flight = f;
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // heading tape: 0..720° drawn twice so any heading has ticks on both sides
  const ticks: string[] = [];
  const labels: { x: number; t: string }[] = [];
  for (let d = -180; d <= 900; d += 5) {
    const x = d * 4;
    ticks.push(`M${x} 0v${d % 30 === 0 ? 9 : d % 10 === 0 ? 5 : 3}`);
    if (d % 30 === 0) labels.push({ x, t: String(((d % 360) + 360) % 360).padStart(3, "0") });
  }
  const rungs: string[] = [];
  for (let a = -60; a <= 60; a += 5) rungs.push(`M0 ${-a * 3}h${a % 15 === 0 ? 10 : 5}`);

  const side = `calc(47vw - ${(dockFrac / 2).toFixed(3)} * ${panelW} - 3vw)`;
  return (
    <div
      className="cockpit-hud pointer-events-none absolute inset-0 z-[6] select-none"
      aria-hidden
      data-slot="cockpit-hud"
    >
      {/* screen corners: double L (bright inner + ghost outer) snapping in from outside */}
      {(
        [
          ["left-2.5 top-2.5", "M0 26V0H26", "M5 34V5H34", -8, -8],
          ["right-2.5 top-2.5", "M40 26V0H14", "M35 34V5H6", 8, -8],
          ["bottom-2.5 right-2.5", "M40 14V40H14", "M35 6V35H6", 8, 8],
          ["bottom-2.5 left-2.5", "M0 14V40H26", "M5 6V35H34", -8, 8],
        ] as const
      ).map(([pos, d, ghost, dx, dy], i) => (
        <svg
          key={pos}
          viewBox="0 0 40 40"
          className={`ck-corner absolute ${pos} overflow-visible`}
          style={{
            width: "calc(40px * var(--k, 1.2))",
            height: "calc(40px * var(--k, 1.2))",
            ["--dx" as string]: `${dx}px`,
            ["--dy" as string]: `${dy}px`,
            ["--cd" as string]: `${100 + i * 80}ms`,
          }}
        >
          <path
            d={d}
            fill="none"
            stroke="#d3e0e7"
            strokeOpacity="0.45"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={ghost}
            fill="none"
            stroke="#9fc9da"
            strokeOpacity="0.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ))}

      {/* heading tape, above the panel, inside a hairline housing (end brackets + centre window) */}
      <div
        className="ck-in ck-tape absolute left-[33vw] top-[1.4vh] w-[34vw] opacity-75"
        style={{ animationDelay: "420ms" }}
      >
        <svg
          className="block w-full overflow-hidden"
          style={{ height: "calc(30px * var(--k, 1.2))" }}
          viewBox="-240 0 480 30"
          preserveAspectRatio="xMidYMin meet"
        >
          <g ref={tape}>
            <path
              d={ticks.join("")}
              stroke="#9fc9da"
              strokeOpacity="0.55"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
            {labels.map((l) => (
              <text
                key={l.x}
                x={l.x}
                y={22}
                fill="#9fc9da"
                fillOpacity="0.6"
                fontSize="8"
                textAnchor="middle"
                fontFamily="ui-monospace, monospace"
                letterSpacing="1"
              >
                {l.t}
              </text>
            ))}
          </g>
          <path
            d="M-5 0l5 6l5-6"
            fill="none"
            stroke="#e2a463"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-240 0.5h480"
            stroke="#9fc9da"
            strokeOpacity="0.25"
            vectorEffect="non-scaling-stroke"
          />
          <g className="ck-house" fill="none" vectorEffect="non-scaling-stroke">
            <path
              d="M-236 4V28h6M236 4V28h-6M-16 29.5h32"
              stroke="#d3e0e7"
              strokeOpacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>
      <div
        className="ck-in absolute left-[68vw] top-[1.4vh] font-mono tracking-[0.2em] text-[#9fc9da]/60"
        style={{ animationDelay: "520ms", fontSize: "calc(10px * var(--k, 1.2))" }}
      >
        HDG{" "}
        <span ref={hdg} className="text-ivory/70">
          000.0°
        </span>
      </div>

      {/* pitch ladder, left gutter */}
      <div
        className="ck-in ck-dense absolute left-[0.6vw] top-[30vh] h-[36vh] w-[1.6vw] overflow-hidden opacity-60"
        style={{ animationDelay: "600ms" }}
      >
        <svg className="h-full w-full" viewBox="0 -108 14 216" preserveAspectRatio="xMinYMid meet">
          <g ref={ladder}>
            <path
              d={rungs.join("")}
              stroke="#9fc9da"
              strokeOpacity="0.6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          </g>
          <path
            d="M14 -4l-4 4l4 4"
            fill="none"
            stroke="#e2a463"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* readouts at the bottom edge, split left / right of the docked card */}
      <div
        className="ck-dense absolute bottom-[3.2vh] left-[3vw] flex items-end gap-[0.9vw] font-mono tracking-[0.12em] text-[#9fc9da]/55"
        style={{ width: side, fontSize: "calc(10px * var(--k, 1.2))" }}
      >
        <Readout label="MODE" delay={700}>
          <span
            ref={mode}
            data-flight="0"
            className="ck-mode font-sans tracking-[0.16em] text-ivory/70"
          >
            定点 · HOLD
          </span>
        </Readout>
        <Readout label="TGT  l / b" delay={780}>
          <span className="text-ivory/70">{target ? `${target.l} ${target.b}` : "— —"}</span>
        </Readout>
        <Readout label="DIST" delay={860}>
          <span className="text-ivory/70">{target ? target.dist : "—"}</span>
        </Readout>
        <Readout label="RNG GC" delay={940}>
          <span ref={rng} className="text-ivory/70">
            0.00 kly
          </span>
        </Readout>
      </div>
      <div
        className="ck-dense absolute bottom-[3.2vh] right-[3vw] flex items-end justify-end gap-[0.9vw] font-mono tracking-[0.12em] text-[#9fc9da]/55"
        style={{ width: side, fontSize: "calc(10px * var(--k, 1.2))" }}
      >
        <Readout label="VEL" delay={1020}>
          <span ref={vel} className="text-ivory/70">
            0.000 c
          </span>
        </Readout>
        <Readout label="REM" delay={1100}>
          <span ref={eta} className="text-ivory/70">
            0.0
          </span>
        </Readout>
        <Readout label="PITCH" delay={1180}>
          <span ref={pit} className="text-ivory/70">
            +0.0°
          </span>
        </Readout>
        <div
          className="ck-in flex items-center gap-[1.1em] pb-0.5"
          style={{ animationDelay: "1300ms" }}
        >
          {["NAV", "LINK", "CORE", "O₂"].map((s, i) => (
            <span key={s} className="flex items-center gap-[0.5em]">
              <span
                className={`inline-block h-1 w-1 bg-[#8fd4c2] ${i === 1 ? "ck-blink" : "opacity-70"}`}
              />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Readout({
  label,
  delay,
  children,
}: {
  label: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div className="ck-in min-w-0" style={{ animationDelay: `${delay}ms` }}>
      <p className="whitespace-pre text-[0.9em] tracking-[0.24em] text-[#9fc9da]/40">{label}</p>
      <span className="mt-[0.4em] block h-px w-[2em] bg-[#9fc9da]/25" />
      <p className="mt-[0.4em] whitespace-nowrap">{children}</p>
    </div>
  );
}
