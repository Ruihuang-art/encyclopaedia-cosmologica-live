import { useId, useLayoutEffect, useRef, useState } from "react";
import { useNav } from "@/lib/nav-store";

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return h >>> 0;
}

function unit(seed: string) {
  let s = hash(seed) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg className="ship-scan" viewBox="0 0 220 148" aria-hidden>
      <path d="M14 28 L14 14 L28 14" fill="none" stroke="#d0dee6" strokeWidth="0.71" />
      <path d="M192 14 L206 14 L206 28" fill="none" stroke="#d0dee6" strokeWidth="0.71" />
      <path d="M14 120 L14 134 L28 134" fill="none" stroke="#d0dee6" strokeWidth="0.71" />
      <path d="M192 134 L206 134 L206 120" fill="none" stroke="#d0dee6" strokeWidth="0.71" />
      <path d="M16 30 L20 26 L16 134" fill="none" stroke="#e2a463" strokeWidth="0.35" opacity="0.45" />
      <path d="M34 16 H78" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.55" />
      <path d="M142 132 H186" fill="none" stroke="#e2a463" strokeWidth="0.35" opacity="0.7" />
      <path d="M86 16 H98 M104 16 H110" fill="none" stroke="#d0dee6" strokeWidth="0.43" opacity="0.8" />
      {children}
    </svg>
  );
}

function Dial({ seed }: { seed: string }) {
  const rand = unit(seed);
  const dur = (7 + rand() * 9).toFixed(1);
  const back = (11 + rand() * 8).toFixed(1);
  return (
    <Frame>
      <circle cx="110" cy="76" r="46" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.35" />
      <circle cx="110" cy="76" r="46" fill="none" stroke="#d0dee6" strokeWidth="0.56" strokeDasharray="70 18 8 18" />
      <circle cx="110" cy="76" r="32" fill="none" stroke="#e2a463" strokeWidth="0.37" strokeDasharray="3 4" />
      <circle cx="110" cy="76" r="16" fill="none" stroke="#d0dee6" strokeWidth="0.35" />
      <path d="M110 28 V36 M110 116 V124 M62 76 H70 M150 76 H158" fill="none" stroke="#eef6fa" strokeWidth="0.43" />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 110 76" to="360 110 76" dur={`${dur}s`} repeatCount="indefinite" />
        <line x1="110" y1="76" x2="110" y2="32" stroke="#eef6fa" strokeWidth="0.62" />
        <circle cx="110" cy="32" r="1.8" fill="#e2a463" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="360 110 76" to="0 110 76" dur={`${back}s`} repeatCount="indefinite" />
        <circle cx="142" cy="76" r="2" fill="#e2a463" />
      </g>
      <circle cx="110" cy="76" r="2.2" fill="none" stroke="#e2a463" strokeWidth="0.5" />
    </Frame>
  );
}

function Strata({ seed }: { seed: string }) {
  const rand = unit(seed);
  const dur = (5 + rand() * 6).toFixed(1);
  const rows = [28, 44, 58, 74, 90, 106, 120];
  return (
    <Frame>
      <rect x="28" y="24" width="92" height="104" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.35" />
      {rows.map((y, i) => (
        <g key={y}>
          <line x1={32 + (i % 2) * 6} y1={y} x2={112 - (i % 3) * 8} y2={y} stroke={i % 2 ? "#e2a463" : "#d0dee6"} strokeWidth={i % 3 === 0 ? 0.71 : 0.35} opacity={0.45 + (i % 3) * 0.15} />
          <circle cx={36 + ((i * 11) % 24)} cy={y} r="1.15" fill="#e2a463" opacity="0.8" />
        </g>
      ))}
      <circle cx="164" cy="74" r="28" fill="none" stroke="#d0dee6" strokeWidth="0.5" />
      <circle cx="164" cy="74" r="16" fill="none" stroke="#e2a463" strokeWidth="0.35" strokeDasharray="2 2" />
      <path d="M136 74 H192 M164 46 V102" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.55" />
      <line x1="74" y1="22" x2="74" y2="128" stroke="#e2a463" strokeWidth="0.45" strokeDasharray="1 2" />
      <rect className="cine-blink" x="72.5" y="20" width="3" height="3" fill="#e2a463" />
    </Frame>
  );
}

function Wave({ seed }: { seed: string }) {
  const uid = useId().replace(/:/g, "");
  const rand = unit(seed);
  const dur = (4 + rand() * 5).toFixed(1);
  const amp = 10 + rand() * 14;
  const pts = Array.from({ length: 28 }, (_, i) => {
    const x = 24 + (i / 27) * 172;
    const y = 78 - Math.sin(i * 0.48 + rand() * 4) * amp;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <Frame>
      <path d="M24 108 H196" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.4" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={28 + i * 11} y1="108" x2={28 + i * 11} y2={108 - 6 - (i % 5) * (amp / 8)} stroke={i % 2 ? "#e2a463" : "#d0dee6"} strokeWidth="0.5" opacity="0.75" />
      ))}
      <polyline points={pts} fill="none" stroke="#e2ecf1" strokeWidth="0.65" strokeDasharray="90 28" style={{ animation: `scan-dash ${dur}s linear infinite` }} />
      <path id={`${uid}-w`} d="M24 78 H196" fill="none" />
    </Frame>
  );
}

function Lattice({ seed }: { seed: string }) {
  const rand = unit(seed);
  const dur = (9 + rand() * 8).toFixed(1);
  const poly = (r: number, n: number, turn = -Math.PI / 2) =>
    Array.from({ length: n }, (_, i) => {
      const a = turn + (i / n) * Math.PI * 2;
      return `${112 + Math.cos(a) * r},${74 + Math.sin(a) * r}`;
    }).join(" ");
  return (
    <Frame>
      <polygon points={poly(44, 6)} fill="none" stroke="#d0dee6" strokeWidth="0.53" />
      <polygon points={poly(28, 6, 0.5)} fill="none" stroke="#e2a463" strokeWidth="0.37" />
      <polygon points={poly(44, 6)} fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.35" transform="translate(2 2)" />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 112 74" to="360 112 74" dur={`${dur}s`} repeatCount="indefinite" />
        <polygon points={poly(14, 3)} fill="none" stroke="#eef6fa" strokeWidth="0.5" />
        <circle cx="112" cy="60" r="1.7" fill="#e2a463" />
      </g>
      <path d="M112 26 V38 M112 110 V122 M68 74 H80 M144 74 H156" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.7" />
      <circle cx="112" cy="74" r="2" fill="none" stroke="#e2a463" strokeWidth="0.5" />
    </Frame>
  );
}

const FORMS = [Dial, Strata, Wave, Lattice] as const;

export function ShipDress({ seed, form = 0 }: { seed: string; form?: number }) {
  const View = FORMS[form % FORMS.length] ?? Dial;
  return <View seed={seed} />;
}

export function ScanScatter({ seed, helm = false }: { seed: string; helm?: boolean }) {
  return (
    <div className={`scan-field${helm ? " is-helm" : ""}`} aria-hidden>
      <div className="scan-slot a">
        <ShipDress seed={seed} form={0} />
      </div>
      <div className="scan-slot b">
        <ShipDress seed={seed} form={1} />
      </div>
    </div>
  );
}

export function AboveScans({ seed }: { seed: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [bottom, setBottom] = useState(8);
  useLayoutEffect(() => {
    const dock = ref.current?.parentElement;
    if (!dock) return;
    const measure = () => {
      const top = dock.getBoundingClientRect().top;
      setBottom(Math.max(8, window.innerHeight - top + 6));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(dock);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <div ref={ref} className="card-above" style={{ bottom }} aria-hidden>
      <div className="card-above-slot">
        <ShipDress seed={seed} form={2} />
      </div>
      <div className="card-above-slot">
        <ShipDress seed={`${seed}-l`} form={3} />
      </div>
    </div>
  );
}

export function HelmBoard({ seed, open = false }: { seed: string; open?: boolean }) {
  const rand = unit(seed + "-helm");
  const sweep = (9 + rand() * 8).toFixed(1);
  const orbit = (14 + rand() * 10).toFixed(1);
  const scan = (5 + rand() * 4).toFixed(1);
  const wave = (6 + rand() * 5).toFixed(1);
  const uid = useId().replace(/:/g, "");
  return (
    <div className={`helm-board${open ? " is-open" : ""}`}>
      <svg className="ship-scan" viewBox="0 0 280 640" aria-hidden>
        <path d="M18 46 L18 18 L46 18" fill="none" stroke="#d4ecf5" strokeWidth="0.81" />
        <path d="M234 18 L262 18 L262 46" fill="none" stroke="#d4ecf5" strokeWidth="0.81" />
        <path d="M18 594 L18 622 L46 622" fill="none" stroke="#d4ecf5" strokeWidth="0.81" />
        <path d="M234 622 L262 622 L262 594" fill="none" stroke="#d4ecf5" strokeWidth="0.81" />
        <path d="M22 50 L28 44" fill="none" stroke="#e2a463" strokeWidth="0.43" />
        <path d="M54 18 H96 M168 622 H214" fill="none" stroke="#d0dee6" strokeWidth="0.37" opacity="0.7" />
        <path d="M120 18 H132 M140 18 H148" fill="none" stroke="#e2a463" strokeWidth="0.5" />
        <path d="M18 150 V168 M262 470 V488" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.6" />
        <circle cx="140" cy="168" r="92" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.35" />
        <circle cx="140" cy="168" r="92" fill="none" stroke="#d0dee6" strokeWidth="0.62" strokeDasharray="88 22 10 22" />
        <circle cx="140" cy="168" r="68" fill="none" stroke="#e2a463" strokeWidth="0.43" strokeDasharray="4 5" />
        <circle cx="140" cy="168" r="36" fill="none" stroke="#d4ecf5" strokeWidth="0.43" />
        <path d="M140 68 V82 M140 254 V268 M48 168 H62 M218 168 H232" fill="none" stroke="#eef6fa" strokeWidth="0.5" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 140 168" to="360 140 168" dur={`${sweep}s`} repeatCount="indefinite" />
          <line x1="140" y1="168" x2="140" y2="78" stroke="#eef6fa" strokeWidth="0.68" />
          <circle cx="140" cy="78" r="2.2" fill="#e2a463" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 140 168" to="0 140 168" dur={`${orbit}s`} repeatCount="indefinite" />
          <circle cx="208" cy="168" r="2.4" fill="#e2a463" />
          <circle cx="72" cy="168" r="1.4" fill="#d0dee6" />
        </g>
        <circle cx="140" cy="168" r="3" fill="none" stroke="#e2a463" strokeWidth="0.56" />
        <path d="M28 292 H252" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.45" />
        {[318, 340, 362, 384, 406].map((y, i) => (
          <g key={y}>
            <line x1={32 + (i % 2) * 8} y1={y} x2={168 - (i % 3) * 10} y2={y} stroke={i % 2 ? "#e2a463" : "#d0dee6"} strokeWidth={i % 3 === 0 ? 0.81 : 0.39} opacity={0.45 + (i % 3) * 0.15} />
            <circle cx={40 + ((i * 17) % 40)} cy={y} r="1.3" fill="#e2a463" />
          </g>
        ))}
        <circle cx="214" cy="362" r="34" fill="none" stroke="#d0dee6" strokeWidth="0.53" />
        <circle cx="214" cy="362" r="18" fill="none" stroke="#e2a463" strokeWidth="0.35" strokeDasharray="2 2" />
        <path d="M180 362 H248 M214 328 V396" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.5" />
        <line x1="120" y1="308" x2="120" y2="416" stroke="#e2a463" strokeWidth="0.45" strokeDasharray="1 2" />
        <path d="M28 470 H252" fill="none" stroke="#d0dee6" strokeWidth="0.35" opacity="0.4" />
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={32 + i * 14} y1="548" x2={32 + i * 14} y2={548 - 8 - (i % 5) * 7} stroke={i % 2 ? "#e2a463" : "#d0dee6"} strokeWidth="0.5" opacity="0.75" />
        ))}
        <polyline
          points="28,500 52,478 76,512 100,468 124,496 148,454 172,488 196,470 220,502 252,482"
          fill="none"
          stroke="#e2ecf1"
          strokeWidth="0.71"
          strokeDasharray="90 28"
          style={{ animation: `scan-dash ${wave}s linear infinite` }}
        />
        <path id={`${uid}-helm`} d="M28 492 H252" fill="none" />
      </svg>
    </div>
  );
}

export function LiveScans() {
  const phase = useNav((s) => s.phase);
  const id = useNav((s) => s.selectedId);
  const card = useNav((s) => s.selectedArchive);
  if (phase !== "arrived" && phase !== "transit") return null;
  const seed = card?.code ?? id;
  if (!seed) return null;
  return <ScanScatter seed={seed} />;
}
