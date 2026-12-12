import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { routeFocus, updateRouteFocus } from "@/lib/route-focus";
import * as THREE from "three";

/**
 * Voyage route v2 — one instanced, screen-space ribbon instead of stacked tubes.
 * Each instance is a short piece of a straight leg, expanded to a constant pixel width in
 * the vertex shader (so it is crisp at 1080p and 4K alike, no faceted tubes, no aliasing).
 * The fragment shader draws an anti-aliased hairline core + a soft gaussian halo:
 *   travelled  → aurora core with slow light packets
 *   ahead      → fine ember dash, almost no halo (decoration never competes)
 *   head       → a warm glint exactly where the ship is
 * Pieces crossing the camera near plane are trimmed, so the line never explodes on screen.
 */

const VERT = /* glsl */ `
  attribute vec3 iA;
  attribute vec3 iB;
  attribute vec2 iArc;
  uniform vec2 uRes;
  uniform float uHalf;
  uniform float uNear;
  varying float vSide;
  varying float vArc;
  varying float vDepth;
  void main() {
    vec4 a = modelViewMatrix * vec4(iA, 1.0);
    vec4 b = modelViewMatrix * vec4(iB, 1.0);
    float arcA = iArc.x;
    float arcB = iArc.y;
    float lim = -uNear * 1.05;
    vSide = position.y;
    if (a.z > lim && b.z > lim) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      vArc = 0.0;
      vDepth = 0.0;
      return;
    }
    if (a.z > lim) {
      float t = (lim - a.z) / (b.z - a.z);
      a = mix(a, b, t);
      arcA = mix(arcA, arcB, t);
    } else if (b.z > lim) {
      float t = (lim - b.z) / (a.z - b.z);
      b = mix(b, a, t);
      arcB = mix(arcB, arcA, t);
    }
    vec4 ca = projectionMatrix * a;
    vec4 cb = projectionMatrix * b;
    vec2 half_ = uRes * 0.5;
    vec2 sa = ca.xy / ca.w * half_;
    vec2 sb = cb.xy / cb.w * half_;
    vec2 dir = sb - sa;
    float len = length(dir);
    dir = len > 1e-5 ? dir / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    bool isB = position.x > 0.5;
    vec4 c = isB ? cb : ca;
    c.xy += (nrm * position.y * uHalf) / half_ * c.w;
    gl_Position = c;
    vArc = isB ? arcB : arcA;
    vDepth = -(isB ? b.z : a.z);
  }
`;

const FRAG = /* glsl */ `
  uniform float uTravel;
  uniform float uTime;
  uniform float uDim;
  uniform float uHalf;
  uniform float uCore;
  uniform float uHeadOn;
  uniform vec3 uDone;
  uniform vec3 uAhead;
  uniform vec3 uHead;
  uniform float uFocus;
  uniform vec2 uAct;
  uniform vec2 uNext;
  varying float vSide;
  varying float vArc;
  varying float vDepth;
  void main() {
    float d = abs(vSide) * uHalf;
    float core = 1.0 - smoothstep(uCore - 0.7, uCore + 0.7, d);
    float halo = exp(-(d * d) / (uHalf * uHalf * 0.085));
    float done = 1.0 - smoothstep(uTravel - 0.3, uTravel + 0.04, vArc);

    float g = vArc / 0.62;
    float fw = max(fwidth(g), 1e-4);
    float f = fract(g);
    float dash = smoothstep(0.0, fw, f) * (1.0 - smoothstep(0.42 - fw, 0.42, f));
    dash = mix(dash, 0.42, smoothstep(0.2, 0.45, fw));

    // energy pulses run along the travelled route toward the ship, each with a short comet tail
    float pk = fract((vArc - uTime * 3.0) / 8.0);
    float packet = exp(-pow((pk - 0.5) / 0.022, 2.0)) + 0.4 * smoothstep(0.36, 0.5, pk) * step(pk, 0.5);
    // the head leaves a fading trail on the segment it just crossed
    float behind = uTravel - vArc;
    float trail = behind > 0.0 ? exp(-behind / 6.5) * (1.0 - exp(-behind * 6.0)) : 0.0;
    float head = exp(-pow((vArc - uTravel) / 0.8, 2.0)) * uHeadOn;
    float fog = clamp(1.3 - vDepth / 240.0, 0.42, 1.0);

    vec3 col = done * uDone * (core * (0.9 + packet * 0.85) + halo * (0.2 + packet * 0.22));
    col += (1.0 - done) * uAhead * (core * dash * 0.72 + halo * 0.045);
    col += uHead * head * (core * 1.35 + halo * 0.65);
    col += mix(uDone, uHead, 0.55) * trail * uHeadOn * (core * 0.95 + halo * 0.5);
    // jump focus: the active leg keeps everything; the next leg stays faint; the rest goes quiet
    float inAct = step(uAct.x - 0.01, vArc) * step(vArc, uAct.y + 0.01);
    float inNext = step(uNext.x - 0.01, vArc) * step(vArc, uNext.y + 0.01) * (1.0 - inAct);
    vec3 calm = done * uDone * (core * 0.9 + halo * 0.2) + (1.0 - done) * uAhead * (core * dash * 0.72 + halo * 0.045);
    vec3 grey = vec3(dot(calm, vec3(0.3, 0.5, 0.2)));
    vec3 quiet = mix(calm * 0.42, mix(grey, calm, 0.25) * 0.15, 1.0 - inNext);
    col = mix(col, inAct > 0.5 ? col : quiet, uFocus);
    gl_FragColor = vec4(col * uDim * fog, 1.0);
  }
`;

export type RibbonLeg = { a: THREE.Vector3; b: THREE.Vector3; len: number; acc: number };

export type RibbonState = { travel: number; head: number };

export function RouteRibbon({
  legs,
  read,
  dim,
  piece = 0.55,
}: {
  legs: RibbonLeg[];
  /** Called every frame: travelled arc length (world units) and head visibility 0..1. */
  read: () => RibbonState;
  /** Called every frame: scene dim 0..1. */
  dim: () => number;
  piece?: number;
}) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geom = useMemo(() => {
    const A: number[] = [];
    const B: number[] = [];
    const ARC: number[] = [];
    const p0 = new THREE.Vector3();
    const p1 = new THREE.Vector3();
    for (const leg of legs) {
      if (leg.len < 1e-4) continue;
      const n = Math.max(2, Math.ceil(leg.len / piece));
      for (let i = 0; i < n; i++) {
        p0.lerpVectors(leg.a, leg.b, i / n);
        p1.lerpVectors(leg.a, leg.b, (i + 1) / n);
        A.push(p0.x, p0.y, p0.z);
        B.push(p1.x, p1.y, p1.z);
        ARC.push(leg.acc + (leg.len * i) / n, leg.acc + (leg.len * (i + 1)) / n);
      }
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
    g.setIndex([0, 2, 1, 2, 3, 1]);
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(new Float32Array(A), 3));
    g.setAttribute("iB", new THREE.InstancedBufferAttribute(new Float32Array(B), 3));
    g.setAttribute("iArc", new THREE.InstancedBufferAttribute(new Float32Array(ARC), 2));
    g.instanceCount = ARC.length / 2;
    return g;
  }, [legs, piece]);
  useEffect(() => () => geom.dispose(), [geom]);

  const uniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1920, 1080) },
      uHalf: { value: 10 },
      uCore: { value: 0.9 },
      uNear: { value: 0.1 },
      uTravel: { value: 0 },
      uTime: { value: 0 },
      uDim: { value: 1 },
      uHeadOn: { value: 0 },
      uDone: { value: new THREE.Color("#8fe3cf") },
      uAhead: { value: new THREE.Color("#e2a463") },
      uHead: { value: new THREE.Color("#ffe6c2") },
      uFocus: { value: 0 },
      uAct: { value: new THREE.Vector2(-1, -1) },
      uNext: { value: new THREE.Vector2(-1, -1) },
    }),
    [],
  );

  useFrame((state, dtRaw) => {
    const m = mat.current;
    if (!m) return;
    const u = m.uniforms;
    const dpr = state.viewport.dpr;
    const w = state.size.width * dpr;
    const h = state.size.height * dpr;
    u.uRes.value.set(w, h);
    const px = Math.max(1, h / 1080);
    u.uHalf.value = 9.5 * px;
    u.uCore.value = 0.95 * px;
    u.uNear.value = (state.camera as THREE.PerspectiveCamera).near ?? 0.1;
    u.uTime.value = state.clock.elapsedTime;
    const r = read();
    u.uTravel.value = r.travel;
    u.uHeadOn.value += (r.head - u.uHeadOn.value) * 0.2;
    u.uDim.value += (dim() - u.uDim.value) * 0.08;
    updateRouteFocus(state.clock.elapsedTime, Math.min(0.1, dtRaw));
    const legRange = (i: number, v: THREE.Vector2) => {
      const l = i >= 0 ? legs[i] : undefined;
      if (l) v.set(l.acc, l.acc + l.len);
      else v.set(-1, -1);
    };
    u.uFocus.value = routeFocus.amt;
    legRange(routeFocus.act, u.uAct.value);
    legRange(routeFocus.next, u.uNext.value);
  });

  return (
    <mesh geometry={geom} frustumCulled={false} renderOrder={2}>
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={VERT}
        fragmentShader={FRAG}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}
