import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Billboard } from "@react-three/drei";
import * as THREE from "three";
import { BY_ID, VOYAGE_PATH, voyageIndex } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { beatAt, sampleShow, SHOW_ENTER_AT } from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { RouteRibbon } from "./RouteRibbon";
import { Hairlines } from "./Hairlines";
import { routeFocus, updateRouteFocus } from "@/lib/route-focus";
import { sceneFocus } from "@/lib/scene-focus";

const CURSOR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CURSOR_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float d2 = dot(p, p);
    if (d2 > 1.0) discard;
    // R3b: tighter, calmer glint — the old 1.35x core bloomed into a disc that swallowed the civ glyph it sits on
    float core = exp(-d2 * 70.0);
    float body = exp(-d2 * 16.0) * 0.6;
    float haze = exp(-d2 * 3.2) * 0.55;
    float breathe = 0.86 + 0.14 * sin(uTime * 1.7);
    float ang = atan(p.y, p.x);
    float sweep = smoothstep(0.18, 0.0, abs(fract(ang / 6.28318 + uTime * 0.07) - 0.08));
    vec3 col = vec3(0.62, 0.5, 0.32) * haze * 0.8
      + vec3(0.95, 0.8, 0.6) * body * 0.85
      + vec3(1.05, 1.0, 0.94) * core * breathe;
    col += vec3(0.5, 0.8, 0.95) * sweep * haze * 0.25;
    float alpha = haze * 0.35 + body * 0.55 + core;
    gl_FragColor = vec4(col, alpha);
  }
`;

const arcXY = (r: number, a0: number, a1: number, n: number) => {
  const pos: number[] = [];
  for (let i = 0; i < n; i++) {
    const t0 = a0 + ((a1 - a0) * i) / n;
    const t1 = a0 + ((a1 - a0) * (i + 1)) / n;
    pos.push(Math.cos(t0) * r, Math.sin(t0) * r, 0.01, Math.cos(t1) * r, Math.sin(t1) * r, 0.01);
  }
  return { pos };
};
const CUR = (() => {
  const min: number[] = [];
  const maj: number[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const long = i % 2 === 0;
    const r0 = long ? 0.41 : 0.435;
    const r1 = long ? 0.51 : 0.485;
    (long ? maj : min).push(Math.cos(a) * r0, Math.sin(a) * r0, 0.01, Math.cos(a) * r1, Math.sin(a) * r1, 0.01);
  }
  return { ring: arcXY(0.386, 0, Math.PI * 2, 64), ticksMin: { pos: min }, ticksMaj: { pos: maj }, echo: arcXY(0.584, 0.2, 0.2 + Math.PI * 1.15, 40), inner: arcXY(0.224, 0, Math.PI * 2, 40) };
})();

function PathCursor() {
  const bloom = useRef<THREE.ShaderMaterial>(null);
  const ring = useRef<THREE.Group>(null);
  const echo = useRef<THREE.Group>(null);
  const tick = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (bloom.current) bloom.current.uniforms.uTime.value = t;
    if (ring.current) ring.current.rotation.z = t * 0.45;
    if (echo.current) echo.current.rotation.z = -t * 0.22;
    if (tick.current) {
      const a = t * 0.9;
      tick.current.position.set(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.02);
    }
  });
  return (
    <Billboard>
      <mesh>
        <planeGeometry args={[2.1, 2.1]} />
        <shaderMaterial
          ref={bloom}
          uniforms={uniforms}
          vertexShader={CURSOR_VERT}
          fragmentShader={CURSOR_FRAG}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      {/* R3b: reticle strokes as AA hairlines (were ring/box meshes with world-space widths) */}
      <group ref={ring}>
        <Hairlines positions={CUR.ring.pos} color="#d3e0e7" opacity={0.8} width={0.8} fade={[60, 320]} renderOrder={6} />
        <Hairlines positions={CUR.ticksMin.pos} color="#d0dee6" opacity={0.85} width={0.7} fade={[60, 320]} renderOrder={6} />
        <Hairlines positions={CUR.ticksMaj.pos} color="#e2a463" opacity={1} width={0.9} glow={0.2} fade={[60, 320]} renderOrder={6} />
      </group>
      <group ref={echo}>
        <Hairlines positions={CUR.echo.pos} color="#e2a463" opacity={0.7} width={0.75} fade={[60, 320]} renderOrder={6} />
      </group>
      <Hairlines positions={CUR.inner.pos} color="#eef4f7" opacity={0.55} width={0.6} fade={[60, 320]} renderOrder={6} />
      <mesh ref={tick}>
        <circleGeometry args={[0.035, 12]} />
        <meshBasicMaterial color="#f2ece6" toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </Billboard>
  );
}

const _p = new THREE.Vector3();
const _ship = new THREE.Vector3();

type Seg = { a: THREE.Vector3; b: THREE.Vector3; len: number; acc: number };

function buildPolyline() {
  const pts = VOYAGE_PATH.map((id) => {
    const c = BY_ID[id];
    return new THREE.Vector3(...(c?.position ?? [0, 0, 0]));
  });
  const segs: Seg[] = [];
  let acc = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    const len = a.distanceTo(b);
    segs.push({ a, b, len, acc });
    acc += len;
  }
  return { pts, segs, total: acc };
}

function atPolyline(segs: Seg[], total: number, u: number, out: THREE.Vector3) {
  const d = (((u % 1) + 1) % 1) * total;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i]!;
    if (d <= s.acc + s.len || i === segs.length - 1) {
      const t = s.len < 1e-6 ? 0 : Math.min(1, Math.max(0, (d - s.acc) / s.len));
      out.lerpVectors(s.a, s.b, t);
      return out;
    }
  }
  return out.copy(segs[segs.length - 1]!.b);
}

function ShipKarl() {
  const ref = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const echo = useRef<THREE.Group>(null);
  const { segs } = useMemo(() => buildPolyline(), []);

  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.y += dt * 0.45;
    if (echo.current) echo.current.rotation.z -= dt * 0.22;
    const g = ref.current;
    if (!g) return;
    if (useShow.getState().mode === "cinema") {
      const t = useShow.getState().t;
      g.visible = t >= SHOW_ENTER_AT;
      const beat = beatAt(t);
      const pose = sampleShow(t);
      if (beat.kind === "fly") {
        const hop = voyageIndex(beat.to);
        const s = hop > 0 ? segs[hop - 1] : null;
        if (s) g.position.lerpVectors(s.a, s.b, pose.progress);
      } else {
        const civ = BY_ID[beat.to];
        if (civ) {
          g.position.set(...civ.position);
          if (beat.to === "sol") g.position.x += 2.1;
        }
      }
      _ship.copy(g.position);
      return;
    }
    const { phase, selectedId, telemetry, voyageMark } = useNav.getState();
    const dest = telemetry?.destId;
    const destHop = dest && dest !== "overview" ? voyageIndex(dest) : -1;
    if (phase === "transit" && destHop > 0 && telemetry) {
      const s = segs[destHop - 1]!;
      g.position.lerpVectors(s.a, s.b, telemetry.progress);
    } else {
      const here = selectedId ? voyageIndex(selectedId) : -1;
      const mark = Math.max(0, voyageMark, here);
      const id = VOYAGE_PATH[Math.min(mark, VOYAGE_PATH.length - 1)]!;
      const civ = BY_ID[id];
      if (civ) {
        g.position.set(...civ.position);
        if (mark <= 0) g.position.x += 2.1;
      }
    }
    g.visible = phase !== "boot";
    _ship.copy(g.position);
  });

  return (
    <group ref={ref}>
      <group ref={ring} position={[0, 0.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.005, 4, 64]} />
          <meshBasicMaterial color="#d3e0e7" transparent opacity={0.85} toneMapped={false} />
        </mesh>
        <mesh position={[0.38, 0, 0]}>
          <boxGeometry args={[0.045, 0.01, 0.01]} />
          <meshBasicMaterial color="#e2a463" toneMapped={false} />
        </mesh>
      </group>
      <group ref={echo} position={[0, 0.2, 0]} rotation={[1.05, 0.15, 0]}>
        <mesh>
          <torusGeometry args={[0.56, 0.004, 4, 48, Math.PI * 0.85]} />
          <meshBasicMaterial color="#d0dee6" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.012, 0.7, 0.012]} />
        <meshBasicMaterial color="#e2ecf1" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[0.18, 0.008, 0.008]} />
        <meshBasicMaterial color="#e2a463" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshBasicMaterial color="#d4ecf5" wireframe toneMapped={false} />
      </mesh>
      <Html position={[0, 0.95, 0]} center distanceFactor={22} zIndexRange={[4, 8]} style={{ pointerEvents: "none" }}>
        <div
          className="whitespace-nowrap border border-[#d0dee6]/35 bg-[#060a10]/72 px-1.5 py-px font-mono text-[10px] tracking-[0.28em] text-[#d3e0e7]"
          style={{ textShadow: "0 0 8px #060a10" }}
        >
          卡尔号
        </div>
      </Html>
    </group>
  );
}

function RouteRuler({ segs }: { segs: Seg[] }) {
  const geom = useMemo(() => {
    const pos: number[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const p = new THREE.Vector3();
    for (const s of segs) {
      dir.subVectors(s.b, s.a);
      const len = dir.length();
      if (len < 1e-4) continue;
      dir.multiplyScalar(1 / len);
      side.crossVectors(dir, up);
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
      side.normalize();
      const n = Math.max(5, Math.floor(len / 1.8));
      for (let i = 1; i < n; i++) {
        p.lerpVectors(s.a, s.b, i / n);
        const h = i % 4 === 0 ? 0.22 : 0.08;
        pos.push(p.x - side.x * h, p.y - side.y * h + (i % 4 === 0 ? 0.08 : 0), p.z - side.z * h);
        pos.push(p.x + side.x * h, p.y + side.y * h + (i % 4 === 0 ? 0.08 : 0), p.z + side.z * h);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [segs]);
  useEffect(() => () => geom.dispose(), [geom]);
  const mat = useRef<THREE.LineBasicMaterial>(null);
  // the ruler ticks recede with the other route lines while a jump is in focus
  useFrame((state, dt) => {
    updateRouteFocus(state.clock.elapsedTime, Math.min(0.1, dt));
    if (mat.current) mat.current.opacity = 0.22 * (1 - 0.82 * routeFocus.amt);
  });
  return (
    <lineSegments geometry={geom} frustumCulled={false}>
      <lineBasicMaterial ref={mat} color="#d0dee6" transparent opacity={0.22} depthWrite={false} toneMapped={false} />
    </lineSegments>
  );
}

/** Travelled arc length along the whole route + whether the ship is mid-leg (head glint). */
function routeState(segs: Seg[]) {
  const show = useShow.getState();
  const legEnd = (i: number) => (i >= 0 && segs[i] ? segs[i]!.acc + segs[i]!.len : 0);
  if (show.mode === "cinema") {
    const beat = beatAt(show.t);
    const hop = voyageIndex(beat.to);
    if (beat.kind === "fly" && hop > 0 && segs[hop - 1]) {
      const p = sampleShow(show.t).progress;
      const s = segs[hop - 1]!;
      return { travel: s.acc + s.len * p, head: p > 0.01 && p < 0.99 ? 1 : 0, mid: true, seg: hop - 1, p };
    }
    return { travel: legEnd(hop - 1), head: 0, mid: false, seg: -1, p: 0 };
  }
  const { phase, selectedId, telemetry, voyageMark } = useNav.getState();
  const dest = telemetry?.destId;
  const destHop = dest && dest !== "overview" ? voyageIndex(dest) : -1;
  if (phase === "transit" && destHop > 0 && telemetry && segs[destHop - 1]) {
    const s = segs[destHop - 1]!;
    const p = telemetry.progress;
    return { travel: s.acc + s.len * p, head: p > 0.01 && p < 0.99 ? 1 : 0, mid: true, seg: destHop - 1, p };
  }
  const here = selectedId ? voyageIndex(selectedId) : -1;
  const mark = Math.max(voyageMark, here);
  return { travel: legEnd(mark - 1), head: 0, mid: false, seg: -1, p: 0 };
}

export function VoyagePath() {
  const spark = useRef<THREE.Group>(null);
  const { segs, total } = useMemo(() => buildPolyline(), []);
  const last = useRef({ travel: 0, head: 0 });

  useFrame(({ clock }) => {
    const r = routeState(segs);
    last.current.travel = r.travel;
    last.current.head = r.head;
    const g = spark.current;
    if (!g) return;
    if (r.mid && segs[r.seg]) {
      const s = segs[r.seg]!;
      g.position.lerpVectors(s.a, s.b, r.p);
    } else if (useShow.getState().mode === "cinema") {
      const beat = beatAt(useShow.getState().t);
      const civ = BY_ID[beat.to];
      if (civ) g.position.set(civ.position[0], civ.position[1], civ.position[2]);
    } else if (r.travel > 0.5) {
      atPolyline(segs, total, Math.min(0.999, r.travel / total), _p);
      g.position.copy(_p);
    } else {
      atPolyline(segs, total, (clock.elapsedTime * 0.04) % 1, _p);
      g.position.copy(_p);
    }
    g.visible = true;
  });

  return (
    <group>
      <RouteRuler segs={segs} />
      <RouteRibbon legs={segs} read={() => last.current} dim={() => sceneFocus.dim} />
      <group ref={spark}>
        <PathCursor />
      </group>
      <ShipKarl />
    </group>
  );
}
