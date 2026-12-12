import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { BY_ID, CELESTIAL_RADIUS } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { sceneFocus } from "@/lib/scene-focus";
import { useShow } from "@/lib/show-store";
import { choreoTick, clamp01, easeInOut, easeOut3, sinceEnter } from "@/lib/choreo";
import { Hairlines, type HairlinesHandle } from "./Hairlines";

/**
 * HoloDeck (round 2) — the galactic-plane reference deck, film-HUD grade, in live and cinema.
 * One shader plane: three LOD levels of cartesian grid that resolve as you zoom (cells under a few
 * pixels dissolve instead of aliasing), polar rings + 30° spokes, a graduated rim (1°/5°/30°,
 * the 1° marks only resolve up close), ember cardinal axes as the only emissive accent, depth
 * falloff from the camera + grazing-angle fade, a radial sweep-in on entering, and an arrival
 * "lock": a ping ring + breathing reticle on the deck beneath the civilization, with a drop line
 * and a decoding coordinate readout. Numeric rim/ring labels decode in thin mono as the sweep passes.
 */

const VERT = /* glsl */ `
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uCam;
  uniform float uR;
  uniform float uReveal;
  uniform float uRevealOn;
  uniform float uOpacity;
  uniform float uGridK;
  uniform float uTime;
  uniform vec3 uIon;
  uniform vec3 uCyan;
  uniform vec3 uEmber;
  uniform vec3 uLock;
  uniform float uLockA;
  uniform float uPing;
  varying vec3 vW;
  const float PI = 3.14159265;

  float aaLine(float g, float fw, float w) {
    float d = abs(fract(g - 0.5) - 0.5) / max(fw, 1e-5);
    return 1.0 - smoothstep(w - 0.5, w + 0.5, d);
  }
  // cells smaller than ~4px dissolve: the sub-grid "resolves" as you approach
  float lod(float fw) { return 1.0 - smoothstep(0.08, 0.26, fw); }
  float grid(vec2 p, float s, float w) {
    vec2 g = p / s;
    vec2 fw = fwidth(g);
    float l = max(aaLine(g.x, fw.x, w), aaLine(g.y, fw.y, w));
    return l * lod(max(fw.x, fw.y));
  }
  float angLine(float a, float steps, float w) {
    float g = a / (2.0 * PI) * steps;
    float fw = min(fwidth(g), fwidth(fract(g / steps + 0.5) * steps));
    return aaLine(g, fw, w) * lod(fw * 0.25);
  }

  void main() {
    vec2 p = vW.xz;
    float r = length(p);
    float a = atan(p.y, p.x);
    vec3 toCam = uCam - vW;
    float dist = length(toCam);
    float graze = smoothstep(0.02, 0.16, abs(toCam.y) / dist);
    float depth = mix(1.0, 0.35, smoothstep(80.0, 340.0, dist));
    float drawn = 1.0 - smoothstep(uReveal - 5.0, uReveal, r);
    float front = exp(-pow((r - uReveal) / 1.4, 2.0)) * uRevealOn;

    float inner = 1.0 - smoothstep(uR * 0.35, uR * 0.62, r);
    float mid = 1.0 - smoothstep(uR * 0.6, uR * 0.95, r);
    float fine = grid(p, 2.0, 0.5) * inner * 0.1;
    float med = grid(p, 10.0, 0.55) * mid * 0.16;
    float rings = aaLine(r / 20.0, fwidth(r / 20.0), 0.6) * (1.0 - smoothstep(uR * 0.9, uR * 1.02, r)) * 0.34;
    float spokes = angLine(a, 12.0, 0.55) * smoothstep(10.0, 22.0, r) * mid * 0.14;

    // graduated rim: 1° (resolves up close), 5°, 30°
    float rimBand = 1.0 - smoothstep(0.0, 1.0, abs(r - uR * 0.98) - 0.9);
    float rimMinor = angLine(a, 360.0, 0.5) * (1.0 - smoothstep(0.0, 0.7, abs(r - uR * 0.985) - 0.35)) * 0.3;
    float rim5 = angLine(a, 72.0, 0.55) * rimBand * 0.42;
    float rim30 = angLine(a, 12.0, 0.7) * (1.0 - smoothstep(0.0, 1.0, abs(r - uR * 0.975) - 2.2)) * 0.6;
    float rimLine = aaLine(r / (uR * 0.995), fwidth(r / (uR * 0.995)), 0.55) * 0.3;

    // cardinal axes: the one emissive accent (thin core + soft bloom)
    vec2 fw = fwidth(p);
    float axX = 1.0 - smoothstep(0.4, 1.1, abs(p.y) / max(fw.y, 1e-5));
    float axZ = 1.0 - smoothstep(0.4, 1.1, abs(p.x) / max(fw.x, 1e-5));
    float axGlowX = exp(-pow(abs(p.y) / (fw.y * 3.5 + 0.08), 2.0)) * 0.25;
    float axGlowZ = exp(-pow(abs(p.x) / (fw.x * 3.5 + 0.08), 2.0)) * 0.25;
    float axes = (max(axX, axZ) + axGlowX + axGlowZ) * (1.0 - smoothstep(uR * 0.7, uR * 1.02, r)) * 0.38;

    // R3b: minor 5-unit rings that resolve only up close (tick hierarchy 5 / 20 / rim)
    float ringsMinor = aaLine(r / 5.0, fwidth(r / 5.0), 0.45) * lod(fwidth(r / 5.0) * 0.5) * inner * 0.08;
    rings += ringsMinor;
    // R3b: slow radar sweep — a hairline bearing ray with a short trailing wedge that only
    // brightens the existing grid lines (no filled glow), one lap every ~52 s
    float sa = mod(uTime * 0.12, 2.0 * PI);
    float dA = mod(sa - a, 2.0 * PI);
    float trail = exp(-dA * 3.2) * smoothstep(6.0, 14.0, r) * (1.0 - smoothstep(uR * 0.85, uR * 0.98, r));
    vec2 sd = vec2(cos(sa), sin(sa));
    float along = dot(p, sd);
    float off = abs(p.x * sd.y - p.y * sd.x);
    float ray = (1.0 - smoothstep(0.5, 1.4, off / max(length(fwidth(p)), 1e-5))) * step(6.0, along) * (1.0 - smoothstep(uR * 0.8, uR * 0.97, along));
    float sweepK = (ray * 0.16 + trail * (rings * 1.6 + spokes * 1.4 + med * 1.2 + rim5 * 0.8)) * uGridK;
    float k = graze * depth * drawn;
    vec3 col = uCyan * (fine + med) * uGridK + uIon * (rings + spokes + rimLine + rimMinor + rim5) * uGridK + uEmber * (axes + rim30) * uGridK;
    float alpha = (fine + med + rings + spokes + rimLine + rimMinor + rim5) * uGridK + (axes + rim30) * uGridK;
    col += uIon * sweepK;
    alpha += sweepK;
    col *= k;
    alpha *= k;
    // sweep front
    col += uIon * front * (0.35 + rings * 2.0 + med * 3.0) * graze * (1.0 - smoothstep(uR * 0.9, uR * 1.05, r));
    alpha += front * 0.3 * graze * (1.0 - smoothstep(uR * 0.9, uR * 1.05, r));

    // arrival lock beneath the civilization: ping ring + breathing reticle
    vec2 q = p - uLock.xz;
    float lr = length(q);
    float la = atan(q.y, q.x);
    float pingR = uPing * 16.0;
    float ping = exp(-pow((lr - pingR) / 0.35, 2.0)) * (1.0 - uPing) * step(0.001, uPing);
    float breathe = 0.72 + 0.28 * sin(uTime * 1.5);
    float lfw = fwidth(lr);
    float ret = (1.0 - smoothstep(0.5, 1.4, abs(lr - 2.4) / max(lfw, 1e-5)));
    ret *= 1.0 - step(0.86, fract(la / (2.0 * PI) * 4.0 + 0.125));
    float cross_ = (1.0 - smoothstep(0.4, 1.2, min(abs(q.x), abs(q.y)) / max(lfw, 1e-5))) * (1.0 - smoothstep(3.0, 4.6, lr)) * step(1.2, lr);
    float lock = (ret * breathe * 0.75 + cross_ * 0.45 * breathe + ping * 0.9) * uLockA;
    col += mix(uIon, uEmber, 0.35) * lock;
    alpha += lock;

    alpha *= uOpacity;
    gl_FragColor = vec4(col * uOpacity, clamp(alpha, 0.0, 1.0));
  }
`;

const DECODE = "0123456789+−·°";
type Label = { el: HTMLSpanElement | null; text: string; r: number; t0: number; shown: number };

function useDecode() {
  return (lab: Label, now: number) => {
    if (!lab.el) return;
    const u = clamp01((now - lab.t0) / 0.7);
    if (lab.t0 < 0) {
      if (lab.el.textContent !== "") lab.el.textContent = "";
      return;
    }
    const n = lab.text.length;
    const fixed = Math.floor(u * n);
    let s = lab.text.slice(0, fixed);
    for (let i = fixed; i < n; i++) {
      const ch = lab.text[i]!;
      s += ch === " " ? " " : DECODE[Math.floor((now * 31 + i * 7) % DECODE.length)]!;
    }
    if (lab.el.textContent !== s) lab.el.textContent = s;
  };
}

const LABEL_CLS = "holo-label";
const _v = new THREE.Vector3();

export function HoloDeck() {
  const R = CELESTIAL_RADIUS * 1.08;
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uCam: { value: new THREE.Vector3() },
      uR: { value: R },
      uReveal: { value: 0 },
      uRevealOn: { value: 1 },
      uOpacity: { value: 1 },
      uGridK: { value: 1 },
      uTime: { value: 0 },
      uIon: { value: new THREE.Color("#d0dee6") },
      uCyan: { value: new THREE.Color("#7fc0d4") },
      uEmber: { value: new THREE.Color("#e2a463") },
      uLock: { value: new THREE.Vector3(0, 0, 0) },
      uLockA: { value: 0 },
      uPing: { value: 0 },
    }),
    [R],
  );

  // rim azimuth labels + ring radius labels
  const labels = useRef<Label[]>([]);
  const rimLabels = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30;
        const a = (deg / 180) * Math.PI;
        const rr = R * 1.04;
        return { key: `a${i}`, text: `${String(deg).padStart(3, "0")}°`, pos: [Math.cos(a) * rr, 0, Math.sin(a) * rr] as [number, number, number], r: rr };
      }),
    [R],
  );
  const ringLabels = useMemo(
    () => [20, 40, 60, 80].filter((v) => v < R).map((v) => ({ key: `r${v}`, text: `R ${v}`, pos: [v + 0.9, 0, -1.6] as [number, number, number], r: v })),
    [R],
  );
  const all = useMemo(() => [...rimLabels, ...ringLabels], [rimLabels, ringLabels]);
  useEffect(() => {
    labels.current = all.map((l) => ({ el: null, text: l.text, r: l.r, t0: -1, shown: 0 }));
  }, [all]);
  const decode = useDecode();

  // arrival lock: drop line + readout
  const drop = useRef<THREE.Group>(null);
  const dropLine = useRef<HairlinesHandle>(null);
  const readout = useRef<HTMLDivElement>(null);
  const readText = useRef<Label>({ el: null, text: "", r: 0, t0: -1, shown: 0 });
  const dropGeom = useMemo(() => {
    const pos: number[] = [];
    const ord: number[] = [];
    const n = 40;
    for (let i = 0; i < n; i++) {
      if (i % 2) continue;
      pos.push(0, 1 - i / n, 0, 0, 1 - (i + 1) / n, 0);
      ord.push(i / n);
    }
    return { pos, ord };
  }, []);
  const lockState = useRef({ id: "", at: -1, a: 0 });
  const footGroup = useRef<THREE.Group>(null);
  const labelRoot = useRef<HTMLDivElement[]>([]);

  useFrame((state, dtRaw) => {
    const m = mat.current;
    if (!m) return;
    const dt = Math.min(0.1, dtRaw);
    const t = state.clock.elapsedTime;
    choreoTick(t);
    const u = m.uniforms;
    u.uTime!.value = t;
    u.uCam!.value.copy(state.camera.position);
    const se = sinceEnter(t);
    const rev = se < 0 ? 0 : easeInOut(se / 3.2);
    u.uReveal!.value = rev * R * 1.12;
    u.uRevealOn!.value = rev < 1 ? 1 : Math.max(0, u.uRevealOn!.value - dt);
    const dim = sceneFocus.dim;
    const isCine = useShow.getState().mode === "cinema";
    // restrained: live deck sits under the web; cinema keeps the deck as its spatial reference
    u.uOpacity!.value = isCine ? 0.9 : 1.0;
    u.uGridK!.value += ((isCine ? 1 : 0.25 + 0.75 * dim) - u.uGridK!.value) * 0.08;

    // lock on arrival
    const nav = useNav.getState();
    const id = nav.phase === "arrived" && nav.selectedId ? nav.selectedId : "";
    const L = lockState.current;
    if (id !== L.id) {
      L.id = id;
      L.at = id ? t : -1;
      if (id) {
        const civ = BY_ID[id];
        if (civ) {
          u.uLock!.value.set(civ.position[0], 0, civ.position[2]);
          readText.current.text = `X ${fmt(civ.position[0])}  Z ${fmt(civ.position[2])}  H ${fmt(civ.position[1])}`;
          readText.current.t0 = t + 0.9;
          if (drop.current) {
            drop.current.position.set(civ.position[0], 0, civ.position[2]);
            const h = civ.position[1];
            drop.current.scale.set(1, Math.abs(h) < 0.05 ? 0.05 : h, 1);
          }
          if (footGroup.current) footGroup.current.position.set(civ.position[0], civ.position[1] * 0.45, civ.position[2]);
        }
      } else readText.current.t0 = -1;
    }
    const since = L.at < 0 ? -1 : t - L.at;
    L.a += ((id ? 1 : 0) - L.a) * (1 - Math.exp(-dt * (id ? 2.2 : 4)));
    u.uLockA!.value = L.a;
    u.uPing!.value = since < 0 ? 0 : since < 1.8 ? easeOut3(since / 1.8) : 0;
    dropLine.current?.setDraw(since < 0 ? 0 : easeOut3((since - 0.2) / 0.9) * 1.1);
    if (dropLine.current) dropLine.current.material.opacity = L.a;
    if (readout.current) readout.current.style.opacity = String(L.a * clamp01((since - 0.8) / 0.4));
    decode(readText.current, t);

    // labels decode as the sweep front passes their radius
    const front = u.uReveal!.value;
    const showLabels = isCine ? 0.7 : 0.55 * clamp01((dim - 0.55) / 0.3);
    labels.current.forEach((lab, i) => {
      if (lab.t0 < 0 && front > lab.r) lab.t0 = t;
      if (front < lab.r * 0.5) lab.t0 = -1;
      decode(lab, t);
      const root = labelRoot.current[i];
      if (root) {
        const lp = all[i]!.pos;
        _v.set(lp[0], lp[1], lp[2]).project(state.camera);
        const on = Math.abs(_v.x) < 0.94 && Math.abs(_v.y) < 0.9 && _v.z < 1;
        const o = String(on ? Math.round(showLabels * 100) / 100 : 0);
        const vis = on ? "visible" : "hidden";
        if (root.style.visibility !== vis) root.style.visibility = vis;
        if (root.style.opacity !== o) root.style.opacity = o;
      }
    });
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={-3} frustumCulled={false}>
        <planeGeometry args={[R * 2.3, R * 2.3, 1, 1]} />
        <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={VERT} fragmentShader={FRAG} transparent depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      {all.map((l, i) => (
        <Html key={l.key} position={l.pos} center zIndexRange={[1, 2]} style={{ pointerEvents: "none" }}>
          <div
            ref={(el) => {
              if (el) labelRoot.current[i] = el;
            }}
            className={`${LABEL_CLS} ${l.key.startsWith("a") ? "is-rim" : "is-ring"}`}
            style={{ opacity: 0 }}
          >
            <span
              ref={(el) => {
                const lab = labels.current[i];
                if (lab) lab.el = el;
              }}
            />
          </div>
        </Html>
      ))}
      <group ref={drop}>
        <Hairlines ref={dropLine} positions={dropGeom.pos} order={dropGeom.ord} color="#d0dee6" edgeColor="#f7e6c8" opacity={0} width={0.9} draw={0} soft={0.12} fade={[160, 360]} />
      </group>
      <group ref={footGroup}>
        <Html position={[3.4, 0, 0]} zIndexRange={[1, 2]} style={{ pointerEvents: "none" }}>
          <div ref={readout} className={`${LABEL_CLS} is-readout`} style={{ opacity: 0 }}>
            <span
              ref={(el) => {
                readText.current.el = el;
              }}
            />
          </div>
        </Html>
      </group>
    </group>
  );
}

function fmt(v: number) {
  const s = (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1).padStart(4, "0");
  return s;
}
