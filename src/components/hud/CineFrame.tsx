import { memo, useEffect, useId, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { onShipRelease, releaseShip, shipReleased } from "@/lib/boot-gate";
import { BY_ID, DOSSIERS, type Civilization } from "@/lib/civilizations";
import { SHOW_CLOSE_AT, SHOW_CLOSE_DOOR_DELAY, SHOW_CLOSE_DOOR_SEC, SHOW_EDGE_AT, SHOW_ENTER_AT, SHOW_STORM_GLITCH_SEC, beatAt, formatShowTime, sampleShow } from "@/lib/show";
import { HoloWell } from "./HoloWell";
import { PlateStroke, usePresence } from "./PlateFrame";
import { DecodeText } from "./DecodeText";
import { TickText } from "./Ticker";

/*
 * Cinema ship console (卡尔号). v2: hairline instruments with precise micro-typography,
 * restrained idle motion (slow rotations, numeric micro-motion, blinking status nodes),
 * no sweep trails, no comets, no progress bars. Static bays are memoised by civ id so the
 * per-frame clock no longer re-renders the whole console.
 */

const ION = "#d0dee6";
const ION_DIM = "#6c8494";
const LINE = "#1d3b4d";
const LINE_DIM = "#132634";
const EMBER = "#e2a463";
const HOT = "#eef4f7";

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return h >>> 0;
}
/** Cinema HUD mark — never show placeholder place names (郑和锚地 etc.). */
function cineMark(civ: Pick<Civilization, "id">) {
  return `TGT-${((hash(civ.id) % 900) + 100).toString()}`;
}
function cineCoords(civ: Civilization) {
  return `L ${civ.coords.l} · B ${civ.coords.b}`;
}
// SSR-safe trig: Node and the browser may differ in the last ulp of sin/cos/pow,
// which shows up as hydration attribute mismatches. Round to 1e-6 first.
const R6 = (v: number) => Math.round(v * 1e6) / 1e6;
const sn = (a: number) => R6(Math.sin(a));
const cs = (a: number) => R6(Math.cos(a));
const pw = (a: number, b: number) => R6(Math.pow(a, b));
function rand(n: number, i: number) {
  const x = sn((n % 9973) * 0.137 + i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function DataRows({ n, y0, step, rows }: { n: number; y0: number; step: number; rows: [string, number, number, number][] }) {
  return (
    <>
      {rows.map(([k, base, spread, d], i) => {
        const y = y0 + i * step;
        return (
          <g key={k}>
            <text className="is-micro" x="12" y={y}>{k}</text>
            <path d={`M${44} ${y - 2.5} H${140}`} stroke={LINE_DIM} strokeWidth="0.35" strokeDasharray="1 2.5" />
            <TickText className="is-val" x="188" y={y} textAnchor="end" base={base} spread={spread} digits={d} every={560 + ((n + i * 37) % 400)} />
          </g>
        );
      })}
    </>
  );
}

function BitMatrix({ n, x0, y0, cols, rowsN }: { n: number; x0: number; y0: number; cols: number; rowsN: number }) {
  return (
    <g>
      {Array.from({ length: cols * rowsN }, (_, i) => {
        const r = rand(n, i + 300);
        const x = x0 + (i % cols) * 9;
        const y = y0 + Math.floor(i / cols) * 9;
        const lit = r > 0.72;
        return (
          <rect
            key={i}
            className={lit && r > 0.9 ? "cine-blink" : undefined}
            x={x}
            y={y}
            width="5"
            height="5"
            fill={lit ? (r > 0.95 ? EMBER : ION_DIM) : "none"}
            stroke={lit ? "none" : LINE}
            strokeWidth="0.4"
            style={lit && r > 0.9 ? { animationDelay: `${(r * 2.4).toFixed(2)}s` } : undefined}
          />
        );
      })}
    </g>
  );
}

function Compass({ n }: { n: number }) {
  const hdg = n % 360;
  return (
    <div className="cine-plate a">
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet">
        <text x="12" y="15">HDG</text>
        <text className="is-micro" x="12" y="24">TRUE · DM-REF</text>
        <text className="is-big" x="188" y="20" textAnchor="end">
          {String(hdg).padStart(3, "0")}
          <tspan className="is-unit">°</tspan>
        </text>
        <circle className="cine-draw-ring" pathLength={1} cx="100" cy="88" r="50" fill="none" stroke={LINE} strokeWidth="0.5" strokeDasharray="2 3" style={{ ["--d" as string]: "2.6s" }} />
        <g className="cine-rot-slow" style={{ transformOrigin: "100px 88px" }}>
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
            const major = i % 6 === 0;
            const mid = i % 3 === 0;
            const r1 = major ? 37 : mid ? 40 : 42;
            return (
              <line
                key={i}
                x1={100 + cs(a) * r1}
                y1={88 + sn(a) * r1}
                x2={100 + cs(a) * 44.5}
                y2={88 + sn(a) * 44.5}
                stroke={major ? ION : ION_DIM}
                strokeWidth={major ? 0.6 : 0.35}
              />
            );
          })}
          {["N", "03", "06", "E", "12", "15", "S", "21", "24", "W", "30", "33"].map((l, i) => {
            const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
            return (
              <text key={l} className={i % 3 === 0 ? "is-card" : "is-micro"} x={100 + cs(a) * 30} y={88 + sn(a) * 30 + 2.4} textAnchor="middle">
                {l}
              </text>
            );
          })}
        </g>
        <circle className="cine-draw-ring" pathLength={1} cx="100" cy="88" r="18" fill="none" stroke={LINE} strokeWidth="0.5" style={{ ["--d" as string]: "3.1s" }} />
        <path d="M100 34 L97 40 H103 Z" fill={EMBER} />
        <path d="M100 76 L94 98 L100 94 L106 98 Z" fill="none" stroke={HOT} strokeWidth="0.6" strokeLinejoin="round" />
        <path d="M100 52 V60 M100 116 V124 M64 88 H72 M128 88 H136" stroke={ION_DIM} strokeWidth="0.4" />
        <rect className="cine-blink" x="148" y="134" width="2" height="2" fill={EMBER} />
        <text className="is-micro" x="188" y="137" textAnchor="end">LOCK</text>
        <text className="is-micro" x="12" y="137">Δ</text>
        <TickText className="is-micro is-val" x="20" y="137" base={0.4 + (n % 9) / 10} spread={0.18} digits={2} every={700} />
        <path d="M12 150 H188" stroke={LINE} strokeWidth="0.45" />
        <path d="M12 150 h10" stroke={EMBER} strokeWidth="0.8" />
        <DataRows
          n={n}
          y0={170}
          step={19}
          rows={[
            ["BRG", (n % 360) + 0.4, 0.3, 1],
            ["DRIFT", 0.12 + (n % 5) / 100, 0.02, 3],
            ["YAW", -1.8 + (n % 7) / 3, 0.2, 2],
            ["TRIM", 0.004, 0.0012, 4],
          ]}
        />
      </svg>
    </div>
  );
}

function VelTape({ n }: { n: number }) {
  const uid = useId().replace(/:/g, "");
  const vel = 0.42 + (n % 40) / 100;
  const rows: [string, number, number, number][] = [
    ["THR", 0.6 + (n % 30) / 100, 0.04, 2],
    ["FLUX", 4.2 + (n % 7) / 10, 0.12, 2],
    ["FIELD", 12 + (n % 9), 0.8, 1],
    ["ΔV", 0.031 + (n % 5) / 1000, 0.004, 3],
    ["MASS", 2.21, 0.0, 2],
    ["CORE", 98.2 + (n % 6) / 10, 0.3, 1],
    ["GRAV", 0.98 + (n % 4) / 100, 0.01, 2],
    ["TEMP", 2.7 + (n % 3) / 10, 0.05, 2],
    ["ION", 31 + (n % 11), 1.4, 0],
    ["RAD", 0.18 + (n % 6) / 100, 0.02, 2],
  ];
  return (
    <div className="cine-plate b">
      <svg viewBox="0 0 200 358" preserveAspectRatio="xMidYMid meet">
        <defs>
          <clipPath id={`${uid}-tape`}>
            <rect x="40" y="30" width="60" height="306" />
          </clipPath>
        </defs>
        <text x="12" y="15">VEL</text>
        <text className="is-micro" x="12" y="24">FRACTION OF c</text>
        <path d="M70 30 V336" stroke={LINE} strokeWidth="0.5" />
        <g clipPath={`url(#${uid}-tape)`}>
          <g className="cine-tape">
            {Array.from({ length: 44 }, (_, i) => {
              const y = 18 + i * 9;
              const major = i % 4 === 0;
              return (
                <g key={i}>
                  <line x1="70" y1={y} x2={major ? 84 : 77} y2={y} stroke={major ? ION : ION_DIM} strokeWidth={major ? 0.55 : 0.35} />
                  {major ? (
                    <text className="is-micro" x="88" y={y + 2.4}>
                      {(1.2 - i * 0.04).toFixed(2)}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        </g>
        <path d="M40 30 H100 M40 336 H100" stroke={LINE} strokeWidth="0.5" />
        <path d="M38 174 H60 L67 183 L60 192 H38 Z" fill="#08131c" stroke={EMBER} strokeWidth="0.6" />
        <TickText className="is-read" x="41" y="186.5" base={vel} spread={0.012} digits={2} every={520} />
        <path d="M67 183 H74" stroke={EMBER} strokeWidth="0.6" />
        {rows.map(([k, base, spread, d], i) => {
          const y = 46 + i * 29;
          const mark = 118 + Math.round(rand(n, i) * 64);
          return (
            <g key={k}>
              <text className="is-micro" x="116" y={y}>{k}</text>
              <TickText className="is-val" x="188" y={y} textAnchor="end" base={base} spread={spread} digits={d} every={600 + i * 90} />
              <path d={`M116 ${y + 6} H188`} stroke={LINE} strokeWidth="0.4" />
              <path d={`M${mark} ${y + 4} V${y + 8}`} stroke={i === 2 ? EMBER : ION} strokeWidth="0.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Scope({ n }: { n: number }) {
  const uid = useId().replace(/:/g, "");
  const wave = (amp: number, f: number, ph: number, y0: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 360; x += 3) {
      const y = y0 + sn((x / 180) * Math.PI * f + ph) * amp + sn((x / 180) * Math.PI * f * 3.1 + ph * 2) * amp * 0.22;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <div className="cine-plate c">
      <svg viewBox="0 0 200 214" preserveAspectRatio="xMidYMid meet">
        <defs>
          <clipPath id={`${uid}-scope`}>
            <rect x="10" y="26" width="180" height="76" />
          </clipPath>
        </defs>
        <text x="10" y="15">SIG</text>
        <TickText className="is-val" x="190" y="15" textAnchor="end" base={-42.6 + (n % 8)} spread={0.9} digits={1} every={480} suffix=" dB" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={10 + i * 22.5} y1="26" x2={10 + i * 22.5} y2="102" stroke={LINE_DIM} strokeWidth="0.35" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="10" y1={26 + i * 19} x2="190" y2={26 + i * 19} stroke={i === 2 ? LINE : LINE_DIM} strokeWidth="0.35" />
        ))}
        <g clipPath={`url(#${uid}-scope)`}>
          <g className="cine-scope">
            <polyline points={wave(15, 2, (n % 7) * 0.4, 64)} fill="none" stroke={HOT} strokeWidth="0.6" transform="translate(10 0)" />
            <polyline points={wave(7, 4, 1.2, 70)} fill="none" stroke={EMBER} strokeWidth="0.4" strokeDasharray="1.5 2" transform="translate(10 0)" />
          </g>
        </g>
        <path d="M148 26 V102" stroke={ION_DIM} strokeWidth="0.4" strokeDasharray="1 2" />
        <rect className="cine-blink" x="146.5" y="62.5" width="3" height="3" fill="none" stroke={EMBER} strokeWidth="0.6" transform="rotate(45 148 64)" />
        <text className="is-micro" x="10" y="113">CH-A 2.4 GHz</text>
        <text className="is-micro" x="190" y="113" textAnchor="end">50 ms/div</text>
        <path d="M10 124 H190" stroke={LINE} strokeWidth="0.45" />
        <text className="is-micro" x="10" y="140">FRAME · 0x{(n % 65535).toString(16).toUpperCase().padStart(4, "0")}</text>
        <BitMatrix n={n} x0={10} y0={150} cols={20} rowsN={6} />
      </svg>
    </div>
  );
}

function Attitude({ n }: { n: number }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="cine-plate d">
      <svg viewBox="0 0 200 267" preserveAspectRatio="xMidYMid meet">
        <defs>
          <clipPath id={`${uid}-att`}>
            <circle cx="100" cy="92" r="46" />
          </clipPath>
        </defs>
        <text x="12" y="15">ATT</text>
        <text className="is-micro" x="12" y="24">PITCH · ROLL</text>
        <TickText className="is-big" x="188" y="20" textAnchor="end" base={12 + (n % 70)} spread={0.8} digits={1} every={900} />
        {Array.from({ length: 13 }, (_, i) => {
          const a = Math.PI + (i / 12) * Math.PI;
          const major = i % 3 === 0;
          return (
            <line
              key={i}
              x1={100 + cs(a) * (major ? 50 : 52)}
              y1={92 + sn(a) * (major ? 50 : 52)}
              x2={100 + cs(a) * 56}
              y2={92 + sn(a) * 56}
              stroke={major ? ION : ION_DIM}
              strokeWidth={major ? 0.55 : 0.35}
            />
          );
        })}
        <circle cx="100" cy="92" r="46" fill="none" stroke={LINE} strokeWidth="0.5" />
        <g clipPath={`url(#${uid}-att)`}>
          <g className="cine-roll" style={{ transformOrigin: "100px 92px" }}>
            <rect x="40" y="92" width="120" height="60" fill="#0a1822" opacity="0.7" />
            <line x1="40" y1="92" x2="160" y2="92" stroke={ION} strokeWidth="0.6" />
            {[-30, -20, -10, 10, 20, 30].map((p) => (
              <g key={p}>
                <line x1={100 - (p % 20 === 0 ? 16 : 9)} y1={92 + p} x2={100 + (p % 20 === 0 ? 16 : 9)} y2={92 + p} stroke={ION_DIM} strokeWidth="0.4" />
                {p % 20 === 0 ? (
                  <text className="is-micro" x="120" y={92 + p + 2.4}>
                    {Math.abs(p)}
                  </text>
                ) : null}
              </g>
            ))}
          </g>
        </g>
        <path d="M76 92 H90 L94 97 M124 92 H110 L106 97" fill="none" stroke={EMBER} strokeWidth="0.8" />
        <circle cx="100" cy="92" r="1.3" fill={EMBER} />
        <path d="M100 40 L97.5 34 H102.5 Z" fill={HOT} />
        <path d="M12 160 H188" stroke={LINE} strokeWidth="0.45" />
        <path d="M178 160 h10" stroke={EMBER} strokeWidth="0.8" />
        <DataRows
          n={n}
          y0={182}
          step={19}
          rows={[
            ["PITCH", 2.4 + (n % 5) / 2, 0.3, 1],
            ["ROLL", -3.1 + (n % 7) / 2, 0.4, 1],
            ["Ω-RATE", 0.016, 0.004, 3],
            ["G-LOAD", 1.02, 0.03, 2],
          ]}
        />
      </svg>
    </div>
  );
}

function Channels({ n }: { n: number }) {
  return (
    <div className="cine-plate e">
      <svg viewBox="0 0 200 351" preserveAspectRatio="xMidYMid meet">
        <text x="12" y="15">CH</text>
        <text className="is-micro" x="12" y="24">DM-LINK · 10 BUS</text>
        <rect className="cine-blink" x="182" y="10" width="3" height="3" fill={EMBER} />
        {Array.from({ length: 10 }, (_, i) => {
          const y = 48 + i * 30;
          const pts = Array.from({ length: 12 }, (_, k) => `${50 + k * 7},${(y - 3 - rand(n, i * 12 + k) * 9).toFixed(1)}`).join(" ");
          const v = 36 + ((n + i * 29) % 90);
          return (
            <g key={i}>
              <text className="is-micro" x="12" y={y}>{`CH${String(i + 1).padStart(2, "0")}`}</text>
              <polyline points={pts} fill="none" stroke={i % 2 ? ION : ION_DIM} strokeWidth="0.45" />
              <TickText className={i === 1 ? "is-val is-hot" : "is-val"} x="188" y={y} textAnchor="end" base={v} spread={2.6} digits={0} pad={3} every={540 + i * 110} />
              <path d={`M12 ${y + 6} H188`} stroke={LINE_DIM} strokeWidth="0.35" />
              <path d={`M140 ${y - 7} h3 v3 h-3 Z`} fill={i === 3 ? EMBER : "none"} stroke={i === 3 ? EMBER : ION_DIM} strokeWidth="0.4" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Radar({ n }: { n: number }) {
  const contacts = Array.from({ length: 5 }, (_, i) => ({ a: Math.round(rand(n, i + 40) * 360), r: 14 + rand(n, i + 50) * 46 }));
  return (
    <div className="cine-plate f">
      <svg viewBox="0 0 200 197" preserveAspectRatio="xMidYMid meet">
        <text x="12" y="15">PPI</text>
        <text className="is-micro" x="188" y="15" textAnchor="end">R 48 KLY</text>
        {[20, 40, 64].map((r) => (
          <circle key={r} cx="100" cy="104" r={r} fill="none" stroke={r === 64 ? LINE : LINE_DIM} strokeWidth="0.45" />
        ))}
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i / 36) * Math.PI * 2;
          const major = i % 9 === 0;
          return <line key={i} x1={100 + cs(a) * 64} y1={104 + sn(a) * 64} x2={100 + cs(a) * (major ? 71 : 67)} y2={104 + sn(a) * (major ? 71 : 67)} stroke={major ? ION : ION_DIM} strokeWidth={major ? 0.5 : 0.3} />;
        })}
        <path d="M100 36 V172 M32 104 H168" stroke={LINE} strokeWidth="0.35" />
        <g className="cine-ppi" style={{ transformOrigin: "100px 104px" }}>
          <line x1="100" y1="104" x2="100" y2="40" stroke={ION} strokeWidth="0.6" />
        </g>
        {contacts.map((c, i) => {
          const rad = (c.a / 180) * Math.PI;
          return (
            <rect
              key={i}
              className="cine-ping"
              x={100 + sn(rad) * c.r - 1.2}
              y={104 - cs(rad) * c.r - 1.2}
              width="2.4"
              height="2.4"
              fill={i === 0 ? EMBER : HOT}
              style={{ animationDelay: `${((c.a / 360) * 6).toFixed(2)}s` }}
            />
          );
        })}
        <circle cx="100" cy="104" r="1.4" fill="none" stroke={EMBER} strokeWidth="0.6" />
        <text className="is-micro" x="12" y="190">TRK 05</text>
        <text className="is-micro" x="188" y="190" textAnchor="end">6.0 s/rev</text>
      </svg>
    </div>
  );
}

function RimTicks() {
  const top = Array.from({ length: 43 }, (_, i) => {
    const x = 230 + i * 13;
    const major = i % 14 === 0;
    const h = major ? 12 : i % 2 === 0 ? 6 : 3;
    return (
      <line
        key={i}
        className="cine-tick cine-tick-top"
        style={{ ["--i" as string]: i }}
        x1={x}
        y1="104"
        x2={x}
        y2={104 - h}
        stroke={major ? EMBER : ION}
        strokeWidth={major ? 0.9 : 0.4}
        pathLength={1}
      />
    );
  });
  return (
    <svg className="cine-rim" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden>
      {top}
      {Array.from({ length: 35 }, (_, i) => (
        <line
          key={`l${i}`}
          className="cine-tick cine-tick-l"
          style={{ ["--i" as string]: i }}
          x1="80"
          y1={150 + i * 17}
          x2={i % 8 === 0 ? 104 : i % 2 === 0 ? 94 : 89}
          y2={150 + i * 17}
          stroke={i % 8 === 0 ? EMBER : ION_DIM}
          strokeWidth="0.45"
          pathLength={1}
        />
      ))}
      {Array.from({ length: 35 }, (_, i) => (
        <line
          key={`r${i}`}
          className="cine-tick cine-tick-r"
          style={{ ["--i" as string]: i }}
          x1="920"
          y1={150 + i * 17}
          x2={i % 8 === 0 ? 896 : i % 2 === 0 ? 906 : 911}
          y2={150 + i * 17}
          stroke={i % 8 === 0 ? EMBER : ION_DIM}
          strokeWidth="0.45"
          pathLength={1}
        />
      ))}
      <path className="cine-draw" pathLength={1} d="M150 150 H128 V176" fill="none" stroke={ION} strokeWidth="0.6" />
      <path className="cine-draw" pathLength={1} d="M850 150 H872 V176" fill="none" stroke={ION} strokeWidth="0.6" style={{ ["--d" as string]: "0.18s" }} />
      <path className="cine-draw" pathLength={1} d="M150 760 H128 V734" fill="none" stroke={ION} strokeWidth="0.6" style={{ ["--d" as string]: "0.36s" }} />
      <path className="cine-draw" pathLength={1} d="M850 760 H872 V734" fill="none" stroke={ION} strokeWidth="0.6" style={{ ["--d" as string]: "0.48s" }} />
      <path className="cine-draw" pathLength={1} d="M220 800 H340" fill="none" stroke={ION} strokeWidth="0.5" style={{ ["--d" as string]: "0.7s" }} />
      <path className="cine-draw" pathLength={1} d="M660 800 H790" fill="none" stroke={ION} strokeWidth="0.5" style={{ ["--d" as string]: "0.85s" }} />
      <path className="cine-draw" pathLength={1} d="M340 800 h6" stroke={EMBER} strokeWidth="1" style={{ ["--d" as string]: "1.0s" }} />
      <path className="cine-draw" pathLength={1} d="M654 800 h6" stroke={EMBER} strokeWidth="1" style={{ ["--d" as string]: "1.1s" }} />
      <path className="cine-rim-rail" pathLength={1000} d="M230 104 H790" fill="none" stroke={ION} strokeWidth="0.35" opacity="0.35" />
      <path className="cine-runner" pathLength={1000} d="M230 104 H790" fill="none" stroke={EMBER} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const Bays = memo(function Bays({ civ }: { civ: Civilization }) {
  const nL = hash(civ.id);
  const nR = hash(`${civ.id}-r`);
  return (
    <>
      <aside className="cine-side l">
        <p className="cine-tag">
          AZ {civ.coords.l}
          <b>VEL 0.62c</b>
        </p>
        <Compass n={nL} />
        <VelTape n={nL} />
        <Scope n={nL} />
      </aside>
      <aside className="cine-side r">
        <p className="cine-tag">
          EL {civ.coords.b}
          <b>{civ.coords.dist}</b>
        </p>
        <Attitude n={nR} />
        <Channels n={nR} />
        <Radar n={nR} />
      </aside>
    </>
  );
});

const Shell = memo(function Shell() {
  const uid = useId().replace(/:/g, "");
  const hole = "M188 108 H812 L840 136 V780 L812 808 H188 L160 780 V136 Z";
  return (
    <>
      <svg className="cine-solid" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <mask id={`${uid}-hole`}>
            <rect width="1000" height="1000" fill="white" />
            <path d={hole} fill="black" />
          </mask>
        </defs>
        {/* Hull solid assembles by structure (top band / side bays / foot plate), each swept open
            from a seam with a light edge riding the sweep — never a whole-layer fade. */}
        <g mask={`url(#${uid}-hole)`}>
          <polygon className="cine-hull cine-hull-top" points="0,0 1000,0 1000,108 812,108 188,108 0,108" fill="#060a10" />
          <polygon className="cine-hull cine-hull-l" points="0,108 188,108 160,136 160,780 188,808 0,808" fill="#060a10" />
          <polygon className="cine-hull cine-hull-r" points="812,108 1000,108 1000,808 812,808 840,780 840,136" fill="#060a10" />
          <polygon className="cine-hull cine-hull-foot" points="0,808 1000,808 1000,1000 0,1000" fill="#060a10" />
        </g>
        {/* sweep edges: bright hairlines that travel with each hull sweep, then collapse */}
        <line className="cine-hull-edge cine-hull-edge-tl" x1="500" y1="0" x2="500" y2="108" stroke={ION} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <line className="cine-hull-edge cine-hull-edge-tr" x1="500" y1="0" x2="500" y2="108" stroke={ION} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <line className="cine-hull-edge cine-hull-edge-l" x1="0" y1="108" x2="160" y2="108" stroke={ION} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <line className="cine-hull-edge cine-hull-edge-r" x1="840" y1="108" x2="1000" y2="108" stroke={ION} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <line className="cine-hull-edge cine-hull-edge-foot" x1="0" y1="1000" x2="1000" y2="1000" stroke={EMBER} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        {/* hull seams (mid layer) draw in after the plates lock */}
        <path className="cine-draw cine-hull-seam" pathLength={1} d="M0 108 H160 M840 108 H1000" fill="none" stroke={ION} strokeWidth="0.6" vectorEffect="non-scaling-stroke" style={{ ["--d" as string]: "3.6s" }} />
        <path className="cine-draw cine-hull-seam" pathLength={1} d="M0 808 H160 M840 808 H1000" fill="none" stroke={ION} strokeWidth="0.6" vectorEffect="non-scaling-stroke" style={{ ["--d" as string]: "5.2s" }} />
        <path className="cine-draw cine-hull-seam" pathLength={1} d="M500 0 V40" fill="none" stroke={EMBER} strokeWidth="0.8" vectorEffect="non-scaling-stroke" style={{ ["--d" as string]: "3.2s" }} />
        {/* Structural draw: hole outline strokes in, then a short light tip runs the path */}
        <path className="cine-hole" d={hole} fill="none" stroke={ION} strokeWidth="1.1" strokeDasharray="70 24 16 36" pathLength={1000} />
        <path className="cine-hole-runner" d={hole} fill="none" stroke={EMBER} strokeWidth="2.1" strokeLinecap="round" pathLength={1000} />
        <path className="cine-draw" pathLength={1} d="M812 108 L836 132" fill="none" stroke={EMBER} strokeWidth="1.6" style={{ ["--d" as string]: "1.4s" }} />
        <path className="cine-draw" pathLength={1} d="M188 808 L164 784" fill="none" stroke={EMBER} strokeWidth="1" style={{ ["--d" as string]: "1.7s" }} />
        {/* Corner calipers — draw from the seam */}
        <path className="cine-draw" pathLength={1} d="M188 108 H160 V136" fill="none" stroke={ION} strokeWidth="0.7" style={{ ["--d" as string]: "0.15s" }} />
        <path className="cine-draw" pathLength={1} d="M812 108 H840 V136" fill="none" stroke={ION} strokeWidth="0.7" style={{ ["--d" as string]: "0.35s" }} />
        <path className="cine-draw" pathLength={1} d="M188 808 H160 V780" fill="none" stroke={ION} strokeWidth="0.7" style={{ ["--d" as string]: "1.9s" }} />
        <path className="cine-draw" pathLength={1} d="M812 808 H840 V780" fill="none" stroke={ION} strokeWidth="0.7" style={{ ["--d" as string]: "2.1s" }} />
      </svg>
      <RimTicks />
    </>
  );
});

const BusStatic = memo(function BusStatic({ civ }: { civ: Civilization }) {
  const n = hash(civ.id);
  return (
    <>
      <div>
        <em>LON</em>
        <strong>L {civ.coords.l}</strong>
      </div>
      <div>
        <em>LAT</em>
        <strong>B {civ.coords.b}</strong>
      </div>
      <div>
        <em>RNG</em>
        <strong>{civ.coords.dist}</strong>
      </div>
      <div className="is-mark">
        <em>LOCK</em>
        <strong>{cineMark(civ)}</strong>
      </div>
      <svg viewBox="0 0 160 28" className="cine-bus-spark" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 52 }, (_, i) => {
          const h = 3 + rand(n, i + 90) * (i % 13 === 0 ? 16 : 10);
          return (
            <line
              key={i}
              className="cine-bar"
              style={{ ["--i" as string]: i }}
              x1={4 + i * 3}
              y1="24"
              x2={4 + i * 3}
              y2={24 - h}
              stroke={i % 13 === 0 ? EMBER : ION_DIM}
              strokeWidth="0.5"
              pathLength={1}
            />
          );
        })}
        <path className="cine-draw" pathLength={1} d="M2 24.5 H158" stroke={ION} strokeWidth="0.4" style={{ ["--d" as string]: "1.6s" }} />
        <path className="cine-runner" pathLength={1000} d="M2 24.5 H158" fill="none" stroke={EMBER} strokeWidth="1.4" strokeLinecap="round" />
        <rect className="cine-blink" x="152" y="3" width="3" height="3" fill={EMBER} />
      </svg>
    </>
  );
});

function parseCoordNum(s: string) {
  const cleaned = s.replace(/[−—]/g, (c) => (c === "−" ? "-" : "0"));
  const m = cleaned.match(/[-+]?\d+\.?\d*/);
  return m ? Number(m[0]) : 0;
}

/** Breathable mid-bay HELM — status + coords + one strip + 4 telem. */
function HelmPlate({ civ, mode }: { civ: Civilization; mode: "hold" | "jump" | "storm" }) {
  const n = hash(civ.id);
  const l = parseCoordNum(civ.coords.l);
  const hdg = Math.round((l + 17) % 360);
  const modeTag = mode === "storm" ? "STORM" : mode === "jump" ? "JUMP" : "HOLD";
  const chipFill = mode === "hold" ? "none" : mode === "jump" ? "rgba(226,164,99,0.12)" : "rgba(110,200,255,0.1)";
  const chipStroke = mode === "jump" ? EMBER : mode === "storm" ? "#6ec8ff" : ION_DIM;
  const chipText = mode === "jump" ? EMBER : mode === "storm" ? "#9ec8d8" : ION;
  const dst = `TGT-${(n % 900 + 100).toString()}`; // no location names on HUD
  const telem: [string, number, number, number][] = [
    ["HDG", hdg + 0.2, 0.4, 1],
    ["DRIFT", 0.08 + (n % 7) / 100, 0.018, 3],
    ["VEL", 0.42 + (n % 11) / 100, 0.015, 2],
    ["LOCK", 0.97 + (n % 3) / 100, 0.01, 2],
  ];
  return (
    <svg className="cine-helm-plate" viewBox="0 0 360 140" preserveAspectRatio="none" aria-hidden>
      <path d="M6 6 H18 M6 6 V18" stroke={ION_DIM} strokeWidth="0.55" fill="none" />
      <path d="M354 6 H342 M354 6 V18" stroke={ION_DIM} strokeWidth="0.55" fill="none" />
      <path d="M6 134 H18 M6 134 V122" stroke={ION_DIM} strokeWidth="0.55" fill="none" />
      <path d="M354 134 H342 M354 134 V122" stroke={ION_DIM} strokeWidth="0.55" fill="none" />

      <text className="is-lab" x="16" y="18">HELM</text>
      <rect className="cine-blink" x="338" y="10" width="3" height="3" fill={EMBER} />
      <rect x="266" y="7" width="54" height="14" rx="0.5" fill={chipFill} stroke={chipStroke} strokeWidth="0.55" />
      <text className="is-chip" x="293" y="17" textAnchor="middle" fill={chipText}>{modeTag}</text>

      <text className="is-micro" x="16" y="36">DST</text>
      <text className="is-card" x="40" y="36">{dst}</text>
      <path d="M16 44 H344" stroke={LINE} strokeWidth="0.4" />
      <path d="M16 44 h16" stroke={EMBER} strokeWidth="0.9" />

      <text className="is-big" x="16" y="72">
        {civ.coords.l.replace("°", "")}
        <tspan className="is-unit">°L</tspan>
      </text>
      <text className="is-big" x="160" y="72">
        {civ.coords.b.replace("°", "")}
        <tspan className="is-unit">°B</tspan>
      </text>
      <text className="is-micro" x="300" y="56">RNG</text>
      <text className="is-read" x="344" y="72" textAnchor="end">{civ.coords.dist}</text>

      {/* single HDG compass strip */}
      <text className="is-micro" x="16" y="90">HDG</text>
      <path d="M44 88 H344" stroke={LINE_DIM} strokeWidth="0.3" />
      {Array.from({ length: 28 }, (_, i) => {
        const x = 44 + i * 10.7;
        const major = i % 4 === 0;
        const h = major ? 8 : 3.5;
        const active = i === hdg % 28;
        return <line key={`h${i}`} x1={x} y1={88} x2={x} y2={88 - h} stroke={active ? EMBER : major ? ION : ION_DIM} strokeWidth={active || major ? 0.55 : 0.3} />;
      })}
      <path d={`M${44 + (hdg % 28) * 10.7} 80 l-2.4 -5.5 h4.8 Z`} fill={EMBER} />

      {/* 4 telem cells — one row, generous gaps */}
      {telem.map(([k, base, spread, d], i) => {
        const x0 = 16 + i * 86;
        const y = 118;
        return (
          <g key={k}>
            <text className="is-micro" x={x0} y={y}>{k}</text>
            <path d={`M${x0 + 32} ${y - 2.5} H${x0 + 56}`} stroke={LINE_DIM} strokeWidth="0.28" strokeDasharray="1 2" />
            <TickText className="is-val" x={x0 + 80} y={y} textAnchor="end" base={base} spread={spread} digits={d} every={640 + i * 90} />
          </g>
        );
      })}
    </svg>
  );
}

const Foot = memo(function Foot({ civ, open, mode = "hold" }: { civ: Civilization; open?: boolean; mode?: "hold" | "jump" | "storm" }) {
  const n = hash(civ.id);
  const rows: [string, number, number, number][] = [
    ["DM-CORE", 98.4, 0.4, 1],
    ["FIELD Ω", 12.6, 0.5, 1],
    ["HULL", 99.1, 0.2, 1],
    ["NAV-σ", 0.004, 0.001, 3],
    ["LINK", 412, 6, 0],
  ];
  return (
    <div className="cine-foot">
      <svg viewBox="0 0 280 140" className="cine-foot-svg cine-foot-spectrum" preserveAspectRatio="xMidYMid meet">
        <path className="cine-plate-edge" pathLength={1} d="M4 4 H276 L276 136 H4 Z" fill="none" stroke={ION} strokeWidth="0.45" />
        <path className="cine-draw" pathLength={1} d="M4 22 V4 H28" fill="none" stroke={EMBER} strokeWidth="1.1" />
        <path className="cine-runner" pathLength={1000} d="M4 4 H276 L276 136 H4 Z" fill="none" stroke={EMBER} strokeWidth="1.5" strokeLinecap="round" />
        <text className="is-lab" x="10" y="16">SPECTRUM</text>
        <text className="is-micro" x="270" y="16" textAnchor="end">0.1 — 40 THz</text>
        {Array.from({ length: 64 }, (_, i) => {
          const x = 10 + i * 4.06;
          const h = 4 + pw(rand(n, i + 200), 1.6) * 52 + sn(i / 6) * 8 + 8;
          return (
            <line
              key={i}
              className="cine-bar"
              style={{ ["--i" as string]: i }}
              x1={x}
              y1="112"
              x2={x}
              y2={112 - h}
              stroke={i % 16 === 0 ? EMBER : ION_DIM}
              strokeWidth={i % 16 === 0 ? 0.6 : 0.4}
              pathLength={1}
            />
          );
        })}
        <path className="cine-draw" pathLength={1} d="M10 112.5 H270" stroke={ION} strokeWidth="0.45" style={{ ["--d" as string]: "0.8s" }} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <line className="cine-tick" style={{ ["--i" as string]: i + 40 }} x1={10 + i * 32.5} y1="112" x2={10 + i * 32.5} y2="116" stroke={ION_DIM} strokeWidth="0.4" pathLength={1} />
            <text className="is-micro" x={10 + i * 32.5} y="126" textAnchor="middle">{i * 5}</text>
          </g>
        ))}
        <path className="cine-spec-peak cine-draw" pathLength={1} d="M150 40 l3 -5 l3 5" fill="none" stroke={EMBER} strokeWidth="0.6" style={{ ["--d" as string]: "2.4s" }} />
      </svg>
      {open ? (
        <div className="cine-foot-mid is-live">
          <HoloWell mode={mode} />
          <div className="cine-mid-read">
            <HelmPlate civ={civ} mode={mode} />
          </div>
        </div>
      ) : (
        <div className="cine-foot-mid is-fill" />
      )}
      <svg viewBox="0 0 280 140" className="cine-foot-svg cine-foot-systems" preserveAspectRatio="xMidYMid meet">
        <path className="cine-plate-edge" pathLength={1} d="M4 4 H276 L276 136 H4 Z" fill="none" stroke={ION} strokeWidth="0.45" />
        <path className="cine-draw" pathLength={1} d="M276 22 V4 H248" fill="none" stroke={EMBER} strokeWidth="1.1" style={{ ["--d" as string]: "0.2s" }} />
        <path className="cine-runner" pathLength={1000} d="M4 4 H276 L276 136 H4 Z" fill="none" stroke={EMBER} strokeWidth="1.5" strokeLinecap="round" />
        <text className="is-lab" x="10" y="16">SYSTEMS</text>
        <rect className="cine-blink" x="264" y="10" width="3" height="3" fill={EMBER} />
        {rows.map(([k, base, spread, d], i) => {
          const y = 36 + i * 19;
          return (
            <g key={k} className="cine-sys-row" style={{ ["--i" as string]: i }}>
              <text className="is-micro" x="10" y={y}>{`0${i + 1}`}</text>
              <text className="is-micro" x="26" y={y}>{k}</text>
              <path className="cine-draw" pathLength={1} d={`M86 ${y - 2.5} H196`} stroke={LINE_DIM} strokeWidth="0.35" strokeDasharray="1 2" style={{ ["--d" as string]: `${1.2 + i * 0.28}s` }} />
              <TickText className="is-val" x="270" y={y} textAnchor="end" base={base} spread={spread} digits={d} every={640 + i * 120} />
              <path className="cine-draw" pathLength={1} d={`M${206 + i * 6} ${y - 5} h3 v3 h-3 Z`} fill={i === 0 ? EMBER : "none"} stroke={i === 0 ? EMBER : ION_DIM} strokeWidth="0.4" style={{ ["--d" as string]: `${1.6 + i * 0.28}s` }} />
            </g>
          );
        })}
      </svg>
    </div>
  );
});

const CineDossier = memo(function CineDossier({ civ, leaving }: { civ: Civilization; leaving: boolean }) {
  const file = DOSSIERS[civ.id];
  const title = cineMark(civ);
  const coords = cineCoords(civ);
  // Tour UI: no main-axis thumbnail / media aperture — readout only.
  return (
    <div className={`cine-dossier cine-dossier--text ${leaving ? "pf-leave" : ""}`}>
      <PlateStroke variant="card" />
      <div className="cine-dossier-copy">
        <p>
          <DecodeText text={title} delay={420} duration={620} />
        </p>
        <span>{coords}</span>
        <span>{civ.coords.dist}</span>
        {file ? (
          <dl className={file.alien ? "alien-readout" : ""}>
            <dt>ID</dt>
            <dd>{file.world}</dd>
            {file.rows.map((row) => (
              <span key={row.k} className="contents">
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </span>
            ))}
          </dl>
        ) : (
          <dl>
            <dt>TYPE</dt>
            <dd>{civ.type}</dd>
            <dt>ARM</dt>
            <dd>{civ.arm}</dd>
            <dt>STATUS</dt>
            <dd>{civ.status}</dd>
          </dl>
        )}
      </div>
    </div>
  );
});

const JUMP_CHEVRONS = Array.from({ length: 14 }, (_, i) => i);

function CineJump({ from, to, progress, leaving }: { from: string; to: string; progress: number; leaving: boolean }) {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  return (
    <div className={`cine-jump ${leaving ? "pf-leave" : ""}`}>
      <PlateStroke variant="transit" />
      <div className="cine-jump-head">
        <em>DM-JUMP · 暗物质航道</em>
        <span className="cine-jump-pct">
          {String(pct).padStart(2, "0")}
          <small>%</small>
        </span>
      </div>
      <strong>
        <DecodeText text="暗物质跃迁中" delay={260} duration={560} />
      </strong>
      <div className="cine-jump-leg">
        <b title="起点">{from}</b>
        <span className="cine-jump-chev" aria-hidden>
          {JUMP_CHEVRONS.map((i) => (
            <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </span>
        <b title="终点">{to}</b>
      </div>
      <p className="cine-jump-axis" aria-hidden>
        <span>X</span>
        <span>Y</span>
        <span>Z</span>
        <span className="cine-jump-axis-read">NAV LOCK</span>
      </p>
    </div>
  );
}

/** Storm interference intensity 0..1 from edge (17:27) through pullback (19:00). */
function stormGlitchAmt(t: number) {
  if (t < SHOW_EDGE_AT) return 0;
  const u = (t - SHOW_EDGE_AT) / SHOW_STORM_GLITCH_SEC;
  if (u >= 1) return 0;
  // Instant hit at 17:27, hold full interference, soft recover into the 19:00 pullback.
  if (u > 0.87) return Math.max(0, 1 - (u - 0.87) / 0.13);
  // Brief intensity spikes so the storm feels alive (still hairline language).
  const pulse = 0.82 + 0.18 * Math.abs(Math.sin(t * 4.7));
  return pulse;
}

function scrambleClock(t: number, amt: number) {
  if (amt < 0.04) return formatShowTime(t);
  const tick = Math.floor(t * 23);
  const flip = ((tick * 1103515245 + 12345) >>> 0) % 1000 < amt * 620;
  if (!flip) return formatShowTime(t);
  const junk = ((tick * 2654435761) >>> 0) % 6000;
  const m = Math.floor(junk / 100);
  const s = junk % 100;
  if (((tick * 7) % 11) === 0) return `??:${String(s).padStart(2, "0")}.Γ`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${tick % 10}`;
}

/** ship chrome stays parked on frame 0 until the boot releases it (see releaseShip) */
function useShipGo() {
  return useSyncExternalStore(onShipRelease, shipReleased, () => false);
}

function easeInOutCubic(u: number) {
  return u < 0.5 ? 4 * u ** 3 : 1 - ((-2 * u + 2) ** 3) / 2;
}

export function CineFrame({ civ, t, open }: { civ: Civilization; t: number; open?: boolean }) {
  const title = cineMark(civ);
  const pose = sampleShow(t);
  const beat = beatAt(t);
  const flying = pose.kind === "fly";
  const docked = !flying && t >= SHOW_ENTER_AT;
  const shipGo = useShipGo();
  // Past the cold-start assembly window: show final chrome, never replay boot unfold.
  // Does NOT require shipGo — mid-show seek/recording must be full even before releaseShip.
  const pastBoot = t >= 16;
  // Mid-show: release ship chrome without playing boot (BootHud may still be warming).
  useEffect(() => {
    if (pastBoot && !shipReleased()) releaseShip();
  }, [pastBoot]);
  // Boot attribute on for the whole cold-start window (incl. hold-paused frame 0).
  // Mid-show (pastBoot) never sets it — default CSS is the assembled final state.
  const booting = !pastBoot;
  // Open stage (cold start only): pure black hold, then soft fade, THEN peripheral HUD boot.
  // Mirrors close ending; mid-show seek (pastBoot) never shows open black.
  const OPEN_BLACK_HOLD = 0.85;
  const OPEN_BLACK_FADE = 0.7;
  const openBlackAmt = !booting
    ? 0
    : !shipGo || t < OPEN_BLACK_HOLD
      ? 1
      : t >= OPEN_BLACK_HOLD + OPEN_BLACK_FADE
        ? 0
        : 1 - easeInOutCubic((t - OPEN_BLACK_HOLD) / OPEN_BLACK_FADE);
  // Keep chrome parked through the solid-black beat so assembly starts as black lifts.
  const holdChrome = booting && (!shipGo || t < OPEN_BLACK_HOLD);
  const settled = pastBoot && t < SHOW_CLOSE_AT;
  const closing = pastBoot && t >= SHOW_CLOSE_AT;
  // Viewport blast doors: open after enter; close again during the peripheral HUD shutdown.
  const doorU = t < SHOW_ENTER_AT ? 0 : Math.min(1, (t - SHOW_ENTER_AT) / 2.4);
  const openCover = doorU >= 1 ? 0 : 1 - easeInOutCubic(doorU);
  const closeElapsed = closing ? t - SHOW_CLOSE_AT : 0;
  const doorCloseU = closing
    ? Math.min(1, Math.max(0, (closeElapsed - SHOW_CLOSE_DOOR_DELAY) / SHOW_CLOSE_DOOR_SEC))
    : 0;
  const closeCover = doorCloseU <= 0 ? 0 : doorCloseU >= 1 ? 1 : easeInOutCubic(doorCloseU);
  const cover = Math.max(openCover, closeCover);
  // End stage (after doors meet): black under-layer swallows the scene, then the whole frame
  // collapses CRT-style (vertical to a seam line, then the line retracts to a point). Seek-safe.
  const doorsShutAt = SHOW_CLOSE_DOOR_DELAY + SHOW_CLOSE_DOOR_SEC;
  const endU = closing ? Math.min(1, Math.max(0, (closeElapsed - doorsShutAt) / 1.1)) : 0;
  const endV = easeInOutCubic(Math.min(1, endU / 0.6));
  const endH = easeInOutCubic(Math.max(0, (endU - 0.6) / 0.4));
  const blackUnder = closing && closeElapsed >= doorsShutAt - 0.05;
  const blackTop = closing && endU >= 1;
  // Compositor-only collapse (transform), not clip-path: clip-path repaint of the full 2880 frame
  // stalled the renderer for seconds right at the CRT collapse.
  const frameClip =
    endU > 0
      ? `scale(${Math.max(0.0005, 1 - endH).toFixed(4)}, ${Math.max(0.002, 1 - endV * 0.998).toFixed(4)})`
      : undefined;
  const storm = stormGlitchAmt(t);

  // Exit choreography: keep the departing panel mounted briefly while it plays its exit.
  // Storm segment (17:27→19:00): intentional HUD interference through pullback — do NOT suppress race/glitch.
  const fromLabel = BY_ID[beat.from] ? cineMark(BY_ID[beat.from]) : beat.from;
  const jumpKey = flying ? `${beat.from}>${civ.id}` : null;
  const lastJump = useRef({ from: fromLabel, to: title, progress: 0 });
  if (flying) lastJump.current = { from: fromLabel, to: title, progress: pose.progress };
  const jump = usePresence(jumpKey, 220);
  const dock = usePresence(docked ? civ.id : null, 260);
  const dockCiv = dock.shown ? BY_ID[dock.shown] : null;
  const clk = scrambleClock(t, storm);

  const mode = storm > 0.02 ? "storm" : flying ? "jump" : "hold";
  const modeTag = mode === "storm" ? "STORM" : mode === "jump" ? "JUMP" : "HOLD";

  return (
    <>
    {blackUnder ? <div className="cine-end-black under" aria-hidden /> : null}
    {blackTop ? <div className="cine-end-black top" aria-hidden /> : null}
    {openBlackAmt > 0.001 ? (
      <div
        className="cine-end-black top cine-open-black"
        style={openBlackAmt < 0.999 ? ({ opacity: openBlackAmt } as CSSProperties) : undefined}
        aria-hidden
      />
    ) : null}
    <div
      className="cine-frame"
      data-ship-end={endU >= 1 ? "1" : undefined}
      data-ship-hold={holdChrome ? "1" : "0"}
      data-ship-open-black={openBlackAmt > 0.5 ? "1" : openBlackAmt > 0.001 ? "fade" : "0"}
      data-ship-boot={booting ? "1" : "0"}
      data-ship-settled={settled ? "1" : "0"}
      data-ship-close={closing ? "1" : "0"}
      data-mode={mode}
      data-storm={storm > 0.02 ? "1" : undefined}
      style={
        frameClip
          ? ({ transform: frameClip, transformOrigin: "50% 50%", willChange: "transform", opacity: endU >= 1 ? 0 : 1 } as CSSProperties)
          : storm > 0.02
          ? ({
              ["--storm" as string]: storm.toFixed(3),
              // Keep HUD micro-jitter; avoid large center-slice thrash.
              ["--storm-x" as string]: `${(Math.sin(t * 31.7) * 2.4 * storm + Math.sin(t * 71.3) * 0.8 * storm).toFixed(2)}px`,
              ["--storm-y" as string]: `${(Math.cos(t * 27.1) * 1.8 * storm + Math.cos(t * 53.9) * 0.7 * storm).toFixed(2)}px`,
              ["--storm-skew" as string]: `${(Math.sin(t * 19.3) * 0.4 * storm).toFixed(2)}deg`,
            } as CSSProperties)
          : undefined
      }
      aria-hidden
    >
      <Shell />
      <svg className="cine-bus-rail" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden>
        <path className="cine-draw" pathLength={1} d="M8 32 H992" fill="none" stroke={ION} strokeWidth="0.7" />
        <path className="cine-runner" pathLength={1000} d="M8 32 H992" fill="none" stroke={EMBER} strokeWidth="1.8" strokeLinecap="round" />
        <path className="cine-draw" pathLength={1} d="M8 8 V32" fill="none" stroke={ION} strokeWidth="0.55" style={{ ["--d" as string]: "0.2s" }} />
        <path className="cine-draw" pathLength={1} d="M992 8 V32" fill="none" stroke={ION} strokeWidth="0.55" style={{ ["--d" as string]: "1.1s" }} />
      </svg>
      <header className="cine-bus">
        <div className="cine-bus-mode">
          <em>{modeTag}</em>
          <strong className="tabular-nums">{mode === "jump" ? `${Math.round(pose.progress * 100).toString().padStart(2, "0")}%` : beat.label.slice(0, 6)}</strong>
        </div>
        <div>
          <em>{storm > 0.25 && Math.floor(t * 11) % 4 === 0 ? "CLK?" : "CLK"}</em>
          <strong className="tabular-nums">{clk}</strong>
        </div>
        <BusStatic civ={civ} />
      </header>
      <Bays civ={civ} />
      {dockCiv ? <CineDossier key={dockCiv.id} civ={dockCiv} leaving={dock.leaving} /> : null}
      {jump.shown ? (
        <CineJump
          key={jump.shown}
          from={lastJump.current.from}
          to={lastJump.current.to}
          progress={lastJump.current.progress}
          leaving={jump.leaving}
        />
      ) : null}
      <Foot civ={civ} open={open} mode={mode} />
      {cover > 0.001 ? (
        <div className="cine-shutter" style={{ ["--c" as string]: cover.toFixed(4) }} aria-hidden>
          <i className="cine-door l" />
          <i className="cine-door r" />
          <i className="cine-door-edge l" />
          <i className="cine-door-edge r" />
          <i className="cine-door-seam" />
        </div>
      ) : null}
      {storm > 0.02 ? <div className="cine-storm-noise" aria-hidden /> : null}
      {storm > 0.02 ? <div className="cine-storm-tear" aria-hidden /> : null}
      {storm > 0.02 ? <div className="cine-storm-tear cine-storm-tear--b" aria-hidden /> : null}
      {storm > 0.02 ? <div className="cine-storm-rgb" aria-hidden /> : null}
      <div className="cine-grade" />
    </div>
    </>
  );
}
