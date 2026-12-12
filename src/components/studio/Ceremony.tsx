import { useEffect, useMemo, useRef, useState } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import type { ClaimView } from "@/lib/claims";
import { mapAnchor } from "@/lib/map-lite";
import { discoveryTime } from "./CivDossier";

/**
 * 建档 ceremony (ui12, ~3.9 s, tap to skip): the create view's data is gathered into the star map.
 *  0.00  manifest: the dossier's data rows type in over the panel (coords, discoverer, time, seed…)
 *  0.70  stream: rows + perimeter samples collapse along hairline streams into the panel centre;
 *        the console folds into that point (StudioDesk CSS, same clock)
 *  1.15  map on: the star map fades back in and flies to the civ's coordinates (onMapOn)
 *  1.50  collapsed: the console unmounts (onCollapsed) — only the data node remains
 *  1.60  travel: the node flies (arced, trailing hairlines) to the live coordinate marker
 *  3.30  lock: rings converge onto the marker, coordinates decode beside it
 *  3.90  done → the archive card unfolds at the marker (onDone)
 * Reduced motion: map on + card at once. No progress bars.
 */
/** the lock beat waits at most this long (ms) past CER.lock for the camera to arrive */
const CER_LOCK_CAP = 4000;
export const CER = {
  stream: 700,
  map: 1150,
  collapsed: 1500,
  travel: 1600,
  lock: 3300,
  done: 3900,
};

type Rect = { x: number; y: number; w: number; h: number };

function rows(v: ClaimView, extra: { snr: string; pol: string }) {
  return [
    ["L", v.coords.l],
    ["B", v.coords.b],
    ["DIST", v.coords.dist],
    ["发现者", v.nickname?.trim() || "匿名观测者"],
    ["发现于", discoveryTime(v.createdAt)],
    ["SEED", String(v.seed >>> 0)],
    ["SNR", extra.snr],
    ["POL", extra.pol],
    ["CODE", v.code],
  ] as const;
}

export function Ceremony({
  view,
  origin,
  reduced,
  arrived,
  onMapOn,
  onCollapsed,
  onDone,
}: {
  view: ClaimView;
  /** the panel's rect when the ceremony starts (viewport px) */
  origin: Rect;
  reduced: boolean;
  /** the map camera rests at the civ's coordinates (the lock beat waits for it, max CER_LOCK_CAP ms) */
  arrived: boolean;
  onMapOn: () => void;
  onCollapsed: () => void;
  onDone: () => void;
}) {
  const fired = useRef({ map: false, collapsed: false, done: false });
  const cbs = useRef({ onMapOn, onCollapsed, onDone });
  cbs.current = { onMapOn, onCollapsed, onDone };
  const fire = (k: "map" | "collapsed" | "done") => {
    if (fired.current[k]) return;
    fired.current[k] = true;
    if (k === "map") cbs.current.onMapOn();
    else if (k === "collapsed") cbs.current.onCollapsed();
    else cbs.current.onDone();
  };
  const skip = () => {
    fire("map");
    fire("collapsed");
    fire("done");
  };
  const [stage, setStage] = useState<"manifest" | "stream" | "travel" | "lock">("manifest");
  const cx = origin.x + origin.w / 2;
  const cy = origin.y + origin.h / 2;
  const data = useMemo(() => {
    let h = (view.seed ^ 0x9e3779b9) >>> 0;
    const r = () => {
      h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
      h = (h ^ (h >>> 12)) >>> 0;
      return h / 4294967296;
    };
    const list = rows(view, {
      snr: `${(18 + r() * 14).toFixed(1)} dB`,
      pol: `${Math.round(r() * 180)}°`,
    });
    // perimeter samples of the panel → streams into the centre
    const per: { x: number; y: number; d: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const t = r();
      const side = i % 4;
      const x =
        side === 0 || side === 2
          ? origin.x + t * origin.w
          : side === 1
            ? origin.x + origin.w
            : origin.x;
      const y =
        side === 1 || side === 3
          ? origin.y + t * origin.h
          : side === 2
            ? origin.y + origin.h
            : origin.y;
      per.push({ x, y, d: Math.round(r() * 420) });
    }
    return { list, per };
  }, [view, origin.x, origin.y, origin.w, origin.h]);

  // clock
  useEffect(() => {
    if (reduced) {
      skip();
      return;
    }
    const ids = [
      window.setTimeout(() => setStage("stream"), CER.stream),
      window.setTimeout(() => fire("map"), CER.map),
      window.setTimeout(() => fire("collapsed"), CER.collapsed),
      window.setTimeout(() => setStage("travel"), CER.travel),
      window.setTimeout(() => setLockDue(true), CER.lock),
      window.setTimeout(() => setLockDue("cap"), CER.lock + CER_LOCK_CAP),
    ];
    return () => ids.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // lock: at CER.lock once the camera rests on the coordinates (slow GPUs: the node hovers on the
  // live marker until then, max CER_LOCK_CAP) → done CER.done - CER.lock later
  const [lockDue, setLockDue] = useState<boolean | "cap">(false);
  useEffect(() => {
    if (reduced || stage !== "travel" || !lockDue || (!arrived && lockDue !== "cap")) return;
    setStage("lock");
    doneTimer.current = window.setTimeout(() => fire("done"), CER.done - CER.lock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, lockDue, arrived, reduced]);
  const doneTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(doneTimer.current), []);

  // travel + lock: node follows the live marker (rAF, no React renders)
  const node = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGPolylineElement>(null);
  const lock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (stage !== "travel" && stage !== "lock") return;
    const t0 = performance.now() - (stage === "lock" ? CER.lock - CER.travel : 0);
    const pts: [number, number][] = [];
    let raf = 0;
    const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const W = window.innerWidth;
      const H = window.innerHeight;
      // live marker position, kept on screen while the camera is still settling
      const tx = Math.max(W * 0.04, Math.min(W * 0.96, mapAnchor.ok ? mapAnchor.x : W * 0.4));
      const ty = Math.max(H * 0.08, Math.min(H * 0.86, mapAnchor.ok ? mapAnchor.y : H * 0.46));
      const u = Math.min(1, (now - t0) / (CER.lock - CER.travel));
      const e = ease(u);
      // quadratic arc: control point lifted perpendicular to the chord
      const mx = (cx + tx) / 2;
      const my = (cy + ty) / 2 - Math.max(80, Math.hypot(tx - cx, ty - cy) * 0.35);
      const x = (1 - e) * (1 - e) * cx + 2 * (1 - e) * e * mx + e * e * tx;
      const y = (1 - e) * (1 - e) * cy + 2 * (1 - e) * e * my + e * e * ty;
      if (node.current) node.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (lock.current) lock.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      pts.push([x, y]);
      if (pts.length > 26) pts.shift();
      trail.current?.setAttribute(
        "points",
        pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
      );
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [stage, cx, cy]);

  if (reduced) return null;
  const rowX = origin.x + origin.w * 0.07;
  const rowY = origin.y + origin.h * 0.17;
  const rowH = Math.max(22, origin.h * 0.058);
  return (
    <div
      className={`ceremony fixed inset-0 z-[12] cursor-pointer select-none is-${stage}`}
      data-slot="ceremony"
      data-stage={stage}
      onPointerDown={(e) => {
        e.stopPropagation();
        skip();
      }}
      aria-label="档案归集中，轻触跳过"
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <g fill="none" strokeWidth="1">
          {/* streams: manifest rows + panel perimeter → the convergence point */}
          {data.list.map((_, i) => (
            <path
              key={`r${i}`}
              className="cer-stream"
              d={`M${rowX} ${rowY + i * rowH + rowH * 0.5}L${cx} ${cy}`}
              pathLength={1}
              stroke={i === 0 || i === 1 ? "#f0b878" : "#9fc9da"}
              strokeOpacity="0.8"
              style={{ ["--cd" as string]: `${CER.stream + i * 45}ms` }}
            />
          ))}
          {data.per.map((p, i) => (
            <path
              key={`p${i}`}
              className="cer-stream is-faint"
              d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${cx} ${cy}`}
              pathLength={1}
              stroke="#6fb6cf"
              strokeOpacity="0.55"
              style={{ ["--cd" as string]: `${CER.stream + 120 + p.d}ms` }}
            />
          ))}
          <polyline ref={trail} className="cer-trail" stroke="#f0b878" strokeOpacity="0.75" />
        </g>
      </svg>

      {/* manifest rows (fly into the centre on "stream") */}
      {data.list.map(([k, v], i) => (
        <div
          key={k}
          className="cer-row absolute flex items-baseline gap-3 whitespace-nowrap font-mono"
          style={{
            left: rowX,
            top: rowY + i * rowH,
            fontSize: Math.max(11, rowH * 0.5),
            ["--tx" as string]: `${cx - rowX}px`,
            ["--ty" as string]: `${cy - (rowY + i * rowH)}px`,
            ["--cd" as string]: `${i * 55}ms`,
            ["--sd" as string]: `${CER.stream + i * 45}ms`,
          }}
        >
          <span className="w-[4.5em] text-[#9fc9da]/60 tracking-[0.2em]">{k}</span>
          <span className={i < 3 ? "text-path-hot" : "text-ivory/85"}>
            <DecodeText text={v} delay={80 + i * 55} duration={420} />
          </span>
        </div>
      ))}

      {/* perimeter particles */}
      {data.per.map((p, i) => (
        <span
          key={`d${i}`}
          className="cer-dot absolute left-0 top-0"
          style={{
            transform: `translate3d(${p.x}px, ${p.y}px, 0)`,
            ["--x0" as string]: `${p.x}px`,
            ["--y0" as string]: `${p.y}px`,
            ["--x1" as string]: `${cx}px`,
            ["--y1" as string]: `${cy}px`,
            ["--cd" as string]: `${CER.stream + 120 + p.d}ms`,
          }}
        />
      ))}

      {/* convergence point (centre of the panel) */}
      {stage === "manifest" || stage === "stream" ? (
        <div
          className="cer-core absolute left-0 top-0"
          style={{ transform: `translate3d(${cx}px, ${cy}px, 0)` }}
        >
          <span className="cer-core-ring" />
          <span className="cer-core-dot" />
        </div>
      ) : null}

      {/* travelling data node */}
      {stage === "travel" ? (
        <div ref={node} className="cer-node absolute left-0 top-0">
          <span className="cer-core-dot" />
          <span className="cer-node-cross" />
        </div>
      ) : null}

      {/* lock rings at the marker */}
      {stage === "lock" ? (
        <div ref={lock} className="cer-lock absolute left-0 top-0">
          <span className="cer-ring r1" />
          <span className="cer-ring r2" />
          <span className="cer-ring r3" />
          <span className="cer-core-dot" />
          <p className="cer-lock-label absolute left-6 top-3 whitespace-nowrap font-mono text-xs tracking-[0.16em] text-path-hot">
            <DecodeText
              text={`${view.coords.l} ${view.coords.b} · ${view.coords.dist}`}
              duration={500}
            />
            <span className="ml-3 font-display text-micro tracking-[0.2em] text-cyan">已归档</span>
          </p>
        </div>
      ) : null}

      <p className="cer-skip pointer-events-none absolute bottom-[3vh] left-1/2 -translate-x-1/2 font-display text-micro tracking-[0.24em] text-[#9fc9da]/55">
        档案归集中 · 轻触跳过
      </p>
    </div>
  );
}
