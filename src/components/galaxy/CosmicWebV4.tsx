import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CELESTIAL_RADIUS, CIVILIZATIONS, VOYAGE_PATH } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { sceneFocus } from "@/lib/scene-focus";
import { SHOW_ENTER_AT } from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { qualityTier } from "./geometry";
import { buildWeb } from "./webGen";

/**
 * 宇宙脉络 v4 renderer (kept for A/B: dev-only ?web=v4). Four GPU layers, one draw call each:
 *   filaments  instanced screen-space ribbons: AA core + gaussian halo, width ∝ density,
 *              colour temperature ∝ density, depth fog + near fade, flowing light specks,
 *              slow breathing, growth front, arrival highlight (aurora), edge dissolve.
 *   dust       galaxies strewn along filaments (points), clustered at knots.
 *   knots      cluster glows at branch points.
 *   haze       soft camera-facing gas sheets around knots / dense primaries.
 * Shared uniforms drive the choreography: uGrow (reveal wave from Earth), uHiTag/uHi
 * (filaments tied to the civilization you arrived at light up), uEdge (at 宇宙边缘 the web
 * thins and dissolves from the rim inward).
 */

const COMMON = /* glsl */ `
  uniform float uTime;
  uniform float uGrow;
  uniform float uGrowOn;
  uniform float uEdge;
  uniform float uDim;
  uniform float uR;
  float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
  vec3 temperature(float d) {
    vec3 cold = vec3(0.10, 0.20, 0.38);
    vec3 mid = vec3(0.36, 0.66, 0.80);
    vec3 hot = vec3(0.98, 0.88, 0.70);
    return d < 0.55 ? mix(cold, mid, d / 0.55) : mix(mid, hot, (d - 0.55) / 0.45);
  }
  float grownAt(float g) { return 1.0 - smoothstep(uGrow - 6.0, uGrow, g); }
  float frontAt(float g) { return exp(-pow((g - uGrow + 1.5) / 3.4, 2.0)) * uGrowOn; }
  float fogAt(float depth) { return clamp(exp(-max(0.0, depth - 55.0) / 95.0), 0.1, 1.0); }
  float edgeAt(float r, float seed) {
    float rim = smoothstep(0.18, 0.92, r / uR);
    float keep = step(uEdge * (0.25 + 0.75 * rim), hash11(seed * 917.0 + floor(r * 0.35) * 13.0) * 0.98 + 0.01);
    return mix(1.0, keep * (1.0 - 0.55 * uEdge * rim), clamp(uEdge * 1.6, 0.0, 1.0));
  }
`;

const FIL_VERT = /* glsl */ `
  attribute vec3 iA;
  attribute vec3 iB;
  attribute vec2 iG;
  attribute float iDens;
  attribute vec2 iTag;
  attribute float iSeed;
  attribute float iKind;
  uniform vec2 uRes;
  uniform float uNear;
  uniform float uPx;
  uniform float uHiTag;
  uniform float uHi;
  uniform float uEdge;
  varying float vSide;
  varying float vG;
  varying float vDepth;
  varying float vDens;
  varying float vSeed;
  varying float vHi;
  varying float vHalf;
  varying float vCore;
  varying float vR;
  varying float vKind;
  varying float vArc;
  uniform float uR;
  uniform vec3 uFocusP;
  varying float vFoc;
  void main() {
    // at the edge of the universe, rim fragments loosen and drift outward as they dissolve
    float loose = uEdge * (0.4 + 0.6 * fract(iSeed * 53.7));
    vec3 pA = iA * (1.0 + loose * 0.07 * smoothstep(0.35, 1.0, length(iA) / uR));
    vec3 pB = iB * (1.0 + loose * 0.07 * smoothstep(0.35, 1.0, length(iB) / uR));
    vec4 a = modelViewMatrix * vec4(pA, 1.0);
    vec4 b = modelViewMatrix * vec4(pB, 1.0);
    float lim = -uNear * 1.05;
    vSide = position.y;
    vDens = iDens;
    vSeed = iSeed;
    vKind = iKind;
    vHi = (abs(iTag.x - uHiTag) < 0.5 || abs(iTag.y - uHiTag) < 0.5) ? 1.0 : 0.0;
    if (a.z > lim && b.z > lim) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
    float gA = iG.x, gB = iG.y;
    if (a.z > lim) { float t = (lim - a.z) / (b.z - a.z); a = mix(a, b, t); gA = mix(gA, gB, t); }
    else if (b.z > lim) { float t = (lim - b.z) / (a.z - b.z); b = mix(b, a, t); gB = mix(gB, gA, t); }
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
    float depth = -(isB ? b.z : a.z);
    // world-space half width → pixels, clamped so far strands stay hairlines and near ones never bloat
    float proj = uRes.y * 0.5 * projectionMatrix[1][1];
    float wHalf = (0.010 + 0.05 * iDens * iDens) * (1.0 - 0.6 * uEdge);
    float lit = vHi * uHi;
    float core = clamp(wHalf * proj / max(depth, 0.1), 0.32 * uPx, 1.35 * uPx) * (1.0 + 0.35 * lit);
    float halfQ = core * 4.6 + 2.2 * uPx;
    // extend along the segment a little so pieces overlap without seams
    c.xy += (nrm * position.y * halfQ + dir * (position.x - 0.5) * 1.0) / h * c.w;
    gl_Position = c;
    vG = isB ? gB : gA;
    vDepth = depth;
    vHalf = halfQ;
    vCore = core;
    vec3 wp = isB ? iB : iA;
    vR = length(wp);
    vec3 fd = wp - uFocusP;
    vFoc = exp(-dot(fd, fd) / 260.0);
    vArc = dot(wp, vec3(0.37, 0.53, 0.29)) + (isB ? 0.9 : 0.0);
  }
`;

const FIL_FRAG = /* glsl */ `
  ${COMMON}
  uniform float uHi;
  uniform float uFocus;
  uniform float uNearEnd;
  uniform float uPx;
  uniform vec3 uAurora;
  uniform vec3 uEmber;
  varying float vSide;
  varying float vG;
  varying float vDepth;
  varying float vDens;
  varying float vSeed;
  varying float vHi;
  varying float vHalf;
  varying float vCore;
  varying float vR;
  varying float vKind;
  varying float vArc;
  varying float vFoc;
  void main() {
    float d = abs(vSide) * vHalf;
    float core = 1.0 - smoothstep(vCore - 0.55, vCore + 0.55, d);
    float halo = exp(-(d * d) / (vCore * vCore * 5.0 + 1.6 * uPx * uPx));
    float grown = grownAt(vG);
    float front = frontAt(vG);
    float near = mix(smoothstep(5.0, uNearEnd, vDepth), smoothstep(5.0, 24.0, vDepth), vHi * uHi);
    float fog = fogAt(vDepth);
    float edge = edgeAt(vR, vSeed);
    float breathe = 0.88 + 0.12 * sin(uTime * 0.31 + vSeed * 6.283);
    // flowing specks: travel along the growth parameter (outward / toward the civilization)
    float hi = vHi * uHi;
    float speed = 0.9 + vSeed * 0.8 + hi * 2.4;
    float ph = fract(vG / (5.5 + vSeed * 4.0) - uTime * speed / 6.0 + vSeed * 7.0);
    float speck = exp(-pow((ph - 0.5) / (0.03 + hi * 0.02), 2.0)) * (0.2 + vDens * 0.5);
    vec3 base = temperature(vDens);
    // the last light at the rim cools to ember as the web lets go
    base = mix(base, uEmber * 0.8, uEdge * smoothstep(0.45, 0.95, vR / uR) * 0.6);
    float route = step(0.5, vKind) * step(vKind, 2.5);
    base = mix(base, mix(base, uEmber * 0.75, 0.35), route);
    float d2 = vDens * vDens;
    // the core of the web (where every primary leaves the centre) would add up to white: thin it
    float hub = mix(0.55, 1.0, smoothstep(2.0, 16.0, vR));
    // civilization strands are quiet until their civilization is the one you are at
    float tie = (vKind > 0.5 ? mix(0.55, 1.0, hi) : 1.0) * mix(1.0, mix(0.06 + 0.2 * vFoc, 1.0, vHi), uFocus);
    float w = (core * (0.06 + 0.42 * d2) + halo * (0.016 + 0.13 * d2)) * hub * tie;
    vec3 col = base * w * breathe;
    col += base * speck * (core * 0.7 + halo * 0.15) * (0.4 + hi) * hub;
    col = mix(col, uAurora * (core * 0.8 + halo * 0.24) * (0.8 + speck * 1.1) * (1.0 - 0.35 * uEdge), hi * 0.9);
    col += vec3(1.0, 0.92, 0.78) * front * (core * 1.3 + halo * 0.45) * (0.6 + vDens);
    // the arrival highlight is the one thing focus dimming never swallows
    float vis = grown * near * fog * edge * mix(uDim, max(uDim, 0.9), hi);
    gl_FragColor = vec4(col * vis, 1.0);
  }
`;

const DUST_VERT = /* glsl */ `
  attribute vec4 aAttr; // size, dens, grow, seed
  uniform float uPx;
  uniform float uPointMax;
  uniform float uKnot;
  uniform float uRes;
  uniform vec3 uFocusP;
  varying float vFoc;
  varying float vDens;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDens = aAttr.y;
    vG = aAttr.z;
    vSeed = aAttr.w;
    vDepth = -mv.z;
    vR = length(position);
    vec3 fd = position - uFocusP;
    vFoc = exp(-dot(fd, fd) / 260.0);
    float proj = uRes * 0.5 * projectionMatrix[1][1];
    float s = aAttr.x * proj / max(vDepth, 0.1);
    gl_PointSize = clamp(s * (uKnot > 0.5 ? 2.6 : 1.0), 1.0 * uPx, uPointMax * uPx);
    gl_Position = projectionMatrix * mv;
  }
`;

const DUST_FRAG = /* glsl */ `
  ${COMMON}
  uniform float uKnot;
  uniform float uHiGlow;
  uniform float uFocus;
  varying float vFoc;
  varying float vDens;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(q, q);
    if (r2 > 1.0) discard;
    float coreK = uKnot > 0.5 ? 26.0 : 9.0;
    float g = exp(-r2 * coreK) + exp(-r2 * 3.2) * (uKnot > 0.5 ? 0.32 : 0.12);
    float tw = 0.8 + 0.2 * sin(uTime * (0.6 + vSeed * 1.4) + vSeed * 40.0);
    float near = smoothstep(2.5, 14.0, vDepth);
    float vis = grownAt(vG) * near * fogAt(vDepth) * edgeAt(vR, vSeed) * uDim;
    float hub = uKnot > 0.5 ? mix(0.35, 1.0, smoothstep(2.0, 14.0, vR)) : 1.0;
    vec3 col = temperature(min(1.0, vDens * 1.1 + 0.08)) * g * tw * hub * (uKnot > 0.5 ? 0.3 : 0.04 + vDens * vDens * 0.32) * mix(1.0, 0.14 + 0.86 * vFoc, uFocus);
    col += vec3(1.0, 0.92, 0.78) * frontAt(vG) * g * 0.35;
    gl_FragColor = vec4(col * vis, 1.0);
  }
`;

const HAZE_VERT = /* glsl */ `
  attribute vec4 aAttr; // scale, dens, grow, alpha
  varying vec2 vUv;
  varying float vDens;
  varying float vG;
  varying float vA;
  varying float vDepth;
  varying float vR;
  varying float vScale;
  attribute vec3 aPos;
  void main() {
    vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
    mv.xy += position.xy * aAttr.x;
    vUv = position.xy * 2.0;
    vDens = aAttr.y;
    vG = aAttr.z;
    vA = aAttr.w;
    vDepth = -mv.z;
    vR = length(aPos);
    vScale = aAttr.x;
    gl_Position = projectionMatrix * mv;
  }
`;

const HAZE_FRAG = /* glsl */ `
  ${COMMON}
  varying vec2 vUv;
  varying float vDens;
  varying float vG;
  varying float vA;
  varying float vDepth;
  varying float vR;
  varying float vScale;
  uniform float uFocus;
  void main() {
    float r2 = dot(vUv, vUv);
    if (r2 > 1.0) discard;
    float g = exp(-r2 * 3.4) * (1.0 - r2);
    float near = smoothstep(vScale * 0.6, vScale * 2.4, vDepth);
    float breathe = 0.85 + 0.15 * sin(uTime * 0.21 + vR * 0.3);
    float vis = grownAt(vG) * near * fogAt(vDepth) * (1.0 - uEdge * smoothstep(0.1, 0.8, vR / uR)) * uDim;
    vec3 col = temperature(vDens * 0.85) * g * vA * breathe * 0.6 * (1.0 - 0.6 * uFocus);
    gl_FragColor = vec4(col * vis, 1.0);
  }
`;

const LAST = VOYAGE_PATH[VOYAGE_PATH.length - 1];
const IDX: Record<string, number> = Object.fromEntries(CIVILIZATIONS.map((c, i) => [c.id, i]));

/** Shared choreography state, read by every layer in useFrame (no React re-renders). */
const choreo = { enteredAt: -1, grow: 0, growOn: 0, hiTag: -10, hi: 0, edge: 0 };

export function CosmicWebV4() {
  const tier = qualityTier() === "low" ? "low" : "high";
  const data = useMemo(() => buildWeb(tier), [tier]);
  const R = CELESTIAL_RADIUS * 0.94;

  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uFocus: { value: 0 },
      uFocusP: { value: new THREE.Vector3() },
      uGrow: { value: 0 },
      uGrowOn: { value: 1 },
      uEdge: { value: 0 },
      uDim: { value: 1 },
      uR: { value: R },
      uPx: { value: 1 },
    }),
    [R],
  );

  const fil = useMemo(() => {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
    g.setIndex([0, 2, 1, 2, 3, 1]);
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(data.segA, 3));
    g.setAttribute("iB", new THREE.InstancedBufferAttribute(data.segB, 3));
    g.setAttribute("iG", new THREE.InstancedBufferAttribute(data.segGrow, 2));
    g.setAttribute("iDens", new THREE.InstancedBufferAttribute(data.segDens, 1));
    g.setAttribute("iTag", new THREE.InstancedBufferAttribute(data.segTag, 2));
    g.setAttribute("iSeed", new THREE.InstancedBufferAttribute(data.segSeed, 1));
    g.setAttribute("iKind", new THREE.InstancedBufferAttribute(data.segKind, 1));
    g.instanceCount = data.segCount;
    const m = new THREE.ShaderMaterial({
      vertexShader: FIL_VERT,
      fragmentShader: FIL_FRAG,
      uniforms: {
        ...shared,
        uDim: { value: 1 },
        uRes: { value: new THREE.Vector2(1920, 1080) },
        uNear: { value: 0.1 },
        uHiTag: { value: -10 },
        uHi: { value: 0 },
        uNearEnd: { value: 26 },
        uAurora: { value: new THREE.Color("#8fe3cf") },
        uEmber: { value: new THREE.Color("#e2a463") },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    return { g, m };
  }, [data, shared]);

  const points = useMemo(() => {
    const mk = (pos: Float32Array, attr: Float32Array, knot: boolean) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("aAttr", new THREE.BufferAttribute(attr, 4));
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), CELESTIAL_RADIUS);
      const m = new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        uniforms: { ...shared, uDim: { value: 1 }, uKnot: { value: knot ? 1 : 0 }, uPointMax: { value: knot ? 22 : 5 }, uRes: { value: 1080 }, uHiGlow: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      });
      return { g, m };
    };
    return { dust: mk(data.dustPos, data.dustAttr, false), knots: mk(data.knotPos, data.knotAttr, true) };
  }, [data, shared]);

  const haze = useMemo(() => {
    const base = new THREE.PlaneGeometry(1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    g.setAttribute("position", base.attributes.position!);
    g.setAttribute("aPos", new THREE.InstancedBufferAttribute(data.hazePos, 3));
    g.setAttribute("aAttr", new THREE.InstancedBufferAttribute(data.hazeAttr, 4));
    g.instanceCount = data.hazeCount;
    base.dispose();
    const m = new THREE.ShaderMaterial({
      vertexShader: HAZE_VERT,
      fragmentShader: HAZE_FRAG,
      uniforms: { ...shared, uDim: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    return { g, m };
  }, [data, shared]);

  useEffect(
    () => () => {
      fil.g.dispose();
      fil.m.dispose();
      points.dust.g.dispose();
      points.dust.m.dispose();
      points.knots.g.dispose();
      points.knots.m.dispose();
      haze.g.dispose();
      haze.m.dispose();
    },
    [fil, points, haze],
  );

  const group = useRef<THREE.Group>(null);

  useFrame((state, dtRaw) => {
    const dt = Math.min(0.1, dtRaw);
    const t = state.clock.elapsedTime;
    const show = useShow.getState();
    const nav = useNav.getState();
    const cinema = show.mode === "cinema";
    const dpr = state.viewport.dpr;
    const W = state.size.width * dpr;
    const H = state.size.height * dpr;
    const px = Math.max(1, H / 1080);

    // Reveal: live grows on entering the map; cinema/watch grow on the show's enter beat (seek-safe).
    let grow: number;
    if (cinema) {
      grow = THREE.MathUtils.smoothstep(show.t, SHOW_ENTER_AT - 0.6, SHOW_ENTER_AT + 4.2);
    } else {
      const entered = nav.phase !== "boot" || document.documentElement.dataset.enterMap === "1";
      if (!entered) choreo.enteredAt = -1;
      else if (choreo.enteredAt < 0) choreo.enteredAt = t;
      const u = choreo.enteredAt < 0 ? 0 : Math.min(1, (t - choreo.enteredAt - 0.35) / 6.2);
      // ease-in-out with a long tail: the first threads leave Earth slowly, then the web floods outward
      grow = u <= 0 ? 0 : u * u * (3 - 2 * u) * 0.55 + (1 - (1 - u) ** 2) * 0.45;
    }
    choreo.grow = grow;
    choreo.growOn = grow < 1 ? 1 : Math.max(0, choreo.growOn - dt * 0.8);
    if (grow < 1) choreo.growOn = 1;

    // Arrival highlight: filaments tagged with the civilization light up; switch tag only once faded.
    const arrived = nav.phase === "arrived" && nav.selectedId ? IDX[nav.selectedId] : undefined;
    if (arrived !== undefined && arrived !== choreo.hiTag && choreo.hi < 0.05) choreo.hiTag = arrived;
    const target = arrived !== undefined && arrived === choreo.hiTag ? 1 : 0;
    choreo.hi += (target - choreo.hi) * (1 - Math.exp(-dt * (target ? 1.6 : 3.2)));

    // Edge of the universe: the web thins and dissolves from the rim inward.
    const atEdge = !cinema && nav.phase === "arrived" && nav.selectedId === LAST;
    choreo.edge += ((atEdge ? 1 : 0) - choreo.edge) * (1 - Math.exp(-dt * (atEdge ? 0.45 : 1.4)));

    // cinema: the web is backdrop to the console — quiet lines, almost no dust/haze
    const lineVeil = cinema ? 0.32 : 1;
    const softVeil = cinema ? 0.16 : 1;
    const dim = sceneFocus.dim;

    shared.uTime.value = t;
    shared.uGrow.value = grow * (data.maxGrow + 8);
    shared.uGrowOn.value = choreo.growOn;
    shared.uEdge.value = choreo.edge;
    shared.uFocus.value = choreo.hi;
    if (choreo.hiTag >= 0) {
      const c = CIVILIZATIONS[choreo.hiTag];
      if (c) shared.uFocusP.value.set(c.position[0], c.position[1], c.position[2]);
    }
    shared.uPx.value = px;

    const fu = fil.m.uniforms;
    fu.uRes!.value.set(W, H);
    fu.uNear!.value = (state.camera as THREE.PerspectiveCamera).near ?? 0.1;
    fu.uHiTag!.value = choreo.hiTag;
    fu.uHi!.value = choreo.hi;
    // when close to a civilization (or in the console), strands passing the lens recede further
    const nearEnd = cinema ? 48 : 26 + 22 * choreo.hi;
    fu.uNearEnd!.value += (nearEnd - fu.uNearEnd!.value) * 0.08;
    fu.uDim!.value += (dim * lineVeil - fu.uDim!.value) * 0.08;
    for (const m of [points.dust.m, points.knots.m]) {
      m.uniforms.uRes!.value = H;
      m.uniforms.uDim!.value += (dim * softVeil - m.uniforms.uDim!.value) * 0.08;
    }
    haze.m.uniforms.uDim!.value += (dim * softVeil - haze.m.uniforms.uDim!.value) * 0.08;
    // A barely perceptible drift gives the web life without moving the civilizations.
    if (group.current) group.current.rotation.y = Math.sin(t * 0.021) * 0.006;
    if (import.meta.env.DEV && group.current) group.current.visible = !(window as unknown as { __hideWeb?: boolean }).__hideWeb;
  });

  return (
    <group ref={group}>
      <mesh geometry={haze.g} material={haze.m} frustumCulled={false} renderOrder={-2} />
      <mesh geometry={fil.g} material={fil.m} frustumCulled={false} renderOrder={-1} />
      <points geometry={points.dust.g} material={points.dust.m} frustumCulled={false} />
      <points geometry={points.knots.g} material={points.knots.m} frustumCulled={false} />
    </group>
  );
}
