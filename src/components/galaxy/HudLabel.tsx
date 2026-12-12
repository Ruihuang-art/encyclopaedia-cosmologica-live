import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";

const GLYPHS = "0123456789+−·°/";

/** Text that "decodes" from cycling mono glyphs into its final value as u goes 0 → 1. */
export function decodeText(text: string, u: number, t: number) {
  if (u <= 0) return "";
  if (u >= 1) return text;
  const n = text.length;
  const fixed = Math.floor(u * n);
  let s = text.slice(0, fixed);
  for (let i = fixed; i < n; i++) {
    const ch = text[i]!;
    s += ch === " " ? " " : GLYPHS[Math.floor(t * 30 + i * 7) % GLYPHS.length]!;
  }
  return s;
}

/**
 * Thin-mono 3D label (round 2): DOM text pinned in 3D, no box. Each frame `drive(t)` returns
 * [decode 0..1, opacity 0..1]; the text decodes as it appears and fades with the scene.
 */
export function HudLabel({
  text,
  position,
  className = "",
  drive,
  offset,
}: {
  text: string;
  position: [number, number, number];
  className?: string;
  drive: (t: number) => [number, number];
  offset?: [number, number];
}) {
  const root = useRef<HTMLDivElement>(null);
  const span = useRef<HTMLSpanElement>(null);
  const t0 = useRef(-1);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const [show, op] = drive(t);
    if (show <= 0) t0.current = -1;
    else if (t0.current < 0) t0.current = t;
    const u = t0.current < 0 ? 0 : Math.min(1, (t - t0.current) / 0.65) * Math.min(1, show * 1.5);
    const s = decodeText(text, u, t);
    if (span.current && span.current.textContent !== s) span.current.textContent = s;
    if (root.current) {
      const o = String(Math.round(op * 100) / 100);
      if (root.current.style.opacity !== o) root.current.style.opacity = o;
    }
  });
  return (
    <Html position={position} center={!offset} zIndexRange={[1, 2]} style={{ pointerEvents: "none" }}>
      <div ref={root} className={`holo-label ${className}`} style={{ opacity: 0, transform: offset ? `translate(${offset[0]}px, ${offset[1]}px)` : undefined }}>
        <span ref={span} />
      </div>
    </Html>
  );
}
