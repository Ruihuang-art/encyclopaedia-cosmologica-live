import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Billboard, Html, Line } from "@react-three/drei";
import * as THREE from "three";
import {
  CIVILIZATIONS,
  BY_ID,
  VOYAGE_SET,
  isVoyageHop,
  typeScale,
  CELESTIAL_RADIUS,
  type Civilization,
  OVERVIEW,
} from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { solo, soloShows } from "@/lib/solo";
import { sceneFocus, smoothstep } from "@/lib/scene-focus";
import { useShow } from "@/lib/show-store";
import {
  buildSphereStars,
  greatCircle,
  pointsGeometry,
  sparkMaterial,
  qualityTier,
} from "./geometry";
import { GaussianNebula } from "./GaussianNebula";
import { VoyagePath } from "./VoyagePath";
import { BoundaryGrid } from "./BoundaryGrid";
import { SphereGlyph, ShipAxis, DimGroup } from "./SphereGlyphs";
import { CatalogSeeds } from "./CatalogSeeds";
import { ClaimedCivs } from "./ClaimedCivs";
import { HoloDeck } from "./HoloDeck";
import { Hairlines, lineSegs, type HairlinesHandle } from "./Hairlines";
import { clamp01, easeOut3, sinceArrive, sinceEnter } from "@/lib/choreo";
import { mapLite } from "@/lib/map-lite";

function FocusMeter() {
  const { camera } = useThree();
  useFrame(() => {
    const phase = useNav.getState().phase;
    const r = camera.position.length();
    sceneFocus.radius = r;
    let target = 1;
    if (sceneFocus.lock != null) {
      target = sceneFocus.lock;
    } else if (useShow.getState().mode === "cinema") {
      target = 1;
    } else if (phase === "arrived") {
      const pulled = smoothstep(54, 108, r);
      target = 0.12 + pulled * 0.88;
    }
    sceneFocus.dim += (target - sceneFocus.dim) * 0.1;
  });
  return null;
}

function StarField() {
  const group = useRef<THREE.Group>(null);
  const q = qualityTier();
  const count = q === "low" ? 6000 : 16000;
  const { geom, mat } = useMemo(() => {
    const cloud = buildSphereStars(count, 3);
    return {
      geom: pointsGeometry(cloud.positions, cloud.colors, cloud.sizes),
      mat: sparkMaterial(q === "low" ? 1.1 : 1.35),
    };
  }, [count, q]);

  useEffect(
    () => () => {
      geom.dispose();
      mat.dispose();
    },
    [geom, mat],
  );

  useFrame(({ clock }, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.003;
    const tu = mat.uniforms.uTime;
    if (tu) tu.value = clock.elapsedTime;
    const veil = useShow.getState().mode === "cinema" ? 0.2 : 1;
    const u = mat.uniforms.uDim;
    if (u) u.value += (sceneFocus.dim * veil - u.value) * 0.08;
  });

  return (
    <group ref={group}>
      <points geometry={geom} material={mat} frustumCulled={false} />
    </group>
  );
}

/**
 * Scale ring (R3b): replaces the point-sprite dotted rings. An AA hairline great circle in its own
 * tilted plane — dashed, with a 36/12 minor/major graduation hierarchy facing outward, a short
 * emissive scan arc that laps the ring slowly, depth fade, and a staggered draw-in on entering
 * (inner rings first). Fully dimmed by scene focus and the cinema veil like the old dots.
 */
function DottedRing({
  radius,
  count,
  color,
  size,
  opacity = 0.55,
  tilt = [0, 0, 0] as [number, number, number],
  spin = 0,
}: {
  radius: number;
  count: number;
  color: string;
  size: number;
  opacity?: number;
  tilt?: [number, number, number];
  spin?: number;
}) {
  void size;
  const geo = useMemo(() => {
    const n = Math.max(96, count * 2);
    const ring: number[] = [];
    const rord: number[] = [];
    for (let i = 0; i < n; i++) {
      if (i % 8 === 7) continue; // long dashes: reads as a measuring ring, not a wire
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      ring.push(
        Math.cos(a0) * radius,
        0,
        Math.sin(a0) * radius,
        Math.cos(a1) * radius,
        0,
        Math.sin(a1) * radius,
      );
      rord.push(i / n);
    }
    const tick: number[] = [];
    const tord: number[] = [];
    const maj: number[] = [];
    const mord: number[] = [];
    for (let k = 0; k < 72; k++) {
      const a = (k / 72) * Math.PI * 2;
      const major = k % 6 === 0;
      if (!major && k % 2) continue;
      const h = radius * (major ? 0.03 : 0.012);
      const c = Math.cos(a);
      const d = Math.sin(a);
      (major ? maj : tick).push(c * radius, 0, d * radius, c * (radius + h), 0, d * (radius + h));
      (major ? mord : tord).push(k / 72);
    }
    const scan: number[] = [];
    const sord: number[] = [];
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * 0.32;
      const a1 = ((i + 1) / 16) * 0.32;
      scan.push(
        Math.cos(a0) * radius,
        0,
        Math.sin(a0) * radius,
        Math.cos(a1) * radius,
        0,
        Math.sin(a1) * radius,
      );
      sord.push(1 - i / 16);
    }
    return {
      ring: { pos: ring, ord: rord },
      tick: { pos: tick, ord: tord },
      maj: { pos: maj, ord: mord },
      scan: { pos: scan, ord: sord },
    };
  }, [radius, count]);
  const spinRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Group>(null);
  const H = useRef<(HairlinesHandle | null)[]>([]);
  const delay = 0.5 + Math.min(1.4, radius / 90);
  useFrame((st, dt) => {
    if (spinRef.current && spin) spinRef.current.rotation.y += dt * spin;
    if (scanRef.current)
      scanRef.current.rotation.y -= dt * (0.05 + Math.abs(spin) * 2.2) * Math.sign(spin || 1);
    const se = sinceEnter(st.clock.elapsedTime);
    const d = se < 0 ? 0 : easeOut3((se - delay) / 1.8) * 1.15;
    const veil = (useShow.getState().mode === "cinema" ? 0.16 : 1) * sceneFocus.dim;
    for (const h of H.current) {
      if (!h) continue;
      h.setDraw(d);
      h.material.opacity = veil;
    }
  });
  const reg = (i: number) => (h: HairlinesHandle | null) => void (H.current[i] = h);
  return (
    <group rotation={tilt}>
      <group ref={spinRef}>
        <Hairlines
          ref={reg(0)}
          positions={geo.ring.pos}
          order={geo.ring.ord}
          color={color}
          opacity={opacity * 0.5}
          width={0.6}
          draw={0}
          fade={[90, 360]}
        />
        <Hairlines
          ref={reg(1)}
          positions={geo.tick.pos}
          order={geo.tick.ord}
          color={color}
          opacity={opacity * 0.55}
          width={0.55}
          draw={0}
          fade={[70, 260]}
        />
        <Hairlines
          ref={reg(2)}
          positions={geo.maj.pos}
          order={geo.maj.ord}
          color={color}
          opacity={opacity * 0.95}
          width={0.75}
          draw={0}
          fade={[90, 360]}
        />
      </group>
      <group ref={scanRef}>
        <Hairlines
          ref={reg(3)}
          positions={geo.scan.pos}
          order={geo.scan.ord}
          color={color}
          edgeColor="#f7e6c8"
          opacity={opacity * 0.9}
          width={0.9}
          glow={0.35}
          draw={0}
          fade={[90, 360]}
        />
      </group>
    </group>
  );
}

function Links() {
  const selectedId = useNav((s) => s.selectedId);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);
  const extraMat = useRef<THREE.LineBasicMaterial>(null);
  const hiMat = useRef<THREE.LineBasicMaterial>(null);
  const { lineGeom, extraGeom, hiGeom } = useMemo(() => {
    const seen = new Set<string>();
    const catalog: [Civilization, Civilization][] = [];
    for (const c of CIVILIZATIONS) {
      for (const lid of c.links) {
        const key = c.id < lid ? `${c.id}|${lid}` : `${lid}|${c.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (isVoyageHop(c.id, lid)) continue;
        const o = BY_ID[lid];
        if (o) catalog.push([c, o]);
      }
    }

    const extra: [Civilization, Civilization][] = [];
    const hi: [Civilization, Civilization][] = [];
    const lineGeom = new THREE.BufferGeometry();
    const extraGeom = new THREE.BufferGeometry();
    const hiGeom = new THREE.BufferGeometry();

    const pack = (pairs: [Civilization, Civilization][]) => {
      const arr = new Float32Array(pairs.length * 6);
      let i = 0;
      for (const [a, b] of pairs) {
        arr[i++] = a.position[0];
        arr[i++] = a.position[1];
        arr[i++] = a.position[2];
        arr[i++] = b.position[0];
        arr[i++] = b.position[1];
        arr[i++] = b.position[2];
      }
      return arr;
    };

    const extras: [Civilization, Civilization][] = extra;
    for (const [a, b] of catalog) {
      extras.push([a, b]);
    }
    lineGeom.setAttribute("position", new THREE.BufferAttribute(pack(catalog), 3));
    extraGeom.setAttribute("position", new THREE.BufferAttribute(pack(extras), 3));
    hiGeom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(12), 3));

    return { lineGeom, extraGeom, hiGeom };
  }, []);

  const hiRef = useRef<THREE.LineSegments>(null);

  useEffect(
    () => () => {
      lineGeom.dispose();
      extraGeom.dispose();
      hiGeom.dispose();
    },
    [lineGeom, extraGeom, hiGeom],
  );

  useFrame(() => {
    const line = hiRef.current;
    if (!line) return;
    const civ = selectedId ? BY_ID[selectedId] : null;
    if (!civ) {
      line.geometry.setDrawRange(0, 0);
      return;
    }
    const pos = line.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    let n = 0;
    for (const lid of civ.links) {
      const o = BY_ID[lid];
      if (!o) continue;
      const i = n * 6;
      arr[i] = civ.position[0];
      arr[i + 1] = civ.position[1];
      arr[i + 2] = civ.position[2];
      arr[i + 3] = o.position[0];
      arr[i + 4] = o.position[1];
      arr[i + 5] = o.position[2];
      n++;
    }
    pos.needsUpdate = true;
    line.geometry.setDrawRange(0, n * 2);
    const d = sceneFocus.dim;
    if (lineMat.current) lineMat.current.opacity = 0.19 * d;
    if (extraMat.current) extraMat.current.opacity = 0.1 * d;
    if (hiMat.current) hiMat.current.opacity = 0.4 * d;
  });

  return (
    <>
      <lineSegments geometry={lineGeom} frustumCulled={false}>
        <lineBasicMaterial
          ref={lineMat}
          color="#3a6d88"
          transparent
          opacity={0.28}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
      <lineSegments geometry={extraGeom} frustumCulled={false}>
        <lineBasicMaterial
          ref={extraMat}
          color="#2d5670"
          transparent
          opacity={0.16}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
      <lineSegments ref={hiRef} geometry={hiGeom} frustumCulled={false}>
        <lineBasicMaterial
          ref={hiMat}
          color="#d0dee6"
          transparent
          opacity={0.4}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
    </>
  );
}

function OriginPin({ scale }: { scale: number }) {
  const guide = useNav((s) => s.guide);
  const h = 4.6 * scale;
  const geo = useMemo(() => {
    const circ = (r: number, n: number, y = 0.02, gap = 0) => {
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
    };
    // stem from the ground lock up to the beacon; ember tip; leader rising to the label
    const stem = lineSegs([0, 0.05 * scale, 0], [0, h * 0.86, 0], 28);
    const tip = lineSegs([0, h * 0.86, 0], [0, h * 0.98, 0], 6);
    const leader = lineSegs([0, h * 0.98, 0], [0, h * 1.04, 0], 6);
    const lock: number[] = [];
    const r = 0.32 * scale;
    for (let i = 0; i < 4; i++) {
      const a0 = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const a1 = ((i + 1) / 4) * Math.PI * 2 + Math.PI / 4;
      lock.push(Math.cos(a0) * r, 0.02, Math.sin(a0) * r, Math.cos(a1) * r, 0.02, Math.sin(a1) * r);
    }
    return {
      stem,
      tip,
      leader,
      // stable point arrays: drei <Line> disposes its LineMaterial whenever its geometry is rebuilt
      // (new points array) → the line shader was recompiled on every parent re-render (each map
      // selection change = a long main-thread stall on every studio carousel hop)
      tickL: [
        [-0.3 * scale, 0, 0],
        [-0.2 * scale, 0, 0],
      ] as [number, number, number][],
      tickR: [
        [0.2 * scale, 0, 0],
        [0.3 * scale, 0, 0],
      ] as [number, number, number][],
      lock: { pos: lock, ord: [0, 0.25, 0.5, 0.75] },
      pulse: circ(0.8 * scale, 64, 0.04, 8),
      beacon: circ(0.15 * scale, 48, 0),
    };
  }, [scale, h]);
  const H = useRef<Record<string, HairlinesHandle | null>>({});
  const reg = (k: string) => (x: HairlinesHandle | null) => void (H.current[k] = x);
  const pulse = useRef<THREE.Group>(null);
  const label = useRef<HTMLDivElement>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const se = sinceEnter(t);
    const sa = sinceArrive(t, "sol");
    const s0 = sa >= 0 && sa < 2.6 ? sa : se;
    const d = s0 < 0 ? 0 : easeOut3((s0 - 0.5) / 1.1) * 1.15;
    for (const k of ["stem", "lock", "beacon"]) H.current[k]?.setDraw(d);
    H.current.tip?.setDraw(s0 < 0 ? 0 : easeOut3((s0 - 1.2) / 0.5) * 1.15);
    H.current.leader?.setDraw(s0 < 0 ? 0 : easeOut3((s0 - 1.4) / 0.5) * 1.15);
    // gentle lock breathing (faster, brighter only while the guide asks for attention)
    const live = guide ? 0.55 + Math.sin(t * 7.2) * 0.45 : 0.5 + Math.sin(t * 1.4) * 0.5;
    if (pulse.current) pulse.current.scale.setScalar(1 + live * (guide ? 0.5 : 0.12));
    const pm = H.current.pulse?.material;
    if (pm) pm.uniforms.uOpacity!.value = guide ? 0.35 + live * 0.4 : 0.22 + live * 0.12;
    H.current.pulse?.setDraw(d);
    if (label.current) {
      const o = String(Math.round(clamp01((s0 - 1.6) / 0.5) * 100) / 100);
      if (label.current.style.opacity !== o) label.current.style.opacity = o;
    }
  });

  return (
    <group>
      {/* round 2: AA hairline pin that draws up from its ground lock, leader line to the label, breathing lock ring */}
      <Hairlines
        ref={reg("stem")}
        positions={geo.stem.pos}
        order={geo.stem.ord}
        color="#d0dee6"
        opacity={0.85}
        width={1.05}
        draw={0}
        fade={[60, 220]}
      />
      <Hairlines
        ref={reg("tip")}
        positions={geo.tip.pos}
        order={geo.tip.ord}
        color="#f7d3a2"
        opacity={1}
        width={1.5}
        glow={0.6}
        draw={0}
        fade={[60, 220]}
      />
      <Hairlines
        ref={reg("leader")}
        positions={geo.leader.pos}
        order={geo.leader.ord}
        color="#d0dee6"
        opacity={0.7}
        width={0.8}
        draw={0}
        fade={[60, 220]}
      />
      <Billboard position={[0, h * 0.92, 0]}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <Hairlines
            ref={reg("beacon")}
            positions={geo.beacon.pos}
            order={geo.beacon.ord}
            color="#eef4f7"
            opacity={0.9}
            width={1}
            draw={0}
            fade={[60, 220]}
          />
        </group>
        <Line
          points={geo.tickL}
          color="#e2a463"
          lineWidth={1.2}
          toneMapped={false}
          depthWrite={false}
        />
        <Line
          points={geo.tickR}
          color="#e2a463"
          lineWidth={1.2}
          toneMapped={false}
          depthWrite={false}
        />
      </Billboard>
      <Hairlines
        ref={reg("lock")}
        positions={geo.lock.pos}
        order={geo.lock.ord}
        color="#d0dee6"
        opacity={0.6}
        width={0.9}
        draw={0}
        fade={[60, 220]}
      />
      <group ref={pulse}>
        <Hairlines
          ref={reg("pulse")}
          positions={geo.pulse.pos}
          order={geo.pulse.ord}
          color="#d0dee6"
          opacity={0.3}
          width={0.9}
          draw={0}
          fade={[60, 220]}
        />
      </group>
      <Html
        position={[0, h * 1.08, 0]}
        center
        distanceFactor={18}
        zIndexRange={[2, 6]}
        style={{ pointerEvents: "none" }}
      >
        <div
          ref={label}
          className={`whitespace-nowrap border border-cyan/60 bg-[#060a10]/85 px-2 py-0.5 font-sans text-[12px] tracking-[0.32em] text-[#d0dee6] ${
            guide ? "guide-pulse" : ""
          }`}
          style={{ textShadow: "0 0 12px #7fc0d4", opacity: 0, transition: "opacity .3s ease" }}
        >
          起航地点
        </div>
      </Html>
    </group>
  );
}

function arcSegs(r: number, a0: number, a1: number, n: number, gap = 0) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i < n; i++) {
    if (gap && i % gap === gap - 1) continue;
    const t0 = a0 + ((a1 - a0) * i) / n;
    const t1 = a0 + ((a1 - a0) * (i + 1)) / n;
    pos.push(Math.cos(t0) * r, 0, Math.sin(t0) * r, Math.cos(t1) * r, 0, Math.sin(t1) * r);
    ord.push((i + 1) / n);
  }
  return { pos, ord };
}

/** Shared draw-in for per-civilization dress: enters with the map, replays when this civ is reached. */
function useDressDraw(id: string, delay: number) {
  return (t: number) => {
    const sa = sinceArrive(t, id);
    const s0 = sa >= 0 && sa < 2.4 ? sa : sinceEnter(t);
    return s0 < 0 ? 0 : easeOut3((s0 - delay) / 1.2) * 1.15;
  };
}

function GlyphDress({ scale, id }: { scale: number; id: string }) {
  const ref = useRef<THREE.Group>(null);
  const r = 2.65 * scale;
  const geo = useMemo(
    () => ({
      ring: arcSegs(r, 0, Math.PI * 2, 96),
      arc: arcSegs(r, 0.6, 0.6 + Math.PI * 0.22, 18),
    }),
    [r],
  );
  const H = useRef<(HairlinesHandle | null)[]>([]);
  const drawAt = useDressDraw(id, 1.0);
  useFrame(({ clock }, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.08;
    const d = drawAt(clock.elapsedTime);
    for (const h of H.current) h?.setDraw(d);
  });
  return (
    <group ref={ref}>
      <Hairlines
        ref={(h) => void (H.current[0] = h)}
        positions={geo.ring.pos}
        order={geo.ring.ord}
        color="#d0dee6"
        opacity={0.2}
        width={0.7}
        draw={0}
        fade={[60, 220]}
      />
      <Hairlines
        ref={(h) => void (H.current[1] = h)}
        positions={geo.arc.pos}
        order={geo.arc.ord}
        color="#e2a463"
        opacity={0.75}
        width={1.1}
        glow={0.3}
        draw={0}
        fade={[60, 220]}
      />
      <mesh position={[r, 0, 0]}>
        <sphereGeometry args={[Math.max(0.03, 0.04 * scale), 8, 8]} />
        <meshBasicMaterial color="#eef4f7" toneMapped={false} />
      </mesh>
    </group>
  );
}

function VoyagePlate({ scale, id }: { scale: number; id: string }) {
  const spin = useRef<THREE.Group>(null);
  const echo = useRef<THREE.Group>(null);
  const r = 2.9 * scale;
  const geo = useMemo(() => {
    const ticks: number[] = [];
    const tord: number[] = [];
    const maj: number[] = [];
    const mord: number[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const major = i % 6 === 0;
      const inner = r * (major ? 0.86 : 0.93);
      const outer = r * (major ? 1.08 : 1.02);
      (major ? maj : ticks).push(
        Math.cos(a) * inner,
        0.02,
        Math.sin(a) * inner,
        Math.cos(a) * outer,
        0.02,
        Math.sin(a) * outer,
      );
      (major ? mord : tord).push(i / 24);
    }
    return {
      ring: arcSegs(r, 0, Math.PI * 2, 120),
      outer: arcSegs(r * 1.18, 0, Math.PI * 2, 96, 4),
      echo: arcSegs(r * 1.18, 0, Math.PI * 0.42, 28),
      ticks: { pos: ticks, ord: tord },
      maj: { pos: maj, ord: mord },
      mark: { pos: [r - 0.035 * scale, 0.04, 0, r + 0.035 * scale, 0.04, 0], ord: [0.9] },
    };
  }, [r, scale]);
  const H = useRef<(HairlinesHandle | null)[]>([]);
  const drawAt = useDressDraw(id, 0.7);
  useFrame(({ clock }, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 0.22;
    if (echo.current) echo.current.rotation.y -= dt * 0.12;
    const d = drawAt(clock.elapsedTime);
    for (const h of H.current) h?.setDraw(d);
  });
  const reg = (i: number) => (h: HairlinesHandle | null) => void (H.current[i] = h);
  return (
    <group>
      {/* round 2: hairline plate (was torus meshes + box ticks), drawn in as the civilization is reached */}
      <Hairlines
        ref={reg(0)}
        positions={geo.ring.pos}
        order={geo.ring.ord}
        color="#d3e0e7"
        opacity={0.72}
        width={0.95}
        draw={0}
        fade={[60, 240]}
      />
      <Hairlines
        ref={reg(1)}
        positions={geo.outer.pos}
        order={geo.outer.ord}
        color="#d0dee6"
        opacity={0.28}
        width={0.7}
        draw={0}
        fade={[60, 240]}
      />
      <Hairlines
        ref={reg(2)}
        positions={geo.ticks.pos}
        order={geo.ticks.ord}
        color="#7f97a6"
        opacity={0.9}
        width={0.8}
        draw={0}
        fade={[60, 240]}
      />
      <Hairlines
        ref={reg(3)}
        positions={geo.maj.pos}
        order={geo.maj.ord}
        color="#e2a463"
        opacity={1}
        width={1.1}
        glow={0.3}
        draw={0}
        fade={[60, 240]}
      />
      <group ref={echo} rotation={[0, 0.4, 0]}>
        <Hairlines
          ref={reg(4)}
          positions={geo.echo.pos}
          order={geo.echo.ord}
          color="#e2a463"
          opacity={0.75}
          width={1.1}
          glow={0.3}
          draw={0}
          fade={[60, 240]}
        />
      </group>
      <group ref={spin}>
        <Hairlines
          ref={reg(5)}
          positions={geo.mark.pos}
          order={geo.mark.ord}
          color="#eef4f7"
          opacity={1}
          width={1.6}
          draw={0}
          fade={[60, 240]}
        />
      </group>
    </group>
  );
}

function NodeMarker({ civ }: { civ: Civilization }) {
  // boolean selector: a selection change re-renders only the two markers it affects (was: every
  // catalog marker on every flight)
  const selected = useNav((s) => s.selectedId === civ.id);
  const flyTo = useNav((s) => s.flyTo);
  const setHover = useNav((s) => s.setHover);
  const onVoyage = VOYAGE_SET.has(civ.id);
  const scale = typeScale(civ.type) * (onVoyage ? 1 : 0.78);
  const ship = civ.id === "sol";
  const hit = (onVoyage ? 3.2 : 1.2) * scale + 0.6;
  const chrome = useRef<THREE.Group>(null);

  useFrame(() => {
    if (chrome.current) {
      const cinema = useShow.getState().mode === "cinema";
      chrome.current.visible = cinema || selected || sceneFocus.dim > 0.62;
    }
  });

  return (
    <group position={civ.position}>
      <group ref={chrome}>
        {ship && soloShows("axes") ? <ShipAxis scale={scale} /> : null}
        {ship && soloShows("axes") ? <OriginPin scale={scale} /> : null}
      </group>
      {onVoyage && !solo() ? <NodeIcon civ={civ} scale={scale} /> : null}
      {solo() ? null : (
        <DimGroup selected={selected}>
          <SphereGlyph civ={civ} selected={selected} scale={onVoyage ? scale : scale * 0.62} />
          {onVoyage ? (
            <VoyagePlate scale={scale} id={civ.id} />
          ) : (
            <GlyphDress scale={scale * 0.62} id={civ.id} />
          )}
        </DimGroup>
      )}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          setHover({ id: civ.id, x: e.clientX, y: e.clientY });
        }}
        onPointerMove={(e) => {
          setHover({ id: civ.id, x: e.clientX, y: e.clientY });
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
          setHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          flyTo(civ.id);
        }}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <sphereGeometry args={[hit, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function NodeIcon({ civ, scale }: { civ: Civilization; scale: number }) {
  const onVoyage = VOYAGE_SET.has(civ.id);
  const ship = civ.id === "sol";
  const s = 0.42 * scale * (onVoyage ? 1 : 0.72);
  const glow = ship ? ([0.86, 0.7, 0.46] as const) : ([0.62, 0.82, 0.9] as const);
  const spark = useRef<THREE.Mesh>(null);
  const tail = useRef<THREE.Mesh>(null);
  const brace = useRef<THREE.Group>(null);
  const stalk = useRef<HairlinesHandle>(null);
  const stalkGeo = useMemo(() => lineSegs([0, -2.8 * scale, 0], [0, -0.2 * scale, 0], 20), [scale]);
  const stalkDraw = useDressDraw(civ.id, 0.9);
  const glowHex = ship ? "#dcb478" : "#a0d2e6";
  const iconGeo = useMemo(() => {
    const seg = (pts: [number, number][], closed: boolean, o0 = 0, o1 = 1) => {
      const pos: number[] = [];
      const ord: number[] = [];
      const n = closed ? pts.length : pts.length - 1;
      for (let i = 0; i < n; i++) {
        const p = pts[i]!;
        const q = pts[(i + 1) % pts.length]!;
        pos.push(p[0], p[1], 0.01, q[0], q[1], 0.01);
        ord.push(o0 + ((o1 - o0) * (i + 1)) / n);
      }
      return { pos, ord };
    };
    const cat = (...ls: { pos: number[]; ord: number[] }[]) => ({
      pos: ls.flatMap((l) => l.pos),
      ord: ls.flatMap((l) => l.ord),
    });
    const dia = (r: number): [number, number][] => [
      [0, r],
      [r, 0],
      [0, -r],
      [-r, 0],
    ];
    // corner brackets on a diamond of radius rb: two short arms at each vertex
    const rb = s * 1.4;
    const arm = 0.3;
    const V = dia(rb);
    const brackets = cat(
      ...V.map((v, i) => {
        const pv = V[(i + 3) % 4]!;
        const nv = V[(i + 1) % 4]!;
        const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
        ];
        return seg([lerp(v, pv, arm), v, lerp(v, nv, arm)], false, i / 4, (i + 1) / 4);
      }),
    );
    const diamond = seg(dia(s * 0.98), true);
    const ret: [number, number][] = [];
    const reticle = { pos: [] as number[], ord: [] as number[] };
    for (let i = 0; i < 48; i++) {
      if (i % 12 === 11) continue;
      const a0 = (i / 48) * Math.PI * 2 + Math.PI / 4;
      const a1 = ((i + 1) / 48) * Math.PI * 2 + Math.PI / 4;
      const r = s * 0.58;
      reticle.pos.push(
        Math.cos(a0) * r,
        Math.sin(a0) * r,
        0.01,
        Math.cos(a1) * r,
        Math.sin(a1) * r,
        0.01,
      );
      reticle.ord.push(i / 48);
    }
    void ret;
    let mark;
    const m = s * 0.24;
    if (ship)
      mark = seg(
        [
          [0, -m * 1.1],
          [m * 0.8, m * 0.5],
          [-m * 0.8, m * 0.5],
        ],
        true,
      );
    else if (civ.type === "III") mark = cat(seg(dia(m * 1.05), true), seg(dia(m * 0.45), true));
    else if (civ.type === "II") {
      const c: [number, number][] = [];
      for (let i = 0; i < 24; i++)
        c.push([Math.cos((i / 24) * Math.PI * 2) * m, Math.sin((i / 24) * Math.PI * 2) * m]);
      mark = cat(
        seg(c, true),
        seg(
          [
            [m * 1.25, 0],
            [m * 1.7, 0],
          ],
          false,
        ),
        seg(
          [
            [-m * 1.25, 0],
            [-m * 1.7, 0],
          ],
          false,
        ),
        seg(
          [
            [0, m * 1.25],
            [0, m * 1.7],
          ],
          false,
        ),
        seg(
          [
            [0, -m * 1.25],
            [0, -m * 1.7],
          ],
          false,
        ),
      );
    } else
      mark = cat(
        seg(
          [
            [-m, 0],
            [m, 0],
          ],
          false,
        ),
        seg(
          [
            [-m, -m * 0.4],
            [-m, m * 0.4],
          ],
          false,
        ),
        seg(
          [
            [m, -m * 0.4],
            [m, m * 0.4],
          ],
          false,
        ),
      );
    return { brackets, diamond, reticle, mark };
  }, [s, ship, civ.type]);
  const iconH = useRef<(HairlinesHandle | null)[]>([]);
  const regI = (i: number) => (h: HairlinesHandle | null) => void (iconH.current[i] = h);
  useFrame(({ clock }) => {
    const sd = stalkDraw(clock.elapsedTime);
    stalk.current?.setDraw(sd);
    // icon strokes draw in just after the stalk reaches them (diamond → reticle → mark → brackets)
    iconH.current.forEach((h, i) =>
      h?.setDraw(Math.max(0, Math.min(1.15, (sd - 0.55 - [0.15, 0, 0.1, 0.2][i]!) * 2.6))),
    );
    const place = (t: number, mesh: THREE.Mesh | null, radius: number) => {
      if (!mesh) return;
      const a = t * Math.PI * 2;
      const c = Math.cos(a);
      const sn = Math.sin(a);
      const m = Math.max(Math.abs(c), Math.abs(sn)) || 1;
      mesh.position.set((c / m) * radius, (sn / m) * radius, 0.03);
    };
    const u = clock.elapsedTime * 0.12;
    place(u, spark.current, s * 1.08);
    place(u - 0.06, tail.current, s * 1.08);
    if (brace.current) {
      const p = 1 + Math.sin(clock.elapsedTime * 1.4) * 0.045;
      brace.current.scale.setScalar(p);
    }
  });
  return (
    <Billboard position={[0, 3.2 * scale + 0.2, 0]} follow lockZ={false}>
      {/* leader line from the glyph up to the icon: draws upward with the map, redraws on arrival */}
      <Hairlines
        ref={stalk}
        positions={stalkGeo.pos}
        order={stalkGeo.ord}
        color="#d0dee6"
        edgeColor="#f7e6c8"
        opacity={0.7}
        width={0.85}
        draw={0}
        fade={[60, 260]}
      />
      {/* R3b: hairline icon (was ring meshes with world-space widths): TRON corner brackets that breathe,
          a crisp diamond, a gapped reticle circle and a per-type inner mark, all drawn in with the stalk */}
      <group ref={brace}>
        <Hairlines
          ref={regI(0)}
          positions={iconGeo.brackets.pos}
          order={iconGeo.brackets.ord}
          color={glowHex}
          opacity={0.6}
          width={0.8}
          draw={0}
          fade={[60, 320]}
          renderOrder={6}
        />
      </group>
      <Hairlines
        ref={regI(1)}
        positions={iconGeo.diamond.pos}
        order={iconGeo.diamond.ord}
        color={glowHex}
        edgeColor="#ffffff"
        opacity={0.95}
        width={0.95}
        glow={0.25}
        draw={0}
        fade={[60, 320]}
        renderOrder={6}
      />
      <Hairlines
        ref={regI(2)}
        positions={iconGeo.reticle.pos}
        order={iconGeo.reticle.ord}
        color="#d3e0e7"
        opacity={0.75}
        width={0.65}
        draw={0}
        fade={[60, 320]}
        renderOrder={6}
      />
      <Hairlines
        ref={regI(3)}
        positions={iconGeo.mark.pos}
        order={iconGeo.mark.ord}
        color={glowHex}
        edgeColor="#ffffff"
        opacity={1}
        width={0.9}
        glow={0.2}
        draw={0}
        fade={[60, 320]}
        renderOrder={6}
      />
      <mesh ref={spark}>
        <circleGeometry args={[s * 0.045, 8]} />
        <meshBasicMaterial color="#eef4f7" toneMapped={false} />
      </mesh>
      <mesh ref={tail}>
        <circleGeometry args={[s * 0.025, 6]} />
        <meshBasicMaterial
          color={glow}
          transparent
          opacity={0.45}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </Billboard>
  );
}

function RevealRoot({ children }: { children: React.ReactNode }) {
  const phase = useNav((s) => s.phase);
  const ref = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const t = useRef(0);

  useFrame((_, dt) => {
    const entered = phase !== "boot" || document.documentElement.dataset.enterMap === "1";
    if (!entered) t.current = 0;
    else t.current = Math.min(1, t.current + Math.min(dt, 0.05) / 2.4);
    if (import.meta.env.DEV) (window as unknown as { __revealT?: number }).__revealT = t.current; // QA: stills wait for the push
    // round 2 entry: the universe emerges from the sigil's core point and the push continues into
    // the map — log-scale growth about the view target reads as one constant forward dolly
    const u = t.current;
    const e = u * u * (3 - 2 * u);
    if (ref.current) {
      const s = u >= 1 ? 1 : Math.exp(Math.log(0.004) * (1 - e));
      ref.current.scale.setScalar(s);
      ref.current.position.set(
        OVERVIEW.target[0] * (1 - s),
        OVERVIEW.target[1] * (1 - s),
        OVERVIEW.target[2] * (1 - s),
      );
    }
    if (ring.current) {
      const mat = ring.current.material as THREE.MeshBasicMaterial;
      const u = Math.min(1, Math.max(0, t.current - 0.35) * 1.6);
      ring.current.scale.setScalar(0.2 + u * 8.5);
      mat.opacity = u < 1 ? (1 - u) * 0.2 : 0;
      ring.current.visible = u < 1;
    }
  });

  return (
    <group>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[9.2, 9.3, 160]} />
        <meshBasicMaterial
          color="#d0dee6"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <group ref={ref}>{children}</group>
    </group>
  );
}

/**
 * Marker for the selected claimed civ (studio carousel / ?civ= deep link): hairline
 * gapped reticle, graduated tick ring and a counter-rotating ember bearing arc,
 * camera-facing. Replaces the old solid torus/sphere beacon. The civ itself is drawn
 * by ClaimedCivs (one uniform hairline marker for every discovered civ).
 */
function CreatorBeacon() {
  const card = useNav((s) => s.selectedArchive);
  const face = useRef<THREE.Group>(null);
  const arc = useRef<THREE.Group>(null);
  const hl = useRef<(HairlinesHandle | null)[]>([]);
  const t0 = useRef(-1);
  const code = card?.code ?? null;
  const geo = useMemo(() => {
    const circ = (r: number, n: number, gapEvery = 0, a0 = 0, a1 = Math.PI * 2) => {
      const pos: number[] = [];
      const ord: number[] = [];
      for (let i = 0; i < n; i++) {
        if (gapEvery && i % gapEvery >= gapEvery - 2) continue;
        const u0 = a0 + ((a1 - a0) * i) / n;
        const u1 = a0 + ((a1 - a0) * (i + 1)) / n;
        pos.push(Math.cos(u0) * r, Math.sin(u0) * r, 0, Math.cos(u1) * r, Math.sin(u1) * r, 0);
        ord.push(i / n);
      }
      return { pos, ord };
    };
    const ticks = { pos: [] as number[], ord: [] as number[] };
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const h = i % 12 === 0 ? 0.32 : i % 4 === 0 ? 0.16 : 0.07;
      ticks.pos.push(
        Math.cos(a) * 1.55,
        Math.sin(a) * 1.55,
        0,
        Math.cos(a) * (1.55 + h),
        Math.sin(a) * (1.55 + h),
        0,
      );
      ticks.ord.push(i / 48);
    }
    return { ring: circ(1.25, 96, 24), ticks, arc: circ(1.9, 40, 0, 0, Math.PI * 0.32) };
  }, []);
  useEffect(() => {
    t0.current = -1;
  }, [code]);
  const { camera } = useThree();
  useFrame(({ clock }, dt) => {
    if (!code) return;
    if (t0.current < 0) t0.current = clock.elapsedTime;
    const t = clock.elapsedTime - t0.current;
    [0, 0.3, 0.6].forEach((d, i) => hl.current[i]?.setDraw(easeOut3((t - d) / 1.1) * 1.15));
    if (face.current) face.current.quaternion.copy(camera.quaternion);
    if (arc.current) arc.current.rotation.z -= dt * 0.5;
  });
  if (!card) return null;
  return (
    <group position={card.position}>
      <group ref={face}>
        <Hairlines
          ref={(h) => void (hl.current[0] = h)}
          positions={geo.ring.pos}
          order={geo.ring.ord}
          color="#d0dee6"
          opacity={0.7}
          width={0.8}
          draw={0}
          renderOrder={4}
        />
        <Hairlines
          ref={(h) => void (hl.current[1] = h)}
          positions={geo.ticks.pos}
          order={geo.ticks.ord}
          color="#7fc0d4"
          opacity={0.55}
          width={0.6}
          draw={0}
          renderOrder={4}
        />
        <group ref={arc}>
          <Hairlines
            ref={(h) => void (hl.current[2] = h)}
            positions={geo.arc.pos}
            order={geo.arc.ord}
            color="#e2a463"
            edgeColor="#ffe7c2"
            opacity={0.8}
            width={0.85}
            glow={0.25}
            draw={0}
            renderOrder={4}
          />
        </group>
      </group>
    </group>
  );
}

function CinemaVeil({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const base = useRef(new Map<THREE.Material, number>());
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const k = useShow.getState().mode === "cinema" ? 0.16 : 1;
    g.traverse((obj) => {
      const mat = (obj as THREE.Mesh).material;
      if (!mat) return;
      const list = Array.isArray(mat) ? mat : [mat];
      for (const m of list) {
        if (!("opacity" in m)) continue;
        const om = m as THREE.Material & { opacity: number; transparent: boolean };
        if (!base.current.has(om)) base.current.set(om, om.opacity);
        const next = (base.current.get(om) ?? 1) * k;
        if (Math.abs(om.opacity - next) > 0.002) {
          om.opacity = next;
          om.transparent = true;
        }
      }
    });
    // negative priority: runs before the frame without taking over rendering (priority > 0 would
    // disable R3F's own render, leaving the canvas black until the optics composer has loaded)
  }, -1);
  return <group ref={ref}>{children}</group>;
}

function circlePts(r: number, plane: "xz" | "xy" | "zy", n = 180) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a) * r;
    const d = Math.sin(a) * r;
    pts.push(plane === "xz" ? [c, 0, d] : plane === "xy" ? [c, d, 0] : [0, d, c]);
  }
  return pts;
}

/**
 * Cinema spatial reference (v2): an anti-aliased polar deck (rings, spokes, graduations,
 * distance fade) plus a hairline gyroscope of three great circles. Replaces the aliased
 * GridHelpers and the wireframe sphere.
 */
function SpaceGrids() {
  const cinema = useShow((s) => s.mode === "cinema");
  const G = CELESTIAL_RADIUS * 0.62;
  // Hairline gyroscope: three great circles drawn in on the enter beat, each turning at its own rate.
  const rings = useMemo(() => {
    const mk = (plane: "xz" | "xy" | "zy", dash: number, o0: number) => {
      const pts = circlePts(G, plane, 240);
      const pos: number[] = [];
      const ord: number[] = [];
      for (let i = 1; i < pts.length; i++) {
        if (dash && i % dash === 0) continue;
        pos.push(...pts[i - 1]!, ...pts[i]!);
        ord.push(o0 + (i / pts.length) * 0.6);
      }
      return { pos, ord };
    };
    const ticks: number[] = [];
    const tord: number[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const h = i % 18 === 0 ? 2.4 : i % 6 === 0 ? 1.3 : 0.6;
      ticks.push(
        Math.cos(a) * G,
        Math.sin(a) * G,
        0,
        Math.cos(a) * (G + h),
        Math.sin(a) * (G + h),
        0,
      );
      tord.push(0.3 + (i / 72) * 0.6);
    }
    return {
      eq: mk("xz", 0, 0),
      m1: mk("xy", 3, 0.15),
      m2: mk("zy", 0, 0.3),
      ticks: { pos: ticks, ord: tord },
    };
  }, [G]);
  const g1 = useRef<THREE.Group>(null);
  const g2 = useRef<THREE.Group>(null);
  const g3 = useRef<THREE.Group>(null);
  const hl = useRef<(HairlinesHandle | null)[]>([]);
  useFrame((st, dt) => {
    if (g1.current) g1.current.rotation.y += dt * 0.012;
    if (g2.current) g2.current.rotation.y -= dt * 0.019;
    if (g3.current) g3.current.rotation.y += dt * 0.007;
    const se = sinceEnter(st.clock.elapsedTime);
    const d = se < 0 ? 0 : easeOut3((se - 0.6) / 2.8) * 1.15;
    for (const h of hl.current) h?.setDraw(d);
  });
  if (!cinema) return null;
  return (
    <group>
      <group ref={g1}>
        <Hairlines
          ref={(h) => void (hl.current[0] = h)}
          positions={rings.eq.pos}
          order={rings.eq.ord}
          color="#d0dee6"
          opacity={0.24}
          width={0.8}
          draw={0}
        />
        <Hairlines
          ref={(h) => void (hl.current[3] = h)}
          positions={rings.ticks.pos}
          order={rings.ticks.ord}
          color="#d0dee6"
          opacity={0.4}
          width={0.8}
          draw={0}
        />
      </group>
      <group ref={g2}>
        <Hairlines
          ref={(h) => void (hl.current[1] = h)}
          positions={rings.m1.pos}
          order={rings.m1.ord}
          color="#7fc0d4"
          opacity={0.2}
          width={0.75}
          draw={0}
        />
      </group>
      <group ref={g3}>
        <Hairlines
          ref={(h) => void (hl.current[2] = h)}
          positions={rings.m2.pos}
          order={rings.m2.ord}
          color="#7fc0d4"
          opacity={0.15}
          width={0.75}
          draw={0}
        />
      </group>
    </group>
  );
}

export function GalaxyScene() {
  const R = CELESTIAL_RADIUS;
  // studio kiosk (lite): decorative layers off → quieter background, fewer draw calls
  const lite = mapLite.on;

  return (
    <RevealRoot>
      <FocusMeter />
      <CinemaVeil>
        {soloShows() ? <StarField /> : null}
        {soloShows() ? <CatalogSeeds /> : null}
        {soloShows("web") ? <GaussianNebula /> : null}
        {soloShows("grid") ? (
          <group>
            <BoundaryGrid radius={R} />
          </group>
        ) : null}
        {soloShows() && !lite ? (
          <>
            <DottedRing
              radius={R * 0.38}
              count={160}
              color="#e2a463"
              size={0.2}
              opacity={0.42}
              spin={0.016}
            />
            <DottedRing
              radius={R * 0.52}
              count={180}
              color="#f7d3a2"
              size={0.16}
              opacity={0.32}
              tilt={[0.35, 0.2, 0.1]}
              spin={-0.012}
            />
            <DottedRing
              radius={R * 0.66}
              count={200}
              color="#6fbcd4"
              size={0.18}
              opacity={0.36}
              tilt={[1.05, 0.15, 0.4]}
              spin={0.01}
            />
            <DottedRing
              radius={R * 0.72}
              count={140}
              color="#5aa2bd"
              size={0.2}
              opacity={0.36}
              tilt={[0.7, 0.4, 0.2]}
              spin={-0.007}
            />
            <DottedRing
              radius={36}
              count={140}
              color="#d0dee6"
              size={0.28}
              opacity={0.62}
              spin={0.03}
            />
            <DottedRing
              radius={52}
              count={160}
              color="#6fbcd4"
              size={0.22}
              opacity={0.42}
              tilt={[0.55, 0.2, 0.15]}
              spin={-0.018}
            />
            <DottedRing
              radius={22}
              count={90}
              color="#d0e9f3"
              size={0.26}
              opacity={0.55}
              tilt={[1.1, 0.1, 0.4]}
              spin={0.04}
            />
          </>
        ) : null}
        {/* 宇宙脉络 v5 draws civilization links as curved, highlightable neural strands (CosmicWeb). */}
      </CinemaVeil>

      {soloShows("grid") && !lite ? <HoloDeck /> : null}
      {soloShows("grid") && !lite ? <SpaceGrids /> : null}
      {soloShows("route") && !lite ? <VoyagePath /> : null}
      {CIVILIZATIONS.map((civ) => (
        <NodeMarker key={civ.id} civ={civ} />
      ))}
      {solo() ? null : <ClaimedCivs />}
      {solo() ? null : <CreatorBeacon />}
    </RevealRoot>
  );
}
