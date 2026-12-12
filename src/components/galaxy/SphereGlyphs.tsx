import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Hairlines, dotSprite, lineSegs, type HairlinesHandle } from "./Hairlines";
import { HudLabel } from "./HudLabel";
import { easeOut3, sinceArrive, sinceEnter } from "@/lib/choreo";
import { useNav } from "@/lib/nav-store";
import { useShow } from "@/lib/show-store";
import { Line } from "@react-three/drei";
import { VOYAGE_SET, type Civilization } from "@/lib/civilizations";
import { sceneFocus } from "@/lib/scene-focus";

type Kind =
  | "orrery"
  | "radiate"
  | "geodesic"
  | "soccer"
  | "latlong"
  | "cloud"
  | "wispy"
  | "dim";

function kindFor(id: string): Kind {
  switch (id) {
    case "sol":
      return "orrery";
    case "orion-watch":
      return "radiate";
    case "zhenghe":
      return "geodesic";
    case "dyson-bloom":
      return "soccer";
    case "heliosyne":
      return "latlong";
    case "andromeda-shore":
      return "cloud";
    case "void-rim":
      return "wispy";
    default: {
      const keys: Kind[] = ["radiate", "geodesic", "soccer", "latlong", "cloud", "wispy"];
      let h = 0;
      for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0;
      return keys[h % keys.length]!;
    }
  }
}

function fibonacci(n: number, r: number, jitter = 0) {
  const pos = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const rr = r * (1 + ((i * 17) % 10) * 0.01 * jitter);
    pos[i * 3] = Math.cos(th) * rad * rr;
    pos[i * 3 + 1] = y * rr;
    pos[i * 3 + 2] = Math.sin(th) * rad * rr;
  }
  return pos;
}

function icoEdges(r: number, detail: number) {
  const ico = new THREE.IcosahedronGeometry(r, detail);
  const edges = new THREE.EdgesGeometry(ico, 1);
  ico.dispose();
  return edges;
}

function dodecaEdges(r: number) {
  const d = new THREE.DodecahedronGeometry(r, 0);
  const edges = new THREE.EdgesGeometry(d, 1);
  d.dispose();
  return edges;
}

function latLong(r: number, mer: number, par: number, segs: number) {
  const pos: number[] = [];
  for (let m = 0; m < mer; m++) {
    const lon = (m / mer) * Math.PI * 2;
    for (let i = 0; i < segs; i++) {
      const t0 = (i / segs) * Math.PI - Math.PI / 2;
      const t1 = ((i + 1) / segs) * Math.PI - Math.PI / 2;
      pos.push(
        r * Math.cos(t0) * Math.cos(lon),
        r * Math.sin(t0),
        r * Math.cos(t0) * Math.sin(lon),
        r * Math.cos(t1) * Math.cos(lon),
        r * Math.sin(t1),
        r * Math.cos(t1) * Math.sin(lon),
      );
    }
  }
  for (let p = 1; p < par; p++) {
    const lat = (p / par) * Math.PI - Math.PI / 2;
    const c = Math.cos(lat);
    const y = r * Math.sin(lat);
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      pos.push(
        r * c * Math.cos(a0),
        y,
        r * c * Math.sin(a0),
        r * c * Math.cos(a1),
        y,
        r * c * Math.sin(a1),
      );
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

function radialSpikes(n: number, r0: number, r1: number) {
  const pos = new Float32Array(n * 6);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const dx = Math.cos(th) * rad;
    const dz = Math.sin(th) * rad;
    pos[i * 6] = dx * r0;
    pos[i * 6 + 1] = y * r0;
    pos[i * 6 + 2] = dz * r0;
    pos[i * 6 + 3] = dx * r1;
    pos[i * 6 + 4] = y * r1;
    pos[i * 6 + 5] = dz * r1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return g;
}

function circleLoop(r: number, segs: number, ox = 0, oy = 0) {
  const pos: number[] = [];
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    pos.push(Math.cos(a0) * r + ox, oy, Math.sin(a0) * r, Math.cos(a1) * r + ox, oy, Math.sin(a1) * r);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

function orreryLines(s: number) {
  const pos: number[] = [];
  const rings = [1.1, 1.7, 2.35, 3.05, 3.7];
  for (const r of rings) {
    const segs = 64;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      pos.push(
        Math.cos(a0) * r * s,
        0,
        Math.sin(a0) * r * s,
        Math.cos(a1) * r * s,
        0,
        Math.sin(a1) * r * s,
      );
    }
  }
  // offset inner system
  const ox = 0.55 * s;
  for (const r of [0.7, 1.15]) {
    for (let i = 0; i < 48; i++) {
      const a0 = (i / 48) * Math.PI * 2;
      const a1 = ((i + 1) / 48) * Math.PI * 2;
      pos.push(
        Math.cos(a0) * r * s + ox,
        0.02,
        Math.sin(a0) * r * s,
        Math.cos(a1) * r * s + ox,
        0.02,
        Math.sin(a1) * r * s,
      );
    }
  }
  // radial spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = 0.35 * s;
    const outer = 3.7 * s;
    pos.push(Math.cos(a) * inner, 0, Math.sin(a) * inner, Math.cos(a) * outer, 0, Math.sin(a) * outer);
  }
  // diagonal slash
  pos.push(-3.2 * s, 0, 2.4 * s, 3.4 * s, 0, -1.8 * s);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

function Wire({
  geom,
  color,
  opacity,
}: {
  geom: THREE.BufferGeometry;
  color: string;
  opacity: number;
}) {
  return (
    <lineSegments geometry={geom} frustumCulled={false}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </lineSegments>
  );
}

function Dots({
  positions,
  color,
  size,
  opacity,
}: {
  positions: Float32Array;
  color: string;
  size: number;
  opacity: number;
}) {
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);
  useEffect(() => () => geom.dispose(), [geom]);
  return (
    <points geometry={geom} frustumCulled={false}>
      <pointsMaterial map={dotSprite()} alphaTest={0.01}
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

function ring(r: number, n = 160, a0 = 0, a1 = Math.PI * 2, plane: "xz" | "xy" = "xz") {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push(plane === "xz" ? [Math.cos(a) * r, 0, Math.sin(a) * r] : [Math.cos(a) * r, Math.sin(a) * r, 0]);
  }
  return pts;
}

/**
 * Main coordinate axes at the departure point (round 2, film-HUD grade).
 * AA hairline axes (positive half emissive, negative half dashed), graduations every L/10 with
 * numeric thin-mono labels at L/2 and L that decode as the axis draws, chevron caps, a graduated
 * azimuth ring, a counter-rotating ember bearing arc and an elevation quadrant — every ring
 * turning at its own slow rate. Choreography: draws in on entering, and replays staggered
 * X → Y → Z on each arrival at Earth. The hub breathes gently while locked.
 */
function segs(list: [number, number, number][][], o0: number, o1: number) {
  const pos: number[] = [];
  const ord: number[] = [];
  list.forEach((pts) => {
    let total = 0;
    const L: number[] = [0];
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1]!;
      const q = pts[i]!;
      total += Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
      L.push(total);
    }
    for (let i = 1; i < pts.length; i++) {
      pos.push(...pts[i - 1]!, ...pts[i]!);
      ord.push(o0 + ((o1 - o0) * L[i]!) / (total || 1));
    }
  });
  return { pos, ord };
}
function dashed(a: [number, number, number], b: [number, number, number], n: number, o0: number, o1: number) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i < n; i++) {
    if (i % 2) continue;
    const t0 = i / n;
    const t1 = (i + 0.6) / n;
    pos.push(a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0, a[2] + (b[2] - a[2]) * t0, a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1, a[2] + (b[2] - a[2]) * t1);
    ord.push(o0 + (o1 - o0) * t1);
  }
  return { pos, ord };
}
function gradOrdered(L: number) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let k = 1; k <= 10; k++) {
    const t = (k / 10) * L;
    const h = (k % 5 === 0 ? 0.075 : 0.032) * L;
    const o = (k / 10) * 0.85;
    pos.push(t, -h, 0, t, h, 0);
    ord.push(o);
    pos.push(-t, -h, 0, -t, h, 0);
    ord.push(o);
    pos.push(0, -h, t, 0, h, t);
    ord.push(o);
    pos.push(0, -h, -t, 0, h, -t);
    ord.push(o);
    pos.push(-h, t, 0, h, t, 0);
    ord.push(o);
    if (k <= 6) {
      pos.push(-h * 0.6, -t * 0.6, 0, h * 0.6, -t * 0.6, 0);
      ord.push(o);
    }
  }
  return { pos, ord };
}
function azGrads(r: number) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r0 = r * (major ? 0.9 : 0.955);
    pos.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * r, 0, Math.sin(a) * r);
    ord.push(i / 72);
  }
  return { pos, ord };
}

export function ShipAxis({ scale }: { scale: number }) {
  const L = 4.6 * scale;
  const R = L * 0.74;
  const geo = useMemo(() => {
    const cap = L * 0.06;
    const ax = (d: [number, number, number], len: number) => lineSegs([0, 0, 0], [d[0] * len, d[1] * len, d[2] * len], 32);
    return {
      x: ax([1, 0, 0], L),
      y: ax([0, 1, 0], L),
      z: ax([0, 0, 1], L),
      xn: dashed([0, 0, 0], [-L, 0, 0], 36, 0, 1),
      yn: dashed([0, 0, 0], [0, -L * 0.6, 0], 22, 0, 1),
      zn: dashed([0, 0, 0], [0, 0, -L], 36, 0, 1),
      caps: segs(
        [
          [[L - cap * 1.6, cap, 0], [L + cap * 0.2, 0, 0], [L - cap * 1.6, -cap, 0]],
          [[-cap, L - cap * 1.6, 0], [0, L + cap * 0.2, 0], [cap, L - cap * 1.6, 0]],
          [[cap, 0, L - cap * 1.6], [0, 0, L + cap * 0.2], [-cap, 0, L - cap * 1.6]],
        ],
        0.85,
        1,
      ),
      grads: gradOrdered(L),
      elev: (() => {
        const e = segs([ring(L * 0.52, 60, 0, Math.PI / 2, "xy")], 0.2, 0.9);
        const t = elevTicks(L * 0.52);
        return { pos: [...e.pos, ...t.pos], ord: [...e.ord, ...t.ord] };
      })(),
      az: (() => {
        const r0 = segs([ring(R, 160)], 0, 1);
        const g = azGrads(R);
        return { pos: [...r0.pos, ...g.pos], ord: [...r0.ord, ...g.ord] };
      })(),
      outerRing: (() => {
        const pts = ring(R * 1.12, 200);
        const pos: number[] = [];
        const ord: number[] = [];
        for (let i = 1; i < pts.length; i++) {
          if (i % 5 >= 2) continue;
          pos.push(...pts[i - 1]!, ...pts[i]!);
          ord.push(i / pts.length);
        }
        return { pos, ord };
      })(),
      arcs: segs([0, 2.1, 4.2].map((a) => ring(R * 1.12, 40, a, a + 0.62)), 0, 1),
      hub: segs([ring(L * 0.07, 48)], 0, 1),
    };
  }, [L, R]);

  const az = useRef<THREE.Group>(null);
  const brg = useRef<THREE.Group>(null);
  const elevG = useRef<THREE.Group>(null);
  const hubG = useRef<THREE.Group>(null);
  const H = useRef<Record<string, HairlinesHandle | null>>({});
  const reg = (k: string) => (h: HairlinesHandle | null) => void (H.current[k] = h);
  const drawRef = useRef({ x: 0, y: 0, z: 0, ring: 0 });

  useFrame((st, dt) => {
    const t = st.clock.elapsedTime;
    if (az.current) az.current.rotation.y += dt * 0.035;
    if (brg.current) brg.current.rotation.y -= dt * 0.09;
    if (elevG.current) elevG.current.rotation.y = Math.sin(t * 0.07) * 0.5;
    if (hubG.current) hubG.current.scale.setScalar(1 + Math.sin(t * 1.3) * 0.06);
    const se = sinceEnter(t);
    const sa = sinceArrive(t, "sol");
    const stag = (s: number, delay: number, dur: number) => easeOut3((s - delay) / dur) * 1.12;
    const D = drawRef.current;
    if (sa >= 0 && sa < 3.2) {
      D.x = stag(sa, 0.15, 0.9);
      D.y = stag(sa, 0.4, 0.9);
      D.z = stag(sa, 0.65, 0.9);
      D.ring = stag(sa, 0.8, 1.4);
    } else {
      const e = se < 0 ? 0 : 1;
      D.x = se < 0 ? 0 : Math.max(e * stag(se, 0.6, 1.0), sa >= 0 ? 1.12 : 0);
      D.y = se < 0 ? 0 : Math.max(stag(se, 0.85, 1.0), sa >= 0 ? 1.12 : 0);
      D.z = se < 0 ? 0 : Math.max(stag(se, 1.1, 1.0), sa >= 0 ? 1.12 : 0);
      D.ring = se < 0 ? 0 : Math.max(stag(se, 1.2, 1.6), sa >= 0 ? 1.12 : 0);
    }
    const h = H.current;
    h.x?.setDraw(D.x);
    h.xn?.setDraw(D.x);
    h.y?.setDraw(D.y);
    h.yn?.setDraw(D.y);
    h.z?.setDraw(D.z);
    h.zn?.setDraw(D.z);
    h.caps?.setDraw(Math.min(D.x, D.y, D.z));
    h.grads?.setDraw(Math.min(D.x, D.z));
    h.elev?.setDraw(D.y);
    h.az?.setDraw(D.ring);
    h.outer?.setDraw(D.ring);
    h.arcs?.setDraw(D.ring);
    h.hub?.setDraw(D.x);
  });

  const tickVals = [5, 10];
  const lab = (axis: "x" | "y" | "z", k: number) => {
    const v = (k / 10) * L;
    const p: [number, number, number] = axis === "x" ? [v, -L * 0.14, 0] : axis === "y" ? [L * 0.12, v, 0] : [0, -L * 0.14, v];
    const txt = `${axis.toUpperCase()} ${v.toFixed(1)}`;
    const key = axis;
    return (
      <HudLabel
        key={`${axis}${k}`}
        text={k === 10 ? `+${axis.toUpperCase()}` : txt}
        position={k === 10 ? (axis === "x" ? [L * 1.12, 0, 0] : axis === "y" ? [0, L * 1.12, 0] : [0, 0, L * 1.12]) : p}
        className={k === 10 ? "is-axis" : "is-tick"}
        drive={() => {
          const d = drawRef.current[key];
          const show = d > k / 10 ? 1 : 0;
          return [show, show * 0.85 * axisVis()];
        }}
      />
    );
  };

  return (
    <group>
      <Hairlines ref={reg("x")} positions={geo.x.pos} order={geo.x.ord} color="#e2a463" edgeColor="#ffe7c2" opacity={0.95} width={1.2} glow={0.5} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("xn")} positions={geo.xn.pos} order={geo.xn.ord} color="#e2a463" opacity={0.42} width={0.9} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("y")} positions={geo.y.pos} order={geo.y.ord} color="#7fc0d4" edgeColor="#e6f6fb" opacity={0.95} width={1.2} glow={0.4} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("yn")} positions={geo.yn.pos} order={geo.yn.ord} color="#7fc0d4" opacity={0.42} width={0.9} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("z")} positions={geo.z.pos} order={geo.z.ord} color="#d0dee6" opacity={0.85} width={1.1} glow={0.25} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("zn")} positions={geo.zn.pos} order={geo.zn.ord} color="#d0dee6" opacity={0.36} width={0.9} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("caps")} positions={geo.caps.pos} order={geo.caps.ord} color="#f7d3a2" opacity={0.95} width={1.15} draw={0} fade={[60, 200]} />
      <Hairlines ref={reg("grads")} positions={geo.grads.pos} order={geo.grads.ord} color="#d0dee6" opacity={0.6} width={0.8} draw={0} fade={[60, 200]} />
      <group ref={elevG}>
        <Hairlines ref={reg("elev")} positions={geo.elev.pos} order={geo.elev.ord} color="#7fc0d4" opacity={0.5} width={0.8} draw={0} fade={[60, 200]} />
      </group>
      <group ref={az}>
        <Hairlines ref={reg("az")} positions={geo.az.pos} order={geo.az.ord} color="#d0dee6" opacity={0.48} width={0.85} draw={0} fade={[60, 200]} />
      </group>
      <group ref={brg}>
        <Hairlines ref={reg("outer")} positions={geo.outerRing.pos} order={geo.outerRing.ord} color="#d0dee6" opacity={0.24} width={0.7} draw={0} fade={[60, 200]} />
        <Hairlines ref={reg("arcs")} positions={geo.arcs.pos} order={geo.arcs.ord} color="#e2a463" opacity={0.6} width={1.3} glow={0.35} draw={0} fade={[60, 200]} />
      </group>
      <group ref={hubG}>
        <Hairlines ref={reg("hub")} positions={geo.hub.pos} order={geo.hub.ord} color="#f7d3a2" opacity={0.9} width={1} draw={0} fade={[60, 200]} />
      </group>
      {(["x", "y", "z"] as const).flatMap((axis) => tickVals.map((k) => lab(axis, k)))}
    </group>
  );
}

/** Axis labels only while the departure chrome is the focus (overview or at Earth), never over cards elsewhere. */
function axisVis() {
  const nav = useNav.getState();
  if (useShow.getState().mode === "cinema") return 0.8;
  if (nav.phase === "arrived") return nav.selectedId === "sol" ? 1 : 0;
  return sceneFocus.dim > 0.62 ? 0.75 : 0;
}

function elevTicks(r: number) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i <= 9; i++) {
    const a = (i / 9) * (Math.PI / 2);
    const r0 = r * (i % 3 === 0 ? 0.9 : 0.95);
    pos.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r, Math.sin(a) * r, 0);
    ord.push(0.2 + (i / 9) * 0.7);
  }
  return { pos, ord };
}

function Spin({
  speed,
  axis = [0, 1, 0],
  wobble = 0,
  children,
}: {
  speed: number;
  axis?: [number, number, number];
  wobble?: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((st, dt) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += dt * speed * axis[1];
    g.rotation.z += dt * speed * axis[2] * 0.45;
    if (wobble) g.rotation.x = Math.sin(st.clock.elapsedTime * 0.35) * wobble + axis[0] * 0.15;
  });
  return <group ref={ref}>{children}</group>;
}

export function DimGroup({ selected, children }: { selected: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const k = selected ? 1 : 0.08 + sceneFocus.dim * 0.92;
    g.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      const mat = mesh.material as THREE.Material & { opacity?: number };
      if (!mat || mat.opacity == null) return;
      if (mesh.userData.baseOp == null) mesh.userData.baseOp = mat.opacity;
      mat.opacity = mesh.userData.baseOp * k;
      mat.transparent = true;
    });
  });
  return <group ref={ref}>{children}</group>;
}

/* ───────────────────────── R3b civilization glyphs ─────────────────────────
 * One visual language, distinct per civilization:
 *  - every stroke is an AA screen-space Hairline (constant px weight, depth fade) instead of 1px GL lines
 *  - weight hierarchy: primary body 0.8px · secondary 0.6px · ember accents 0.85px + soft glow
 *  - crisp hot core sprite over a soft dark halo, so the glyph stays readable over the multi-hue web
 *  - Kardashev band: I = equatorial survey graduations · II = two inclined orbits with collector beads ·
 *    III = dashed outer ring + three slow spiral arms; Earth keeps its orrery
 *  - choreography: latitude-scan draw-in on entering (body → inner → band), replayed on arrival;
 *    while selected a thin latitude scan ring sweeps the body; every layer turns at its own slow rate
 *  - no translucent shells / solid spheres / torus meshes (no fake 3D gloss)
 */
type Seg = { pos: number[]; ord: number[] };
const segOf = (g: THREE.BufferGeometry, r: number): Seg => {
  const a = g.getAttribute("position").array as ArrayLike<number>;
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i + 5 < a.length; i += 6) {
    pos.push(a[i]!, a[i + 1]!, a[i + 2]!, a[i + 3]!, a[i + 4]!, a[i + 5]!);
    const y = (a[i + 1]! + a[i + 4]!) / 2;
    ord.push(0.9 * (1 - (y / (r || 1) + 1) / 2));
  }
  g.dispose();
  return { pos, ord };
};
const icoSeg = (r: number, detail: number) => segOf(icoEdges(r, detail), r);
const dodecaSeg = (r: number) => segOf(dodecaEdges(r), r);
function circleSeg(r: number, n: number, gap = 0, y = 0): Seg {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i < n; i++) {
    if (gap && i % gap === gap - 1) continue;
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    pos.push(Math.cos(a0) * r, y, Math.sin(a0) * r, Math.cos(a1) * r, y, Math.sin(a1) * r);
    ord.push(i / n);
  }
  return { pos, ord };
}
function tickRing(r: number, n: number, majEvery: number, hMin: number, hMaj: number): { min: Seg; maj: Seg } {
  const min: Seg = { pos: [], ord: [] };
  const maj: Seg = { pos: [], ord: [] };
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const M = k % majEvery === 0;
    const h = M ? hMaj : hMin;
    const t = M ? maj : min;
    t.pos.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * (r + h), 0, Math.sin(a) * (r + h));
    t.ord.push(k / n);
  }
  return { min, maj };
}
function latLongSeg(r: number, mer: number, par: number, n: number): { maj: Seg; min: Seg } {
  const maj: Seg = { pos: [], ord: [] };
  const min: Seg = { pos: [], ord: [] };
  const P = (lat: number, lon: number) => [r * Math.cos(lat) * Math.cos(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.sin(lon)];
  for (let m = 0; m < mer; m++) {
    const lon = (m / mer) * Math.PI * 2;
    const t = m % 3 === 0 ? maj : min;
    for (let i = 0; i < n; i++) {
      const t0 = (i / n) * Math.PI - Math.PI / 2;
      const t1 = ((i + 1) / n) * Math.PI - Math.PI / 2;
      t.pos.push(...P(t0, lon), ...P(t1, lon));
      t.ord.push(0.9 * (1 - (Math.sin((t0 + t1) / 2) + 1) / 2));
    }
  }
  for (let q = 1; q < par; q++) {
    const lat = (q / par) * Math.PI - Math.PI / 2;
    const t = q * 2 === par ? maj : min;
    for (let i = 0; i < n * 2; i++) {
      const a0 = (i / (n * 2)) * Math.PI * 2;
      const a1 = ((i + 1) / (n * 2)) * Math.PI * 2;
      t.pos.push(...P(lat, a0), ...P(lat, a1));
      t.ord.push(0.9 * (1 - (Math.sin(lat) + 1) / 2));
    }
  }
  return { maj, min };
}
function spikeSeg(n: number, r0: number, rMin: number, rMaj: number, majEvery: number, jitter = 0): { maj: Seg; min: Seg } {
  const maj: Seg = { pos: [], ord: [] };
  const min: Seg = { pos: [], ord: [] };
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const dx = Math.cos(th) * rad;
    const dz = Math.sin(th) * rad;
    const M = i % majEvery === 0;
    const j = jitter ? 1 + jitter * (((i * 7919) % 97) / 97 - 0.5) * 2 : 1;
    const r1 = (M ? rMaj : rMin) * j;
    (M ? maj : min).pos.push(dx * r0, y * r0, dz * r0, dx * r1, y * r1, dz * r1);
    (M ? maj : min).ord.push(0.9 * (1 - (y + 1) / 2));
  }
  return { maj, min };
}
function spiralSeg(r0: number, r1: number, arms: number, sweep: number, n = 28): Seg {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let k = 0; k < arms; k++) {
    const base = (k / arms) * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      if (i % 4 === 3) continue;
      const u0 = i / n;
      const u1 = (i + 1) / n;
      const R0 = r0 * Math.pow(r1 / r0, u0);
      const R1 = r0 * Math.pow(r1 / r0, u1);
      const a0 = base + u0 * sweep;
      const a1 = base + u1 * sweep;
      pos.push(Math.cos(a0) * R0, 0, Math.sin(a0) * R0, Math.cos(a1) * R1, 0, Math.sin(a1) * R1);
      ord.push(u1);
    }
  }
  return { pos, ord };
}
function orrerySeg(s: number): { rings: Seg; spokes: Seg; inner: Seg } {
  const rings: Seg = { pos: [], ord: [] };
  for (const r of [1.1, 1.7, 2.35, 3.05, 3.7]) {
    const c = circleSeg(r * s, 96, r > 3 ? 6 : 0);
    rings.pos.push(...c.pos);
    rings.ord.push(...c.ord.map((o) => 0.15 + 0.7 * o * (r / 3.7)));
  }
  const inner: Seg = { pos: [], ord: [] };
  for (const r of [0.7, 1.15]) {
    const c = circleSeg(r * s, 64);
    for (let i = 0; i < c.pos.length; i += 3) c.pos[i] = c.pos[i]! + 0.55 * s;
    inner.pos.push(...c.pos);
    inner.ord.push(...c.ord);
  }
  const spokes: Seg = { pos: [], ord: [] };
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    spokes.pos.push(Math.cos(a) * 0.35 * s, 0, Math.sin(a) * 0.35 * s, Math.cos(a) * 3.7 * s, 0, Math.sin(a) * 3.7 * s);
    spokes.ord.push(0.3 + i / 24);
  }
  spokes.pos.push(-3.2 * s, 0, 2.4 * s, 3.4 * s, 0, -1.8 * s);
  spokes.ord.push(0.8);
  return { rings, spokes, inner };
}

let haloTex: THREE.Texture | null = null;
function darkHalo() {
  if (haloTex) return haloTex;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.45, "rgba(255,255,255,0.55)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  haloTex = new THREE.CanvasTexture(c);
  return haloTex;
}

const FADE: [number, number] = [120, 400];

let _core: THREE.Texture | null = null;
function coreTex() {
  if (_core) return _core;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.07, "rgba(255,255,255,1)");
  gr.addColorStop(0.16, "rgba(255,255,255,0.42)");
  gr.addColorStop(0.36, "rgba(255,255,255,0.1)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  _core = new THREE.CanvasTexture(c);
  _core.colorSpace = THREE.SRGBColorSpace;
  return _core;
}

export function SphereGlyph({
  civ,
  selected,
  scale,
}: {
  civ: Civilization;
  selected: boolean;
  scale: number;
}) {
  const kind = kindFor(civ.id);
  const s = scale;
  const muted = !VOYAGE_SET.has(civ.id);
  const hi = selected ? 1 : muted ? 0.42 : 0.85;
  const gold = civ.id === "sol" || civ.id === "void-rim";
  const wire = gold ? "#f7d3a2" : selected ? "#ecf2f5" : "#9ad6e8";
  const dim = gold ? "#d8914c" : "#5fa6c0";
  const ember = "#e2a463";
  const tier = civ.type;

  const G = useMemo(() => {
    const body: { seg: Seg; c: "wire" | "dim" | "ember" | "pale"; w: number; o: number; glow?: number }[] = [];
    let dots: Float32Array | null = null;
    let dots2: Float32Array | null = null;
    let R = 2 * s; // body radius, used by the band + scan
    if (kind === "radiate") {
      R = 1.35 * s;
      const sp = spikeSeg(96, 1.38 * s, 2.15 * s, 2.75 * s, 6);
      body.push({ seg: icoSeg(R, 1), c: "wire", w: 0.8, o: 0.8 }, { seg: sp.min, c: "dim", w: 0.55, o: 0.5 }, { seg: sp.maj, c: "ember", w: 0.8, o: 0.75, glow: 0.2 });
      dots = fibonacci(160, 1.38 * s, 0.08);
    } else if (kind === "geodesic") {
      R = 2.05 * s;
      body.push({ seg: icoSeg(R, 2), c: "wire", w: 0.75, o: 0.72 }, { seg: icoSeg(1.15 * s, 0), c: "pale", w: 0.9, o: 0.7, glow: 0.15 });
      dots = fibonacci(80, R);
    } else if (kind === "soccer") {
      R = 2.1 * s;
      body.push({ seg: dodecaSeg(R), c: "wire", w: 0.8, o: 0.8 }, { seg: icoSeg(1.55 * s, 0), c: "dim", w: 0.6, o: 0.55 });
      dots = fibonacci(64, 2.15 * s);
    } else if (kind === "latlong") {
      R = 2.25 * s;
      const ll = latLongSeg(R, 18, 10, 40);
      body.push({ seg: ll.min, c: "dim", w: 0.5, o: 0.42 }, { seg: ll.maj, c: "wire", w: 0.8, o: 0.75 }, { seg: icoSeg(1.05 * s, 1), c: "pale", w: 0.7, o: 0.55 });
    } else if (kind === "cloud") {
      R = 2.05 * s;
      body.push({ seg: icoSeg(1.2 * s, 0), c: "pale", w: 0.7, o: 0.5 });
      dots = fibonacci(360, R, 0.12);
      dots2 = fibonacci(160, 2.35 * s, 0.2);
    } else if (kind === "wispy") {
      R = 1.55 * s;
      const sp = spikeSeg(64, 1.58 * s, 2.5 * s, 3.1 * s, 8, 0.35);
      body.push({ seg: icoSeg(R, 1), c: "wire", w: 0.8, o: 0.72 }, { seg: sp.min, c: "dim", w: 0.55, o: 0.42 }, { seg: sp.maj, c: "ember", w: 0.75, o: 0.6, glow: 0.2 });
      dots = fibonacci(220, 1.7 * s, 0.35);
    } else if (kind === "orrery") {
      R = 2.2 * s;
      const o = orrerySeg(s);
      body.push({ seg: o.rings, c: "wire", w: 0.8, o: 0.75 }, { seg: o.spokes, c: "dim", w: 0.55, o: 0.45 }, { seg: o.inner, c: "dim", w: 0.6, o: 0.5 });
      dots = fibonacci(48, 0.42 * s);
    } else {
      R = 0.85 * s;
      body.push({ seg: icoSeg(R, 0), c: "dim", w: 0.6, o: 0.4 });
      dots = fibonacci(36, R);
    }
    // Kardashev band (Earth keeps the orrery as its own band)
    const band: { seg: Seg; c: "wire" | "dim" | "ember"; w: number; o: number; glow?: number; tilt: [number, number, number]; spin: number }[] = [];
    if (kind !== "orrery") {
      if (tier === "I") {
        const tr = tickRing(R * 1.16, 72, 6, R * 0.035, R * 0.09);
        band.push(
          { seg: circleSeg(R * 1.16, 120, 10), c: "dim", w: 0.55, o: 0.5, tilt: [0, 0, 0], spin: 0.05 },
          { seg: tr.min, c: "dim", w: 0.5, o: 0.55, tilt: [0, 0, 0], spin: 0.05 },
          { seg: tr.maj, c: "ember", w: 0.8, o: 0.8, glow: 0.2, tilt: [0, 0, 0], spin: 0.05 },
        );
      } else if (tier === "II") {
        band.push(
          { seg: circleSeg(R * 1.42, 128, 16), c: "wire", w: 0.6, o: 0.5, tilt: [0.5, 0, 0.25], spin: 0.16 },
          { seg: circleSeg(R * 1.62, 128, 8), c: "ember", w: 0.7, o: 0.55, glow: 0.15, tilt: [-0.95, 0.3, 0], spin: -0.11 },
        );
      } else {
        band.push(
          { seg: circleSeg(R * 1.75, 144, 3), c: "dim", w: 0.55, o: 0.5, tilt: [0.12, 0, 0], spin: 0.03 },
          { seg: spiralSeg(R * 1.12, R * 1.72, 3, 2.1), c: "ember", w: 0.75, o: 0.6, glow: 0.2, tilt: [0.12, 0, 0], spin: -0.06 },
        );
      }
    }
    return { body, band, dots, dots2, R, scan: circleSeg(1, 96) };
  }, [kind, s, tier]);

  const col = (c: string) => (c === "wire" ? wire : c === "dim" ? dim : c === "ember" ? ember : gold ? "#ffe6c4" : "#d4ecf5");
  const H = useRef<{ h: HairlinesHandle | null; delay: number }[]>([]);
  const reg = (i: number, delay: number) => (h: HairlinesHandle | null) => void (H.current[i] = { h, delay });
  const bandRefs = useRef<(THREE.Group | null)[]>([]);
  const beadRefs = useRef<(THREE.Group | null)[]>([]);
  const scanRef = useRef<THREE.Group>(null);
  const scanH = useRef<HairlinesHandle>(null);
  const selRef = useRef(selected);
  selRef.current = selected;
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    const sa = sinceArrive(t, civ.id);
    const s0 = sa >= 0 && sa < 2.6 ? sa : sinceEnter(t);
    for (const e of H.current) if (e?.h) e.h.setDraw(s0 < 0 ? 0 : easeOut3((s0 - e.delay) / 1.3) * 1.15);
    G.band.forEach((b, i) => {
      const g = bandRefs.current[i];
      if (g) g.rotation.y += dt * b.spin;
    });
    beadRefs.current.forEach((g, i) => {
      if (g) g.rotation.y += dt * (i ? -0.42 : 0.55);
    });
    // latitude scan ring while selected: sweeps pole to pole every ~5 s
    const sc = scanRef.current;
    if (sc) {
      const u = (t * 0.2) % 1;
      const lat = (0.5 - u) * Math.PI * 0.94;
      const r = G.R * 1.01;
      sc.position.y = Math.sin(lat) * r;
      sc.scale.setScalar(Math.max(0.001, Math.cos(lat) * r));
      const m = scanH.current?.material;
      if (m) m.uniforms.uOpacity!.value += ((selRef.current ? 0.55 * Math.sin(u * Math.PI) : 0) - m.uniforms.uOpacity!.value) * 0.12;
    }
  });

  const spin = kind === "orrery" ? 0.12 : kind === "latlong" ? 0.09 : kind === "cloud" ? 0.11 : kind === "radiate" ? 0.2 : kind === "wispy" ? 0.18 : 0.15;
  const ro = 3;
  let n = 0;
  return (
    <group>
      {/* dark halo first: carves a soft dark well in the web so strokes and core read crisply */}
      <sprite scale={[G.R * 3.4, G.R * 3.4, 1]} renderOrder={2}>
        <spriteMaterial map={darkHalo()} color="#000000" transparent opacity={muted ? 0.22 : 0.4} depthWrite={false} toneMapped={false} />
      </sprite>
      <Spin speed={spin} axis={kind === "geodesic" ? [0.2, 1, 0.15] : kind === "soccer" ? [0.35, 1, 0.1] : [0, 1, 0]} wobble={kind === "orrery" ? 0.06 : 0.1}>
        {G.body.map((b, i) => (
          <Hairlines key={`b${i}`} ref={reg(n++, 0.25 + i * 0.25)} positions={b.seg.pos} order={b.seg.ord} color={col(b.c)} edgeColor="#f7e6c8" opacity={b.o * hi} width={b.w} glow={b.glow ?? 0} draw={0} fade={FADE} renderOrder={ro} />
        ))}
        {G.dots ? <Dots positions={G.dots} color={gold ? "#f3d9b4" : wire} size={(kind === "cloud" ? 0.085 : 0.06) * s} opacity={(kind === "cloud" ? 0.8 : 0.55) * hi} /> : null}
        {G.dots2 ? <Dots positions={G.dots2} color={dim} size={0.05 * s} opacity={0.42 * hi} /> : null}
        <group ref={scanRef}>
          <Hairlines ref={scanH} positions={G.scan.pos} order={G.scan.ord} color={wire} edgeColor="#ffffff" opacity={0} width={0.8} glow={0.4} draw={1} fade={FADE} renderOrder={ro} />
        </group>
      </Spin>
      {kind === "cloud"
        ? ([[0.4, 0, 0.2], [1.2, 0.6, 0], [-0.6, 1.1, 0.4]] as [number, number, number][]).map((tl, i) => {
            const c = circleSeg(2.35 * s, 96, 3);
            return (
              <group key={`env${i}`} rotation={tl}>
                <Hairlines ref={reg(n++, 0.7 + i * 0.15)} positions={c.pos} order={c.ord} color={dim} opacity={0.4 * hi} width={0.5} draw={0} fade={FADE} renderOrder={ro} />
              </group>
            );
          })
        : null}
      {G.band.map((b, i) => (
        <group key={`k${i}`} rotation={b.tilt}>
          <group ref={(g) => void (bandRefs.current[i] = g)}>
            <Hairlines ref={reg(n++, 0.8 + i * 0.2)} positions={b.seg.pos} order={b.seg.ord} color={col(b.c)} edgeColor="#f7e6c8" opacity={b.o * (muted ? 0.6 : 1) * hi} width={b.w} glow={b.glow ?? 0} draw={0} fade={FADE} renderOrder={ro} />
          </group>
        </group>
      ))}
      {tier === "II" && kind !== "orrery" && !muted
        ? ([[0.5, 0, 0.25, 1.42], [-0.95, 0.3, 0, 1.62]] as number[][]).map((q, i) => (
            <group key={`bead${i}`} rotation={[q[0]!, q[1]!, q[2]!]}>
              <group ref={(g) => void (beadRefs.current[i] = g)}>
                <sprite position={[G.R * q[3]!, 0, 0]} scale={[0.32 * s, 0.32 * s, 1]} renderOrder={4}>
                  <spriteMaterial map={dotSprite()} color={i ? "#ffd9a8" : "#eef6fa"} transparent opacity={0.95} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
                </sprite>
              </group>
            </group>
          ))
        : null}
      {kind === "orrery" ? (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.15 * s, 0.01, -0.2 * s]} renderOrder={2}>
            <circleGeometry args={[0.72 * s, 32]} />
            <meshBasicMaterial color="#070f18" transparent opacity={0.72} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <Spin speed={-0.22} axis={[0.4, 1, 0.2]}>
            <group rotation={[0.6, 0.2, 0.4]}>
              <group rotation={[Math.PI / 2, 0, 0]}>
                {(() => {
                  const c = circleSeg(2.9 * s, 128, 12);
                  return <Hairlines ref={reg(n++, 1.0)} positions={c.pos} order={c.ord} color={ember} edgeColor="#ffe7c2" opacity={0.7} width={0.85} glow={0.3} draw={0} fade={FADE} renderOrder={ro} />;
                })()}
              </group>
            </group>
          </Spin>
        </>
      ) : null}
      {/* crisp core (sprite, no shaded sphere): a sharp-peaked point with a short soft falloff — the old
          solid disc bloomed into a wide glare that swallowed the glyph's centre */}
      <sprite scale={[0.62 * s * (muted ? 0.8 : 1), 0.62 * s * (muted ? 0.8 : 1), 1]} renderOrder={5}>
        <spriteMaterial map={coreTex()} color={gold ? "#fff0da" : "#f4fbff"} transparent opacity={1} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

/* ---------- Claimed-civ LOD (studio claims on the map) ----------
 * Lightweight versions of the SAME glyph kinds (same helpers, fewer segments) so
 * hundreds of claimed civs batch into a few Hairlines draw calls. The 10 fixed
 * civilizations keep the full SphereGlyph above, untouched. */
export type GlyphKind = Exclude<Kind, "dim">;
export type GlyphLod = { wire: Seg; dim: Seg; ember: Seg; R: number };

function tilted(seg: Seg, rx: number, ry: number, rz: number): Seg {
  const e = new THREE.Euler(rx, ry, rz);
  const v = new THREE.Vector3();
  const pos: number[] = [];
  for (let i = 0; i < seg.pos.length; i += 3) {
    v.set(seg.pos[i]!, seg.pos[i + 1]!, seg.pos[i + 2]!).applyEuler(e);
    pos.push(v.x, v.y, v.z);
  }
  return { pos, ord: seg.ord };
}
const cat = (...l: Seg[]): Seg => ({ pos: l.flatMap((x) => x.pos), ord: l.flatMap((x) => x.ord) });
const EMPTY: Seg = { pos: [], ord: [] };
const lodCache = new Map<GlyphKind, GlyphLod>();

/** Unit-scale (s = 1) LOD glyph for a kind; callers scale + translate. */
export function glyphLod(kind: GlyphKind): GlyphLod {
  const hit = lodCache.get(kind);
  if (hit) return hit;
  let out: GlyphLod;
  if (kind === "radiate") {
    const sp = spikeSeg(28, 1.38, 2.15, 2.75, 4);
    out = { wire: icoSeg(1.35, 0), dim: sp.min, ember: sp.maj, R: 1.35 };
  } else if (kind === "geodesic") {
    out = { wire: icoSeg(2.05, 1), dim: icoSeg(1.15, 0), ember: EMPTY, R: 2.05 };
  } else if (kind === "soccer") {
    out = { wire: dodecaSeg(2.1), dim: icoSeg(1.55, 0), ember: EMPTY, R: 2.1 };
  } else if (kind === "latlong") {
    const ll = latLongSeg(2.25, 6, 4, 12);
    out = { wire: ll.maj, dim: ll.min, ember: EMPTY, R: 2.25 };
  } else if (kind === "cloud") {
    const c = circleSeg(2.35, 36, 3);
    out = { wire: icoSeg(1.2, 0), dim: cat(tilted(c, 0.4, 0, 0.2), tilted(c, 1.2, 0.6, 0), tilted(c, -0.6, 1.1, 0.4)), ember: EMPTY, R: 2.05 };
  } else if (kind === "wispy") {
    const sp = spikeSeg(22, 1.58, 2.5, 3.1, 5, 0.35);
    out = { wire: icoSeg(1.55, 0), dim: sp.min, ember: sp.maj, R: 1.55 };
  } else {
    const rings = cat(circleSeg(1.1, 40), circleSeg(2.35, 56), circleSeg(3.7, 72, 6));
    const spokes: Seg = { pos: [], ord: [] };
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      spokes.pos.push(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35, Math.cos(a) * 3.7, 0, Math.sin(a) * 3.7);
      spokes.ord.push(0.3 + i / 12);
    }
    out = { wire: rings, dim: spokes, ember: circleSeg(2.9, 48, 12), R: 2.2 };
  }
  lodCache.set(kind, out);
  return out;
}
export { circleSeg as glyphCircleSeg, coreTex as glyphCoreTex };
