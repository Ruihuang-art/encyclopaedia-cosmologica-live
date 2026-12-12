import * as THREE from "three";
import { mulberry32, CELESTIAL_RADIUS, qualityTier } from "@/lib/civilizations";

export { qualityTier };
export { buildFilamentSplats as buildCosmicWeb, buildFilamentSplats } from "./radialWeb";

export function buildSphereStars(count: number, seed = 3) {
  const rng = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const ice = [0.88, 0.96, 1.0];
  const cyan = [0.55, 0.88, 1.0];
  const teal = [0.4, 0.86, 0.92];
  const white = [1.0, 1.0, 1.0];
  const deep = [0.45, 0.62, 0.86];

  for (let i = 0; i < count; i++) {
    const u = rng();
    const v = rng();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const shell = rng();
    let r: number;
    if (shell < 0.16) r = 6 + rng() * 22;
    else if (shell < 0.62) r = 22 + rng() * (CELESTIAL_RADIUS - 8);
    else if (shell < 0.88) r = CELESTIAL_RADIUS * (0.92 + rng() * 0.18);
    else r = CELESTIAL_RADIUS + 10 + rng() * 140;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const roll = rng();
    let c = ice;
    if (roll > 0.88) c = cyan;
    else if (roll > 0.78) c = teal;
    else if (roll > 0.62) c = white;
    else if (roll > 0.5) c = deep;

    const bright = 0.62 + rng() * 0.5;
    colors[i * 3] = c[0] * bright;
    colors[i * 3 + 1] = c[1] * bright;
    colors[i * 3 + 2] = c[2] * bright;
    sizes[i] = 0.4 + rng() * 1.05 + (r < 28 ? 0.5 : 0) + (shell > 0.88 ? 0.45 : 0);
  }
  return { positions, colors, sizes };
}

export type CosmicWeb = {
  count: number;
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  trunkPositions: Float32Array;
  hairPositions: Float32Array;
};

export function greatCircle(radius: number, count: number, tilt: [number, number, number]) {
  const positions = new Float32Array(count * 3);
  const e = new THREE.Euler(tilt[0], tilt[1], tilt[2]);
  const q = new THREE.Quaternion().setFromEuler(e);
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const th = (i / count) * Math.PI * 2;
    v.set(Math.cos(th) * radius, 0, Math.sin(th) * radius).applyQuaternion(q);
    positions[i * 3] = v.x;
    positions[i * 3 + 1] = v.y;
    positions[i * 3 + 2] = v.z;
  }
  return positions;
}

export function pointsGeometry(
  positions: Float32Array,
  colors?: Float32Array,
  sizes?: Float32Array,
) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  if (colors) g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  if (sizes) g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return g;
}

export const SPARK_VERT = /* glsl */ `
  attribute float aSize;
  attribute vec3 color;
  varying vec3 vColor;
  varying float vTw;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform float uTime;
  void main() {
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(0.001, -mvPosition.z);
    // v2: slightly smaller, crisper points; far stars keep a 1px floor so depth reads as density, not blur
    gl_PointSize = aSize * uScale * uPixelRatio * (300.0 / dist);
    gl_PointSize = clamp(gl_PointSize, 0.85 * uPixelRatio, 18.0 * uPixelRatio);
    float h = fract(sin(dot(position.xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float big = smoothstep(2.5, 7.0, gl_PointSize / uPixelRatio);
    vTw = 1.0 - big * 0.32 * (0.5 + 0.5 * sin(uTime * (0.6 + h * 1.6) + h * 40.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const SPARK_FRAG = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  varying float vTw;
  uniform float uDim;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = dot(p, p);
    if (d > 1.0) discard;
    // crisp core + faint halo instead of a soft blob
    float core = exp(-d * 11.0);
    float halo = exp(-d * 2.6) * 0.16;
    float a = (core + halo) * (1.0 - d) * uDim * vTw;
    gl_FragColor = vec4(vColor * uDim * vTw * (0.85 + core * 0.35), a);
  }
`;

export function sparkMaterial(scale = 1) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    uniforms: {
      uPixelRatio: {
        value: Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio, 2),
      },
      uScale: { value: scale },
      uDim: { value: 1 },
      uTime: { value: 0 },
    },
    vertexShader: SPARK_VERT,
    fragmentShader: SPARK_FRAG,
  });
}
