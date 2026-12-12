import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Hairlines, dotSprite, type HairlinesHandle } from "./Hairlines";
import { easeOut3, sinceEnter } from "@/lib/choreo";
import { sceneFocus } from "@/lib/scene-focus";

function sph(r: number, lat: number, lon: number): [number, number, number] {
  const c = Math.cos(lat);
  return [r * c * Math.cos(lon), r * Math.sin(lat), r * c * Math.sin(lon)];
}

function edgeDots(r: number, detail: number, step: number) {
  const edges = icoEdges(r, detail);
  const src = edges.getAttribute("position").array as Float32Array;
  const pts: number[] = [];
  for (let i = 0; i < src.length; i += 6) {
    const ax = src[i]!;
    const ay = src[i + 1]!;
    const az = src[i + 2]!;
    const bx = src[i + 3]!;
    const by = src[i + 4]!;
    const bz = src[i + 5]!;
    const len = Math.hypot(bx - ax, by - ay, bz - az);
    const n = Math.max(2, Math.round(len / step));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      pts.push(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t);
    }
  }
  edges.dispose();
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  return g;
}

function icoEdges(r: number, detail: number) {
  const ico = new THREE.IcosahedronGeometry(r, detail);
  const edges = new THREE.EdgesGeometry(ico, 1);
  ico.dispose();
  return edges;
}

export function BoundaryGrid({ radius }: { radius: number }) {
  const geoRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);

  const { meridians, ticks, crown, sparks, equator, hl } = useMemo(() => {
    const mer: number[] = [];
    const tic: number[] = [];
    const crn: number[] = [];
    const eq: number[] = [];
    // draw order per segment: latitude draw-in from the equator, longitude sweep for rings/ticks
    const merO: number[] = [];
    const ticO: number[] = [];
    const crnO: number[] = [];
    const eqO: number[] = [];
    const latO = (lat: number) => (Math.abs(lat) / (Math.PI / 2)) * 0.72;
    const meridiansN = 24;
    const parallelsN = 11;
    const segs = 96;

    for (let m = 0; m < meridiansN; m++) {
      const lon = (m / meridiansN) * Math.PI * 2;
      const major = m % 4 === 0;
      const r = major ? radius : radius * 0.998;
      for (let i = 0; i < segs; i++) {
        if (!major && i % 5 >= 2) continue;
        const t0 = (i / segs) * Math.PI - Math.PI / 2;
        const t1 = ((i + 1) / segs) * Math.PI - Math.PI / 2;
        mer.push(...sph(r, t0, lon), ...sph(r, t1, lon));
        merO.push(latO((t0 + t1) / 2) + (m / meridiansN) * 0.06);
      }
    }

    for (let p = 1; p < parallelsN; p++) {
      const lat = (p / parallelsN) * Math.PI - Math.PI / 2;
      const major = p === 5;
      for (let i = 0; i < segs; i++) {
        if (!major && i % 6 >= 2) continue;
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        const r = major ? radius : radius * 0.999;
        mer.push(...sph(r, lat, a0), ...sph(r, lat, a1));
        merO.push(latO(lat) + 0.08 + (a0 / (Math.PI * 2)) * 0.18);
      }
    }

    for (let i = 0; i < segs; i++) {
      if (i % 18 === 0) continue;
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      eq.push(...sph(radius, 0, a0), ...sph(radius, 0, a1));
      eqO.push((a0 / (Math.PI * 2)) * 0.55);
    }

    for (let k = 0; k < 72; k++) {
      const lon = (k / 72) * Math.PI * 2;
      const major = k % 6 === 0;
      const inner = radius * (major ? 0.97 : 0.985);
      tic.push(...sph(inner, 0, lon), ...sph(radius * 1.012, 0, lon));
      ticO.push(0.25 + (k / 72) * 0.6);
    }

    // Crown graduations: fine hairline ticks (major every 30°) instead of long
    // ember bars that read as clutter across the overview.
    for (let k = 0; k < 72; k++) {
      const lon = (k / 72) * Math.PI * 2;
      const h = k % 6 === 0 ? 0.03 : k % 2 === 0 ? 0.014 : 0;
      if (!h) continue;
      crn.push(...sph(radius * 1.02, h, lon), ...sph(radius * 1.02, -h, lon));
      crnO.push(0.35 + (k / 72) * 0.6);
    }

    for (const pole of [1, -1]) {
      for (let k = 0; k < 3; k++) {
        const lat = pole * (Math.PI / 2 - 0.12 - k * 0.07);
        for (let i = 0; i < 48; i++) {
          if (i % 4 >= 2) continue;
          const a0 = (i / 48) * Math.PI * 2;
          const a1 = ((i + 1) / 48) * Math.PI * 2;
          mer.push(...sph(radius, lat, a0), ...sph(radius, lat, a1));
          merO.push(0.78 + k * 0.05);
        }
      }
    }

    const sparkN = 24 * 11;
    const spark = new Float32Array(sparkN * 3);
    let si = 0;
    for (let m = 0; m < 24; m++) {
      const lon = (m / 24) * Math.PI * 2;
      for (let p = 1; p < 11; p++) {
        const lat = (p / 11) * Math.PI - Math.PI / 2;
        const [x, y, z] = sph(radius, lat, lon);
        spark[si++] = x;
        spark[si++] = y;
        spark[si++] = z;
      }
    }

    const g1 = new THREE.BufferGeometry();
    g1.setAttribute("position", new THREE.Float32BufferAttribute(mer, 3));
    const g2 = new THREE.BufferGeometry();
    g2.setAttribute("position", new THREE.Float32BufferAttribute(tic, 3));
    const g3 = new THREE.BufferGeometry();
    g3.setAttribute("position", new THREE.Float32BufferAttribute(crn, 3));
    const g4 = new THREE.BufferGeometry();
    g4.setAttribute("position", new THREE.BufferAttribute(spark, 3));
    const g5 = new THREE.BufferGeometry();
    g5.setAttribute("position", new THREE.Float32BufferAttribute(eq, 3));
    const scanArc: number[] = [];
    const scanO: number[] = [];
    for (let i = 0; i < 64; i++) {
      const a0 = (i / 64) * Math.PI * 0.72;
      const a1 = ((i + 1) / 64) * Math.PI * 0.72;
      scanArc.push(Math.cos(a0) * radius, 0, Math.sin(a0) * radius, Math.cos(a1) * radius, 0, Math.sin(a1) * radius);
      scanO.push(0.5 + (i / 64) * 0.4);
    }
    const hl = { mer, merO, tic, ticO, crn, crnO, eq, eqO, scanArc, scanO };
    return { meridians: g1, ticks: g2, crown: g3, sparks: g4, equator: g5, hl };
  }, [radius]);

  const geodesic = useMemo(() => icoEdges(radius * 0.992, 1), [radius]);
  const geoPos = useMemo(() => Array.from(geodesic.getAttribute("position").array as Float32Array), [geodesic]);
  const geodesicDots = useMemo(() => edgeDots(radius * 0.992, 1, radius * 0.045), [radius]);

  useEffect(
    () => () => {
      meridians.dispose();
      ticks.dispose();
      crown.dispose();
      sparks.dispose();
      equator.dispose();
      geodesic.dispose();
      geodesicDots.dispose();
    },
    [meridians, ticks, crown, sparks, equator, geodesic, geodesicDots],
  );

  const lines = useRef<(HairlinesHandle | null)[]>([]);
  useFrame((st, dt) => {
    const se = sinceEnter(st.clock.elapsedTime);
    const d = se < 0 ? 0 : easeOut3((se - 0.2) / 3.4) * 1.15;
    for (const h of lines.current) h?.setDraw(d);
    if (geoRef.current) geoRef.current.rotation.y += dt * 0.014;
    if (scanRef.current) scanRef.current.rotation.y -= dt * 0.07;
    if (crownRef.current) crownRef.current.rotation.y += dt * 0.008;
    const k = sceneFocus.dim;
    root.current?.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      const mat = mesh.material as THREE.Material & { opacity?: number };
      if (!mat || mat.opacity == null) return;
      if (mesh.userData.baseOp == null) mesh.userData.baseOp = mat.opacity;
      mat.opacity = mesh.userData.baseOp * k;
    });
  });

  return (
    <group ref={root}>
      {/* round 2: AA hairlines with depth falloff; meridians draw in from the equator on entering */}
      <Hairlines ref={(h) => void (lines.current[0] = h)} positions={hl.mer} order={hl.merO} color="#62b4cd" opacity={0.3} width={0.7} fade={[120, 300]} draw={0} soft={0.1} />
      <Hairlines ref={(h) => void (lines.current[1] = h)} positions={hl.eq} order={hl.eqO} color="#d0dee6" opacity={0.6} width={0.9} glow={0.35} fade={[140, 340]} draw={0} />
      <group ref={crownRef}>
        <Hairlines ref={(h) => void (lines.current[2] = h)} positions={hl.tic} order={hl.ticO} color="#d0dee6" opacity={0.42} width={0.8} fade={[140, 340]} draw={0} />
        <Hairlines ref={(h) => void (lines.current[3] = h)} positions={hl.crn} order={hl.crnO} color="#e2a463" opacity={0.5} width={0.9} fade={[140, 340]} draw={0} />
      </group>
      <points geometry={sparks} frustumCulled={false}>
        <pointsMaterial map={dotSprite()} alphaTest={0.01}
          color="#c6e5f0"
          size={0.28}
          sizeAttenuation
          transparent
          opacity={0.45}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
      <group ref={geoRef}>
        {/* geodesic shell as faint AA hairlines (aliased GL lines read as fake web strands) */}
        <Hairlines ref={(h) => void (lines.current[5] = h)} positions={geoPos} color="#79c6dc" opacity={0.07} width={0.6} fade={[90, 260]} draw={0} soft={0.12} />
        <points geometry={geodesicDots} frustumCulled={false}>
          <pointsMaterial map={dotSprite()} alphaTest={0.01}
            color="#ddf0f7"
            size={0.16}
            sizeAttenuation
            transparent
            opacity={0.55}
            depthWrite={false}
            toneMapped={false}
          />
        </points>
      </group>
      <group ref={scanRef}>
        <Hairlines ref={(h) => void (lines.current[4] = h)} positions={hl.scanArc} order={hl.scanO} color="#7fc0d4" opacity={0.4} width={1} glow={0.6} fade={[140, 340]} draw={0} additive />
        <mesh rotation={[0.35, 0.4, 0.6]}>
          <torusGeometry args={[radius * 1.004, 0.012, 4, 36, Math.PI * 0.48]} />
          <meshBasicMaterial
            color="#e2a463"
            transparent
            opacity={0.2}
            depthWrite={false}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  );
}
