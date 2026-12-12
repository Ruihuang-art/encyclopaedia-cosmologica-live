import { forwardRef, useEffect, useImperativeHandle, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Film-HUD hairline primitive (round 2). Every segment is an instanced screen-space quad:
 *   - anti-aliased core of constant pixel width (crisp at 1080p and 4K), optional soft emissive halo
 *   - depth falloff: lines thin out and fade with distance, and never bloat near the camera
 *   - draw-in: each segment carries an order 0..1; `draw` sweeps through it with a bright
 *     leading edge, so grids/axes/ticks can be choreographed (sweep, latitude draw-in, axis reveal)
 *   - material.opacity is honoured, so DimGroup / CinemaVeil / focus dimming keep working
 */

const VERT = /* glsl */ `
  attribute vec3 iA;
  attribute vec3 iB;
  attribute float iOrder;
  attribute float iW;
  uniform vec2 uRes;
  uniform float uNear;
  uniform float uWidth;
  uniform float uGlow;
  varying float vSide;
  varying float vDepth;
  varying float vOrder;
  varying float vHalf;
  varying float vCore;
  void main() {
    vec4 a = modelViewMatrix * vec4(iA, 1.0);
    vec4 b = modelViewMatrix * vec4(iB, 1.0);
    float lim = -uNear * 1.05;
    vSide = position.y;
    vOrder = iOrder;
    if (a.z > lim && b.z > lim) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
    if (a.z > lim) a = mix(a, b, (lim - a.z) / (b.z - a.z));
    else if (b.z > lim) b = mix(b, a, (lim - b.z) / (a.z - b.z));
    vec4 ca = projectionMatrix * a;
    vec4 cb = projectionMatrix * b;
    vec2 h = uRes * 0.5;
    vec2 sa = ca.xy / ca.w * h;
    vec2 sb = cb.xy / cb.w * h;
    vec2 dir = sb - sa;
    float l = length(dir);
    dir = l > 1e-5 ? dir / l : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    bool isB = position.x > 0.5;
    vec4 c = isB ? cb : ca;
    float core = uWidth * iW * 0.5;
    float halfQ = core + 1.2 + uGlow * (core * 5.0 + 2.0);
    c.xy += (nrm * position.y * halfQ + dir * (position.x - 0.5) * 0.8) / h * c.w;
    gl_Position = c;
    vDepth = -(isB ? b.z : a.z);
    vHalf = halfQ;
    vCore = core;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uEdgeColor;
  uniform float uOpacity;
  uniform float uVeil;
  uniform float uGlow;
  uniform float uDraw;
  uniform float uSoft;
  uniform vec2 uFade;
  uniform float uDPR;
  varying float vSide;
  varying float vDepth;
  varying float vOrder;
  varying float vHalf;
  varying float vCore;
  void main() {
    float d = abs(vSide) * vHalf;
    float core = 1.0 - smoothstep(vCore - 0.5 * uDPR, vCore + 0.6 * uDPR, d);
    // sub-pixel lines keep their energy but lose coverage instead of shimmering
    core *= clamp(vCore * 2.0 / uDPR + 0.25, 0.25, 1.0);
    float halo = uGlow * exp(-(d * d) / (vCore * vCore * 9.0 + 3.0)) * 0.35;
    float drawn = 1.0 - smoothstep(uDraw - uSoft, uDraw, vOrder);
    float lead = exp(-pow((vOrder - uDraw + uSoft * 0.5) / max(uSoft, 1e-3), 2.0)) * step(uDraw, 1.0 + uSoft) * step(0.0001, uDraw);
    float fade = 1.0 - smoothstep(uFade.x, uFade.y, vDepth);
    float a = (core + halo) * drawn * fade * uOpacity * uVeil;
    vec3 col = mix(uColor, uEdgeColor, clamp(lead, 0.0, 1.0));
    a += lead * core * fade * uOpacity * uVeil * 0.8;
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  }
`;

export type HairlinesHandle = { material: THREE.ShaderMaterial; setDraw: (v: number) => void };

export type HairlinesProps = {
  /** flat xyz pairs: [ax, ay, az, bx, by, bz, ...] */
  positions: number[] | Float32Array;
  /** per-segment draw order 0..1 (defaults to 0 = always drawn) */
  order?: number[] | Float32Array;
  /** per-segment width multiplier (defaults to 1) */
  widths?: number[] | Float32Array;
  color?: string;
  edgeColor?: string;
  opacity?: number;
  /** core width in CSS px at 1080p (scaled with resolution) */
  width?: number;
  glow?: number;
  /** depth fade [start, end] in world units */
  fade?: [number, number];
  /** initial draw value (1 = fully drawn) */
  draw?: number;
  soft?: number;
  additive?: boolean;
  renderOrder?: number;
};

export const Hairlines = forwardRef<HairlinesHandle, HairlinesProps>(function Hairlines(
  { positions, order, widths, color = "#d0dee6", edgeColor = "#f7e6c8", opacity = 1, width = 1, glow = 0, fade = [140, 320], draw = 1, soft = 0.08, additive = false, renderOrder = 0 },
  ref,
) {
  const geom = useMemo(() => {
    const P = positions instanceof Float32Array ? positions : new Float32Array(positions);
    const n = Math.floor(P.length / 6);
    const A = new Float32Array(n * 3);
    const B = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      A[i * 3] = P[i * 6]!;
      A[i * 3 + 1] = P[i * 6 + 1]!;
      A[i * 3 + 2] = P[i * 6 + 2]!;
      B[i * 3] = P[i * 6 + 3]!;
      B[i * 3 + 1] = P[i * 6 + 4]!;
      B[i * 3 + 2] = P[i * 6 + 5]!;
    }
    const O = order ? (order instanceof Float32Array ? order : new Float32Array(order)) : new Float32Array(n);
    const W = widths ? (widths instanceof Float32Array ? widths : new Float32Array(widths)) : new Float32Array(n).fill(1);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
    g.setIndex([0, 2, 1, 2, 3, 1]);
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(A, 3));
    g.setAttribute("iB", new THREE.InstancedBufferAttribute(B, 3));
    g.setAttribute("iOrder", new THREE.InstancedBufferAttribute(O, 1));
    g.setAttribute("iW", new THREE.InstancedBufferAttribute(W, 1));
    g.instanceCount = n;
    return g;
  }, [positions, order, widths]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uRes: { value: new THREE.Vector2(1920, 1080) },
          uNear: { value: 0.1 },
          uWidth: { value: 1 },
          uGlow: { value: 0 },
          uColor: { value: new THREE.Color() },
          uEdgeColor: { value: new THREE.Color() },
          uOpacity: { value: 1 },
          uVeil: { value: 1 },
          uDraw: { value: 1 },
          uSoft: { value: 0.08 },
          uFade: { value: new THREE.Vector2(140, 320) },
          uDPR: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  useEffect(() => {
    const u = mat.uniforms;
    u.uColor!.value.set(color);
    u.uEdgeColor!.value.set(edgeColor);
    u.uOpacity!.value = opacity;
    u.uGlow!.value = glow;
    u.uSoft!.value = soft;
    u.uFade!.value.set(fade[0], fade[1]);
    mat.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    mat.needsUpdate = true;
  }, [mat, color, edgeColor, opacity, glow, soft, fade, additive]);
  useEffect(() => {
    mat.uniforms.uDraw!.value = draw;
  }, [mat, draw]);
  useEffect(() => () => geom.dispose(), [geom]);
  useEffect(() => () => mat.dispose(), [mat]);
  useImperativeHandle(ref, () => ({ material: mat, setDraw: (v: number) => (mat.uniforms.uDraw!.value = v) }), [mat]);

  useFrame((state) => {
    const dpr = state.viewport.dpr;
    const H = state.size.height * dpr;
    const u = mat.uniforms;
    u.uRes!.value.set(state.size.width * dpr, H);
    u.uNear!.value = (state.camera as THREE.PerspectiveCamera).near ?? 0.1;
    // width is authored at 1080p CSS; keep the same visual weight at 4K
    const k = Math.max(1, H / 1080);
    u.uWidth!.value = width * k;
    u.uDPR!.value = k;
  });

  return (
    <mesh
      geometry={geom}
      material={mat}
      frustumCulled={false}
      renderOrder={renderOrder}
      onBeforeRender={() => {
        // material.opacity is the dimming channel used by DimGroup / CinemaVeil / BoundaryGrid
        mat.uniforms.uVeil!.value = mat.opacity;
      }}
    />
  );
});

/** Polyline (array of points) → flat segment pairs + normalised arc order. */
export function polySegments(pts: [number, number, number][], o0 = 0, o1 = 1) {
  const pos: number[] = [];
  const ord: number[] = [];
  let total = 0;
  const L: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    total += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    L.push(total);
  }
  for (let i = 1; i < pts.length; i++) {
    pos.push(...pts[i - 1]!, ...pts[i]!);
    ord.push(o0 + ((o1 - o0) * L[i]!) / (total || 1));
  }
  return { pos, ord };
}

/** Eased choreography helper: 0..1 over [t0, t0+dur]. */
export function ease01(t: number, t0: number, dur: number) {
  const u = Math.min(1, Math.max(0, (t - t0) / dur));
  return 1 - (1 - u) ** 3;
}

let _dot: THREE.Texture | null = null;
/** Round, softly anti-aliased point sprite (points were drawn as hard squares). */
export function dotSprite() {
  if (_dot) return _dot;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.42, "rgba(255,255,255,0.95)");
  grd.addColorStop(0.62, "rgba(255,255,255,0.35)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  _dot = new THREE.CanvasTexture(c);
  _dot.colorSpace = THREE.SRGBColorSpace;
  return _dot;
}

/** Straight line a→b split into n pieces with ascending draw order (so draw-in grows along it). */
export function lineSegs(a: [number, number, number], b: [number, number, number], n = 24, o0 = 0, o1 = 1) {
  const pos: number[] = [];
  const ord: number[] = [];
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    pos.push(a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0, a[2] + (b[2] - a[2]) * t0, a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1, a[2] + (b[2] - a[2]) * t1);
    ord.push(o0 + (o1 - o0) * t1);
  }
  return { pos, ord };
}
