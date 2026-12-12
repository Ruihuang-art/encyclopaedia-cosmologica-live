import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CELESTIAL_RADIUS, CIVILIZATIONS, VOYAGE_PATH } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { routeFocus, updateRouteFocus } from "@/lib/route-focus";
import { sceneFocus } from "@/lib/scene-focus";
import { SHOW_ENTER_AT } from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { qualityTier } from "./geometry";
import { buildNeural } from "./neuralGen";

/**
 * 宇宙脉络 v5.3 — "galactic river" neural renderer with a nebula colour field (v5.3: every cluster mixes
 * interleaved hue families from a 3D noise field — Cas A style — with hot white-gold cores, deep crimson /
 * magenta shells, teal / indigo far field, dark cavities, iridescent thin filaments, coloured sparks and
 * dark occluding tendrils drawn by a darkening pass). Four instanced/point layers, one draw call each:
 *   strands  screen-space ribbons for dendrites, axons, arbors and civilization ties. Every filament is a
 *            miniature Milky Way: a thin luminous spine inside a soft band whose colour runs from a warm
 *            pale-gold / rose-white core through the cluster hue (+ v5.1 secondary accents) to cool
 *            blue / violet / indigo / teal edges; strand-anchored star dust (dense at the core, sparse
 *            at the edges, twinkling), noise-driven dark dust lanes along the thick rivers, depth tint
 *            (far = cooler, dimmer). Thick inter-ganglion axons are the full rivers; dendrites, arbors and
 *            ties are lighter dusty threads. Impulses brighten the star dust as they pass. Growth front,
 *            arrival highlight, route focus and edge dissolve as in v5.
 *   somas    galactic cores: white-gold nucleus, warm bulge, tilted dusty disc (faint arms on large
 *            ones), cool hazy halo with sparkles; flash when reached.
 *   dust     faint glial specks around ganglia and along axons.
 *   haze     soft coloured gas around ganglia / main axons (high tier only).
 * Choreography uniforms are the same as v4 (uGrow, uHiTag/uHi, uEdge, uDim, cinema veil).
 * Quality: the low tier (phones) builds ~1/5 of the strands, narrower rivers, one star layer, no lanes, no haze.
 */

const COMMON = /* glsl */ `
  uniform float uTime;
  uniform float uGrow;
  uniform float uGrowOn;
  uniform float uEdge;
  uniform float uDim;
  uniform float uR;
  uniform float uGP;
  uniform float uScrH;
  // secondary colour layer (ids match neuralGen ACCENT table)
  vec3 accC(float id) {
    if (id < 0.5) return vec3(0.78, 0.88, 1.00);  // pale blue-white
    if (id < 1.5) return vec3(0.22, 0.86, 0.62);  // teal-green
    if (id < 2.5) return vec3(0.56, 0.42, 1.00);  // violet
    if (id < 3.5) return vec3(0.95, 0.36, 0.78);  // magenta
    if (id < 4.5) return vec3(0.34, 0.32, 0.96);  // indigo
    if (id < 5.5) return vec3(1.00, 0.56, 0.68);  // rose
    if (id < 6.5) return vec3(1.00, 0.50, 0.38);  // coral
    if (id < 7.5) return vec3(1.00, 0.83, 0.46);  // pale gold
    if (id < 8.5) return vec3(0.10, 0.18, 0.50);  // deep blue (nebula)
    if (id < 9.5) return vec3(0.22, 0.15, 0.52);  // indigo (nebula)
    if (id < 10.5) return vec3(0.46, 0.17, 0.32); // dusky rose (nebula)
    return vec3(0.06, 0.32, 0.34);                // teal (nebula)
  }
  float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
  vec4 hash42(vec2 p) {
    vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
    p4 += dot(p4, p4.wzxy + 33.33);
    return fract((p4.xxyz + p4.yzzw) * p4.zywx);
  }
  float vnoise(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i), hash11(i + 1.0), f); }
  // v5.3 nebula palette, sampled from the Cas A / nebula references and luminance-balanced so no family
  // dominates additively: cyan, blue, violet, magenta, crimson, red-orange, gold, yellow-green, teal (cyclic)
  vec3 nebC(float i) {
    if (i < 0.5) return vec3(0.00, 0.72, 1.00) * 0.8;   // cyan
    if (i < 1.5) return vec3(0.08, 0.30, 1.00) * 1.1;   // cobalt
    if (i < 2.5) return vec3(0.42, 0.10, 1.00) * 1.12;  // violet
    if (i < 3.5) return vec3(0.92, 0.10, 0.52) * 0.95;  // magenta (toned: it was dominant)
    if (i < 4.5) return vec3(0.95, 0.05, 0.16) * 1.14;  // crimson
    if (i < 5.5) return vec3(1.00, 0.32, 0.04) * 0.95;  // red-orange
    if (i < 6.5) return vec3(1.00, 0.72, 0.08) * 0.92;  // gold
    if (i < 7.5) return vec3(0.58, 0.95, 0.12) * 0.86;  // yellow-green
    return vec3(0.00, 0.84, 0.62) * 0.92;               // teal
  }
  // saturation lift + soft toe (deep blacks, saturated mids, highlights untouched)
  vec3 deepen(vec3 c, float k) {
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = max(mix(vec3(l), c, k), 0.0);
    float m = max(c.r, max(c.g, c.b));
    c *= m / (m + 0.014);
    // shoulder: bright saturated rivers roll off and pale a little, like overexposed nebula gas
    float hk = smoothstep(0.3, 1.1, m);
    c = mix(c, mix(vec3(l), c, 0.72) * 1.05, hk * 0.55);
    return c / (1.0 + 0.55 * max(m - 0.35, 0.0));
  }
  vec3 cyc(float t) {
    t = fract(t) * 9.0;
    float i = floor(t);
    float f = t - i;
    f = f * f * (3.0 - 2.0 * f);
    return mix(nebC(i), nebC(mod(i + 1.0, 9.0)), f);
  }
  // colour of a field sample (x = palette position, y = complementary share), hot core / deep shell / far field
  vec3 nebHue(vec2 fp, float shell, float sd) {
    vec3 c = mix(cyc(fp.x), cyc(fp.x + 0.45), fp.y);
    float sh = smoothstep(0.85, 1.2, shell) * (1.0 - smoothstep(1.45, 2.1, shell));
    c = mix(c, mix(vec3(0.72, 0.12, 0.08), vec3(0.66, 0.22, 0.06), hash11(sd * 13.0)), sh * 0.16);
    c = mix(c, mix(vec3(0.10, 0.34, 0.42), vec3(0.22, 0.20, 0.62), hash11(sd * 29.0)), smoothstep(1.5, 2.8, shell) * 0.58);
    return c;
  }
  // galactic-river palette: warm core (pale gold <-> rose-white) and cool edge (blue / violet / indigo / teal)
  vec3 warmC(float s) { return mix(vec3(1.00, 0.88, 0.70), vec3(1.00, 0.80, 0.86), hash11(s * 91.0)); }
  vec3 coolC(float s) {
    float h = hash11(s * 57.0);
    if (h < 0.25) return vec3(0.36, 0.56, 1.00);
    if (h < 0.5) return vec3(0.56, 0.40, 1.00);
    if (h < 0.75) return vec3(0.30, 0.28, 0.92);
    return vec3(0.14, 0.70, 0.74);
  }
  vec3 pal(float h) {
    h = clamp(h, 0.0, 1.0);
    vec3 c0 = vec3(0.30, 0.84, 1.00); // signal cyan
    vec3 c1 = vec3(0.08, 0.60, 0.64); // deep teal
    vec3 c2 = vec3(0.47, 0.36, 1.00); // violet
    vec3 c3 = vec3(0.92, 0.32, 0.80); // magenta
    vec3 c4 = vec3(1.00, 0.62, 0.26); // amber
    if (h < 0.25) return mix(c0, c1, h / 0.25);
    if (h < 0.5) return mix(c1, c2, (h - 0.25) / 0.25);
    if (h < 0.72) return mix(c2, c3, (h - 0.5) / 0.22);
    return mix(c3, c4, clamp((h - 0.72) / 0.2, 0.0, 1.0));
  }
  const vec3 INDIGO = vec3(0.20, 0.17, 0.58);
  // chromatic depth: far = cooler / indigo and dimmer, near = a touch warmer and brighter
  vec3 depthTint(vec3 c, float depth) {
    vec3 far = mix(c, mix(INDIGO, vec3(0.06, 0.30, 0.38), 0.4) * (0.35 + 0.65 * dot(c, vec3(0.33))), smoothstep(80.0, 210.0, depth) * 0.3);
    float nearK = 1.0 - smoothstep(14.0, 55.0, depth);
    return mix(far, far * vec3(1.10, 1.02, 0.92) * 1.12, nearK * 0.6);
  }
  vec3 layered(float hue, float id, float amt) { return id < -0.5 ? pal(hue) : mix(pal(hue), accC(id), clamp(amt, 0.0, 1.0) * 0.9); }
  float grownAt(float g) { return 1.0 - smoothstep(uGrow - 6.0, uGrow, g); }
  float frontAt(float g) { return exp(-pow((g - uGrow + 1.5) / 3.4, 2.0)) * uGrowOn; }
  float fogAt(float depth) { return clamp(exp(-max(0.0, depth - 60.0) / 110.0), 0.14, 1.0); }
  float edgeAt(float r, float seed) {
    float rim = smoothstep(0.18, 0.92, r / uR);
    float keep = step(uEdge * (0.25 + 0.75 * rim), hash11(seed * 917.0 + floor(r * 0.35) * 13.0) * 0.98 + 0.01);
    return mix(1.0, keep * (1.0 - 0.55 * uEdge * rim), clamp(uEdge * 1.6, 0.0, 1.0));
  }
  // impulse at a point whose arrival time is tArr on a cycle of length per: comet head + short tail
  float impulse(float tArr, float per, float tail) {
    if (tArr < -50.0 || per <= 0.0) return 0.0;
    float x = mod(uTime - tArr, per);
    return exp(-x / tail) + exp(-(per - x) / 0.02);
  }
`;

/** v5.3 vertex-side hue field (self-contained names): large 3D noise patches of interleaved hue families
 *  inside every cluster (Cas A style), complementary patches, per-strand interleave, dark cavities */
const FIELD = /* glsl */ `
  float fh3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float fn3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(fh3(i), fh3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(fh3(i + vec3(0.0, 1.0, 0.0)), fh3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
               mix(mix(fh3(i + vec3(0.0, 0.0, 1.0)), fh3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(fh3(i + vec3(0.0, 1.0, 1.0)), fh3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
  }
  float fbm3(vec3 p) { return 0.62 * fn3(p) + 0.38 * fn3(p * 2.13 + 7.1); }
  // cluster identity: old ramp hue (cyan .03 / teal .22 / violet .5 / magenta .7 / amber .9) -> cyclic palette position
  float biasOf0(float h);
  float biasOf(float h) { return biasOf0(h) + 0.5 / 9.0; }
  float biasOf0(float h) {
    if (h < 0.25) return mix(0.0, -1.0 / 9.0, h / 0.25);
    if (h < 0.5) return mix(-1.0 / 9.0, 2.0 / 9.0, (h - 0.25) / 0.25);
    if (h < 0.72) return mix(2.0 / 9.0, 3.0 / 9.0, (h - 0.5) / 0.22);
    return mix(3.0 / 9.0, 5.5 / 9.0, clamp((h - 0.72) / 0.2, 0.0, 1.0));
  }
  // packed shell (see neuralGen shellAt): x = radial shell (0 hub .. 1 rim), y = relative height in [-1, 1]
  vec2 shDec(float e) { return vec2(floor(e) / 256.0, fract(e) / 0.98 * 2.0 - 1.0); }
  vec2 nebField(vec3 p, float hue, float seed, float jit, float amp, vec2 sh) {
    // warped strata: the field changes mostly with height and only slowly across x/z, so strands that overlap on
    // screen (front / back of a cluster, camera orbiting the vertical axis) share a hue and the patches stay
    // saturated under additive blending instead of averaging to grey
    vec3 w = vec3(p.x * 0.035, p.y * 0.13 + 2.2 * fn3(p * 0.05 + 1.3), p.z * 0.035);
    float n1 = 0.85 * fn3(w + 3.7) + 0.15 * fn3(p * 0.2 + 9.1);
    float n2 = fn3(vec3(w.x * 1.3, w.y * 1.25, w.z * 1.3) + 17.3);
    float js = fract(sin(seed * 91.7) * 43758.5);
    // coherent patches (additively summed interleaved complements would average to grey at macro scale)
    // three hue bands per cluster by (noise-warped) height relative to its hub — guarantees 3+ families in every
    // ganglion from any orbit view (Cas A: blue + gold + magenta in one remnant); fades out between clusters
    // equal thirds for a ball-distributed cluster (|y| < 0.23 holds a third of the volume); a triad on the ring
    float ry = sh.y + 0.5 * (n1 - 0.5);
    float band = smoothstep(-0.31, -0.15, ry) + smoothstep(0.15, 0.31, ry) - 1.0;
    float inside = 1.0 - smoothstep(1.1, 1.9, sh.x);
    // axons (amp < 1) sweep only half the triad so a long river never runs through the whole ring (no rainbow)
    // v5.5: the mid band (around the hub, where strands are densest) never takes a magenta / rose member
    float b0 = biasOf(hue);
    float rot = abs(fract(b0) - 3.5 / 9.0) < 1.1 / 9.0 ? 1.0 : 0.0;
    float pos = b0 + 0.333 * (band + rot) * inside + 0.333 * rot * (1.0 - inside) * 0.0 + 0.2 * amp * (n1 - 0.5) + (js - 0.5) * 0.03 * jit;
    // v5.4: axons (amp < 1) blend between just two adjacent palette colours (no spectral sweep along a trunk)
    // each axon takes one member of its cluster's triad (by seed), then blends to the adjacent palette colour
    if (amp < 0.9) {
      float mem = floor(js * 3.0) - 1.0;
      float p0 = fract(biasOf(hue) + 0.333 * mem);
      // v5.5: half of the would-be magenta / rose trunks take the next triad colour instead (magenta was dominant)
      if (abs(p0 - 3.5 / 9.0) < 1.0 / 9.0 && fract(js * 7.0) < 0.5) mem = mem > 0.5 ? -1.0 : mem + 1.0;
      pos = biasOf(hue) + 0.333 * mem + (1.0 / 9.0) * clamp(0.5 + 0.5 * band * inside + 0.6 * (n1 - 0.5), 0.0, 1.0);
    }
    float comp = max(smoothstep(0.7, 0.74, n2) * mix(0.35, 1.0, amp), step(0.96, js) * jit);
    return vec2(pos, comp);
  }
  float cavity(vec3 p) { return smoothstep(0.30, 0.52, fbm3(p * 0.19 + 41.0)); }
`;

/** fragment-only helpers */
const FRAG_UTIL = /* glsl */ `
  // keep the bottom HUD strip (route ruler / labels) legible: the web recedes over the lowest ~15 %
  float hudSafe() { return mix(0.45, 1.0, smoothstep(0.02, 0.17, gl_FragCoord.y / uScrH)); }
`;

const STR_VERT = /* glsl */ `
  ${FIELD}
  varying vec2 vFP;
  varying float vShell;
  varying float vCav;
  varying float vSel;
  attribute vec3 iA;
  attribute vec3 iB;
  attribute vec2 iG;
  attribute vec2 iW;
  attribute vec3 iHue; // hue A, hue B, strand seed
  attribute vec4 iT;
  attribute vec4 iMisc;
  attribute vec2 iTag;
  attribute vec3 iAcc;
  attribute vec4 iL; // arc length A, B; shell A, B
  attribute vec3 iP;
  attribute vec3 iN;
  varying vec2 vAcc;
  varying float vArc;
  varying float vPxU;
  varying float vRivK;
  uniform vec2 uRes;
  uniform float uNear;
  uniform float uPx;
  uniform float uHiTag;
  uniform float uHi;
  uniform float uEdge;
  uniform float uR;
  uniform vec3 uFocusP;
  uniform vec2 uActTag;
  uniform vec2 uNextTag;
  varying float vRoute;
  varying float vSide;
  varying float vG;
  varying float vDepth;
  varying float vSeed;
  varying float vHi;
  varying float vHalf;
  varying float vCore;
  varying float vThin;
  varying float vR;
  varying float vHue;
  varying vec2 vTg;
  varying vec4 vMisc;
  varying float vFoc;
  varying float vU;
  void main() {
    float loose = uEdge * (0.4 + 0.6 * fract(iHue.z * 53.7));
    vec3 pA = iA * (1.0 + loose * 0.07 * smoothstep(0.35, 1.0, length(iA) / uR));
    vec3 pB = iB * (1.0 + loose * 0.07 * smoothstep(0.35, 1.0, length(iB) / uR));
    vec4 a = modelViewMatrix * vec4(pA, 1.0);
    vec4 b = modelViewMatrix * vec4(pB, 1.0);
    float lim = -uNear * 1.05;
    vSide = position.y;
    vSeed = iHue.z;
    vMisc = iMisc;
    vHi = (abs(iTag.x - uHiTag) < 0.5 || abs(iTag.y - uHiTag) < 0.5) ? 1.0 : 0.0;
    // jump focus weight: voyage braids of the active leg keep full strength, the next leg a little,
    // other braids, catalogue links and civilization tributaries drop to ~12–15 %
    float kd = iMisc.w;
    bool isAct = (abs(iTag.x - uActTag.x) < 0.5 && abs(iTag.y - uActTag.y) < 0.5) || (abs(iTag.x - uActTag.y) < 0.5 && abs(iTag.y - uActTag.x) < 0.5);
    bool isNext = (abs(iTag.x - uNextTag.x) < 0.5 && abs(iTag.y - uNextTag.y) < 0.5) || (abs(iTag.x - uNextTag.y) < 0.5 && abs(iTag.y - uNextTag.x) < 0.5);
    vRoute = kd > 0.5 && kd < 1.5 ? (isAct ? 1.0 : (isNext ? 0.4 : 0.14)) : (kd > 1.5 && kd < 3.5 ? 0.13 : 1.0);
    // ~14 % of dendrites / arbors become dark occluding tendrils (drawn by the DARK pass, glow suppressed)
    vSel = (kd < 0.5 || kd > 4.5) && fract(sin(iHue.z * 71.3) * 43758.5) < 0.14 && min(iL.z, iL.w) < 256.0 ? 1.0 : 0.0;
#ifdef DARK
    if (vSel < 0.5) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
#endif
    if (a.z > lim && b.z > lim) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
    float fA = 0.0, fB = 1.0;
    if (a.z > lim) { float t = (lim - a.z) / (b.z - a.z); a = mix(a, b, t); fA = t; }
    else if (b.z > lim) { float t = (lim - b.z) / (a.z - b.z); b = mix(b, a, t); fB = 1.0 - t; }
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
    // mitred join with the neighbouring segment (same vertex on both sides of a joint, so wide rivers
    // stay seamless on bends); falls back to the plain normal at strand ends / behind the camera
    vec3 pO = isB ? iN : iP;
    vec4 o = modelViewMatrix * vec4(pO * (1.0 + loose * 0.07 * smoothstep(0.35, 1.0, length(pO) / uR)), 1.0);
    vec2 jn = nrm;
    float jl = 1.0;
    if (o.z < lim && fA == 0.0 && fB == 1.0) {
      vec4 co = projectionMatrix * o;
      vec2 so = co.xy / co.w * h;
      vec2 od = isB ? so - sb : sa - so;
      float ol = length(od);
      if (ol > 1e-3) {
        vec2 t = normalize(dir + od / ol);
        vec2 mn = vec2(-t.y, t.x);
        float cs = dot(mn, nrm);
        if (cs > 0.5) { jn = mn; jl = 1.0 / cs; }
      }
    }
    float f = isB ? fB : fA;
    vec4 c = isB ? cb : ca;
    float depth = -(isB ? b.z : a.z);
    float proj = uRes.y * 0.5 * projectionMatrix[1][1];
    float lit = vHi * uHi;
    float wW = mix(iW.x, iW.y, f) * (1.0 - 0.6 * uEdge) * (1.0 + 0.2 * lit);
    float raw = wW * proj / max(depth, 0.1);
    float core = clamp(raw, 0.42 * uPx, 2.1 * uPx);
    // sub-pixel strands fade instead of staying fat: this is what makes the taper read at a distance
    vThin = clamp(raw / (0.42 * uPx), 0.1, 1.0);
    // galactic river width: thick inter-ganglion axons are the widest, dendrites / arbors / ties lighter
    float isAx = kd > 3.5 && kd < 4.5 ? 1.0 : 0.0;
    float rivMul = isAx > 0.5 ? 15.0 : (kd < 0.5 ? 3.2 : (kd > 4.5 ? 3.0 : 2.6));
    float rivMax = isAx > 0.5 ? 38.0 : (kd < 0.5 ? 10.0 : (kd > 4.5 ? 7.0 : 6.0));
    vRivK = isAx > 0.5 ? 1.0 : (kd < 0.5 ? 0.45 : (kd > 4.5 ? 0.35 : 0.3));
#ifdef LOW
    rivMul *= 0.55;
    rivMax *= 0.5;
#endif
    float rivPx = min(wW * rivMul * proj / max(depth, 0.1), rivMax * uPx);
    float halfQ = max(core * 2.6 + 1.7 * uPx, rivPx);
#ifdef DARK
    halfQ = max(halfQ * 2.6, 4.5 * uPx);
#endif
    vPxU = proj / max(depth, 0.1);
    c.xy += (jn * jl * position.y * halfQ) / h * c.w;
    gl_Position = c;
    vG = mix(iG.x, iG.y, f);
    vHue = mix(iHue.x, iHue.y, f);
    vAcc = vec2(iAcc.x, mix(iAcc.y, iAcc.z, f));
    vTg = vec2(mix(iT.x, iT.y, f), mix(iT.z, iT.w, f));
    vU = f;
    vArc = mix(iL.x, iL.y, f);
    vDepth = depth;
    vHalf = halfQ;
    vCore = core;
    vec3 wp = mix(iA, iB, f);
    vR = length(wp);
    vec2 sh = mix(shDec(iL.z), shDec(iL.w), f);
    vShell = sh.x;
    // axons are calmer connectors (no rainbow along a long river); dendrites / arbors carry the full field
    vFP = nebField(wp, vHue, iHue.z, 1.0, kd > 3.5 && kd < 4.5 ? 0.45 : 1.0, sh);
    vCav = cavity(wp);
    vec3 fd = wp - uFocusP;
    vFoc = exp(-dot(fd, fd) / 300.0);
  }
`;

const STR_FRAG = /* glsl */ `
  ${COMMON}
  ${FRAG_UTIL}
  uniform float uHi;
  uniform float uFocus;
  uniform float uNearEnd;
  uniform float uPx;
  uniform float uPulse;
  uniform vec3 uAurora;
  uniform vec3 uEmber;
  uniform float uRF;
  varying vec2 vAcc;
  varying float vArc;
  varying float vPxU;
  varying float vRivK;
  varying float vRoute;
  varying float vSide;
  varying float vG;
  varying float vDepth;
  varying float vSeed;
  varying float vHi;
  varying float vHalf;
  varying float vCore;
  varying float vThin;
  varying float vR;
  varying float vHue;
  varying vec2 vTg;
  varying vec4 vMisc;
  varying float vFoc;
  varying float vU;
  varying vec2 vFP;
  varying float vShell;
  varying float vCav;
  varying float vSel;
  // one layer of strand-anchored star dust: cells of cl (world) along x nx across the ribbon, one star per
  // kept cell (more likely near the core), sized in pixels so it stays a crisp point; collapses into an even
  // shimmer when the cells get smaller than ~2 px (far / thin strands)
  vec3 stars(float a, float x, float cl, float nx, float sd, float clump, vec3 tint) {
    vec2 cc = vec2(a / cl, (x * 0.5 + 0.5) * nx);
    vec2 id = floor(cc);
    vec2 f = cc - id;
    vec4 h = hash42(id + vec2(sd * 131.0, sd * 17.0 + nx * 7.0));
    float xc = (id.y + 0.5) / nx * 2.0 - 1.0;
    float pk = clamp((0.08 + 0.8 * exp(-xc * xc * 3.0)) * clump, 0.0, 0.95);
    float keep = step(h.x, pk);
    vec2 cellPx = vec2(cl * vPxU, 2.0 * vHalf / nx);
    vec2 dp = (f - (0.22 + 0.56 * h.yz)) * cellPx;
    float r = (0.5 + 0.6 * h.w) * uPx;
    float b = 0.35 + 2.1 * h.w * h.w * h.w;
    float tw = 0.5 + 0.5 * sin(uTime * (1.1 + 3.6 * h.y) + h.z * 60.0);
    float res = smoothstep(1.4, 3.4, min(cellPx.x, cellPx.y) / uPx);
    // coloured sparks among the dust: pink, cyan, amber; the rest pale with a little of the river's colour
    float pick = fract(h.x * 7.13 + h.w * 3.1);
    vec3 sc = pick < 0.14 ? vec3(1.0, 0.36, 0.70) * 1.25 : (pick < 0.27 ? vec3(0.32, 0.86, 1.0) * 1.2 : (pick < 0.38 ? vec3(1.0, 0.62, 0.20) * 1.25 : mix(vec3(1.0, 0.97, 0.92), tint * 1.25, 0.7)));
    return sc * (keep * b * (0.45 + 0.55 * tw) * exp(-dot(dp, dp) / (r * r)) * res) + tint * ((1.0 - res) * 0.16 * pk);
  }
  void main() {
    float dens = vMisc.x;
    float per = vMisc.y;
    float tree = vMisc.z;
    float kind = vMisc.w;
    float x = vSide;
    float ax = abs(x);
    float d = ax * vHalf;
    float core = 1.0 - smoothstep(vCore - 0.5, vCore + 0.5, d);
    float halo = exp(-(d * d) / (vCore * vCore * 2.4 + 1.3 * uPx * uPx));
    float hi = vHi * uHi;
    float near = mix(smoothstep(4.0, uNearEnd, vDepth), smoothstep(4.0, 22.0, vDepth), hi);
    float vis = grownAt(vG) * near * fogAt(vDepth) * edgeAt(vR, vSeed);
    if (vis < 0.002) discard;
#ifdef DARK
    // dark occluding tendril: a ragged, fibrous silhouette that eats the glow behind it
    float dk = exp(-x * x * 2.0) * (1.0 - smoothstep(0.75, 1.0, ax));
    float rag = 0.55 + 0.45 * vnoise(vArc * 1.7 + vSeed * 9.0);
    gl_FragColor = vec4(0.0, 0.0, 0.0, clamp(dk * rag * 1.0 * vis * uDim * hudSafe() * (1.0 - 0.6 * uRF) * (1.0 - uHi * vHi), 0.0, 0.92));
    return;
#endif
    float breathe = 0.86 + 0.14 * sin(uTime * (0.35 + vSeed * 0.3) + vSeed * 6.283);
    bool tie0 = kind > 0.5 && kind < 3.5;
    float isAxon = kind > 3.5 && kind < 4.5 ? 1.0 : 0.0;
    float hot = 1.0 - smoothstep(0.0, 0.22, vShell);
    // v5.3: Cas A–style hue field (ties keep the route palette); thin filaments drift in hue along their length
    vec2 fp = vFP;
#ifndef LOW
    fp.x += (1.0 - isAxon) * 0.03 * sin(vArc * 0.8 + vSeed * 40.0);
#endif
    vec3 hueC = tie0 ? layered(vHue, vAcc.x, vAcc.y) : nebHue(fp, vShell, vSeed);
    if (!tie0 && vAcc.x > -0.5) hueC = mix(hueC, accC(vAcc.x), clamp(vAcc.y, 0.0, 1.0) * 0.28);
    vec3 base = depthTint(hueC, vDepth);
    base = mix(base, uEmber * 0.85, uEdge * smoothstep(0.45, 0.95, vR / uR) * 0.6);
    bool tie = kind > 0.5 && kind < 3.5;
    // weights per strand family: dendrite synapses, axons, free arbors, civilization ties
    float kw = kind < 0.5 ? 0.9 : (kind > 4.5 ? 0.6 : (kind > 3.5 ? 1.15 : 0.9));
    float tieQ = tie ? mix(0.5, 1.0, hi) : 1.0;
    float focus = mix(1.0, mix(0.08 + 0.25 * vFoc, 1.0, vHi), uFocus);
    float hub = mix(0.6, 1.0, smoothstep(3.0, 14.0, vR));
    // ---- galactic river -------------------------------------------------------------------------
    float riv = vRivK * smoothstep(3.5 * uPx, 11.0 * uPx, vHalf); // how much of a band this ribbon can carry
    float band = exp(-x * x * 1.7) * (1.0 - smoothstep(0.75, 1.0, ax));
    float bulge = exp(-x * x * 14.0);
    float a = vArc;
    // star clouds: the band brightens and thins in clumps along its course, like the Milky Way's
    float clump = 0.35 + 1.25 * vnoise(a * 0.34 + vSeed * 11.0) * (0.55 + 0.45 * vnoise(a * 1.25 + vSeed * 3.0));
    float laneK = 0.0;
#ifndef LOW
    // dark dust lanes: meandering streaks off-centre along the band, broken up by noise
    float lc = 0.20 * sin(a * 0.23 + vSeed * 31.0) + 0.16 * (vnoise(a * 0.55 + vSeed * 13.0) - 0.5);
    float lane = (1.0 - smoothstep(0.07, 0.24, abs(x - lc))) * smoothstep(0.36, 0.58, vnoise(a * 0.32 + vSeed * 71.0));
    float lc2 = -lc * 1.4 + 0.30 * sin(a * 0.11 + vSeed * 5.0);
    lane += 0.7 * (1.0 - smoothstep(0.03, 0.11, abs(x - lc2))) * smoothstep(0.52, 0.74, vnoise(a * 0.21 + vSeed * 29.0));
    laneK = clamp(lane, 0.0, 1.0) * smoothstep(0.35, 0.8, vRivK) * smoothstep(0.1, 0.5, riv) * 0.9;
#endif
    // colour across the width: core (white-gold only near hub cores, else a brighter saturated hue) -> hue -> deeper cool edge
    vec3 coreC = tie0 ? mix(warmC(vSeed), hueC, 0.18) : mix(mix(hueC, warmC(vSeed), 0.18) * 1.05, warmC(vSeed), 0.75 * hot);
    vec3 midC = hueC * 1.15;
    vec3 edgeC = tie0 ? mix(hueC, coolC(vSeed), 0.85) * 1.2 : mix(hueC * 0.85, coolC(vSeed), 0.12);
    vec3 rivC = ax < 0.22 ? mix(coreC, midC, smoothstep(0.0, 0.22, ax)) : mix(midC, edgeC, smoothstep(0.22, 0.7, ax));
    rivC = depthTint(rivC, vDepth);
    rivC = mix(rivC, uEmber * 0.85, uEdge * smoothstep(0.45, 0.95, vR / uR) * 0.6);
    vec3 spineC = mix(base, depthTint(coreC, vDepth), riv * 0.55);
#ifndef LOW
    // iridescent sheen on ~40 % of the thin filaments' spines (oil-slick drift along the length)
    vec3 sheen = 0.5 + 0.5 * cos(6.2832 * (vArc * 0.35 + uTime * 0.03 + vec3(0.0, 0.33, 0.67)));
    sheen *= sheen;
    spineC = mix(spineC, sheen * 1.4, (1.0 - isAxon) * (tie0 ? 0.0 : 0.3) * step(0.75, hash11(vSeed * 5.0)));
#endif
    vec3 stC = stars(a, x, 0.16, 7.0, vSeed, clump, rivC);
#ifndef LOW
    if (vRivK > 0.5) stC += 0.7 * stars(a + 0.5, x, 0.075, 11.0, vSeed + 0.37, clump, rivC);
#endif
    stC *= max(riv, 0.25 * vThin);
    float st = dot(stC, vec3(0.333));
    float wSpine = (core * (0.10 + 0.32 * dens) * (1.0 - 0.9 * riv) + halo * (0.028 + 0.09 * dens)) * kw * vThin;
    float wBand = (band * (0.065 + 0.11 * dens) + bulge * 0.06 * dens) * vRivK * clump * riv * kw * (1.0 - laneK);
    float wStar = (0.26 + 0.40 * dens) * (0.45 + 0.75 * vRivK) * kw * (1.0 - 0.85 * laneK);
    // white-hot only at the cores: strands inside a hub's core zone get extra gain (their core colour is white-gold)
    vec3 col = (spineC * wSpine * (1.0 - 0.9 * laneK) + rivC * wBand + stC * wStar) * breathe * (tie0 ? 1.0 : 1.22 + 1.0 * hot);
    // dark cavities inside clusters (hub cores stay lit); far field untouched
    if (!tie0) col *= mix(1.0, mix(0.18, 1.0, vCav), (1.0 - smoothstep(0.9, 1.4, vShell)) * (1.0 - hot));
    // impulses
    float axon = kind > 3.5 && kind < 4.5 ? 1.0 : 0.0;
    float gp = impulse(vTg.x, uGP, 0.32) * max(tree, axon);
    // the cascade's wavefront also lifts every strand it sweeps through, so the chain reaction reads web-wide
    float wave = impulse(vTg.x, uGP, 0.9) * uPulse;
    float lp = impulse(vTg.y, per, 0.11) * (kind < 0.5 || kind > 4.5 ? 1.0 : 0.0);
    float aPer = 4.0 + vSeed * 7.0;
    float aT = vU * (2.0 + vSeed * 3.0) - vSeed * 41.0;
    float aCyc = floor((uTime - aT) / aPer);
    float ap = impulse(aT, aPer, 0.09) * step(0.72, hash11(aCyc * 7.31 + vSeed * 113.0)) * (kind > 3.5 && kind < 4.5 ? 1.6 : 0.8);
    // impulses travel as a brightening of the river: spine, band and especially its star dust
    float pulseW = ((core * 1.3 + halo * 0.5) * max(vThin, 0.45) + (band * 0.22 + st * 0.9) * riv) * uPulse * mix(1.0, step(0.99, vRoute), uRF);
    col *= 1.0 + 0.9 * wave;
    col += stC * wStar * wave * 1.4;
    col += mix(vec3(1.0, 0.66, 0.30), vec3(1.0, 0.95, 0.86), 0.25) * gp * pulseW * 1.9;
    col += vec3(1.0, 0.62, 0.28) * wave * halo * 0.05 * dens;
    col += mix(hueC, vec3(1.0), 0.45) * lp * pulseW;
    col += mix(hueC, vec3(0.85, 0.95, 1.0), 0.3) * ap * pulseW;
    if (!tie0) {
      float outK = smoothstep(1.2, 2.2, vShell) * (1.0 - 0.5 * isAxon);
      col = mix(col, vec3(dot(col, vec3(0.3, 0.59, 0.11))), 0.3 * outK) * (1.0 - 0.3 * outK);
      col = deepen(col, 1.18);
    }
    col *= hub * tieQ * focus;
#ifndef LOW
    col *= 1.0 - 0.8 * vSel; // these are drawn as dark tendrils
#endif
    // arrival highlight (aurora with a little of the strand's own hue); never swallowed by focus dimming
    float run = exp(-pow(fract(vG / 7.0 - uTime * 0.45 + vSeed) - 0.5, 2.0) / 0.004);
    vec3 aur = mix(uAurora, pal(vHue), 0.25) * (core * 0.9 + halo * 0.28 + (band * 0.12 + st * 0.35) * riv) * (0.85 + run * 1.2) * (1.0 - 0.35 * uEdge);
    col = mix(col, aur, hi * 0.9);
    col += vec3(1.0, 0.92, 0.80) * frontAt(vG) * (core * 1.3 + halo * 0.45) * (0.6 + dens);
    // jump focus: unrelated route / link strands go quiet and grey
    float quiet = uRF * (1.0 - vRoute);
    col = mix(col, vec3(dot(col, vec3(0.3, 0.5, 0.2))), quiet * 0.8) * mix(1.0, vRoute, uRF);
    vis *= mix(uDim, max(uDim, 0.9), hi * mix(1.0, vRoute, uRF)) * hudSafe();
    gl_FragColor = vec4(col * vis, 1.0);
  }
`;

const SOMA_VERT = /* glsl */ `
  ${COMMON}
  ${FIELD}
  attribute float aShell;
  varying vec2 vFP;
  varying float vShell;
  attribute vec4 aAttr; // size, hue, grow, seed
  attribute vec4 aT;    // tg, tl, period, hubness
  attribute vec2 aAcc;
  varying vec2 vAcc;
  uniform float uPx;
  uniform float uRes;
  uniform vec3 uFocusP;
  uniform float uPulse;
  varying float vHue;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  varying float vFlash;
  varying float vHubness;
  varying float vFoc;
  varying float vPx;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vHue = aAttr.y;
    vG = aAttr.z;
    vSeed = aAttr.w;
    vHubness = aT.w;
    vAcc = aAcc;
    vec2 sh = shDec(aShell);
    vShell = sh.x;
    vFP = nebField(position, vHue, vSeed, 1.0, 1.0, sh);
    vDepth = -mv.z;
    vR = length(position);
    vec3 fd = position - uFocusP;
    vFoc = exp(-dot(fd, fd) / 300.0);
    float fg = impulse(aT.x, uGP, 0.7);
    float fl = impulse(aT.y, aT.z, 0.3);
    vFlash = clamp(fg * 1.7 + fl * 0.7, 0.0, 2.0) * uPulse;
    float proj = uRes * 0.5 * projectionMatrix[1][1];
    float s = aAttr.x * 1.6 * proj / max(vDepth, 0.1) * (1.0 + 0.3 * vFlash);
    gl_PointSize = clamp(s, (vHubness > 0.5 ? 22.0 : 3.6) * uPx, (vHubness > 0.5 ? 60.0 : 38.0) * uPx);
    vPx = gl_PointSize;
    gl_Position = projectionMatrix * mv;
  }
`;

const SOMA_FRAG = /* glsl */ `
  ${COMMON}
  ${FRAG_UTIL}
  uniform float uFocus;
  varying float vHue;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  varying float vFlash;
  varying float vHubness;
  varying float vFoc;
  varying float vPx;
  varying vec2 vAcc;
  varying vec2 vFP;
  varying float vShell;
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(q, q);
    if (r2 > 1.0) discard;
    float near = smoothstep(2.0, 12.0, vDepth);
    float vis = grownAt(vG) * near * fogAt(vDepth) * edgeAt(vR, vSeed) * uDim;
    if (vis < 0.002) discard;
    // galactic core: white-gold nucleus, warm bulge, tilted dusty disc, cool hazy halo with sparkles
    float k = max(34.0, vPx * vPx / 7.0); // nucleus stays ~1.5 px wide whatever the sprite size
    float core = exp(-r2 * min(k, 140.0));
    float bulge = exp(-r2 * 16.0);
    float ca = cos(vSeed * 6.283), sa = sin(vSeed * 6.283);
    vec2 qd = mat2(ca, sa, -sa, ca) * q;
    qd.y /= 0.38 + 0.36 * hash11(vSeed * 7.0);
    float rd2 = dot(qd, qd);
    float disc = exp(-rd2 * 4.5) * (1.0 - r2);
    float big = smoothstep(14.0, 26.0, vPx);
    float th = atan(qd.y, qd.x);
    float arms = 0.5 + 0.5 * cos(2.0 * th - log(max(rd2, 1e-3)) * 1.6 + vSeed * 20.0);
    disc *= mix(1.0, 0.35 + 0.9 * arms, 0.75 * big);
    float halo = exp(-r2 * 2.6) * (1.0 - r2);
    vec2 sc = (q * 0.5 + 0.5) * 11.0;
    vec4 sh = hash42(floor(sc) + vSeed * 97.0);
    vec2 sdp = (fract(sc) - (0.25 + 0.5 * sh.yz)) * (vPx / 11.0);
    float spark = step(sh.x, 0.5 * exp(-rd2 * 2.2)) * exp(-dot(sdp, sdp) / (0.55 * vPx / 30.0 + 0.3)) * (0.4 + 1.6 * sh.w * sh.w)
                * (0.5 + 0.5 * sin(uTime * (1.3 + 3.0 * sh.y) + sh.z * 50.0)) * smoothstep(12.0, 20.0, vPx);
    float breathe = 0.78 + 0.22 * sin(uTime * (0.5 + vSeed * 0.9) + vSeed * 40.0);
    float flick = step(0.992, hash11(floor(uTime * 7.0) + vSeed * 311.0)) * 0.6;
    vec3 fieldC = nebHue(vFP, vShell, vSeed);
    // hub somas: disc / halo split into three soft angular sectors in the cluster's triad (Cas A arcs)
    float sct = (atan(q.y, q.x) / 6.2832 + 0.5) * 3.0 + vSeed * 3.0 + 0.15 * sin(r2 * 9.0 + vSeed * 30.0);
    float si = floor(sct);
    float sf = smoothstep(0.75, 1.0, sct - si);
    vec3 triC = mix(cyc(vFP.x + 0.333 * (mod(si, 3.0) - 1.0)), cyc(vFP.x + 0.333 * (mod(si + 1.0, 3.0) - 1.0)), sf);
    vec3 discC = depthTint(mix(fieldC, triC, 0.85 * vHubness), vDepth);
    if (vAcc.x > -0.5) fieldC = mix(fieldC, accC(vAcc.x), clamp(vAcc.y, 0.0, 1.0) * 0.35);
    vec3 hueC = depthTint(fieldC, vDepth);
    vec3 warm = depthTint(mix(warmC(vSeed), hueC, 0.3), vDepth);
    // hub cores: white-gold nucleus inside a deep crimson / magenta shell; small somas: a cool halo
    vec3 shellC = mix(vec3(0.66, 0.12, 0.08), vec3(0.62, 0.20, 0.06), hash11(vSeed * 13.0)); // Cas A deep red-orange shell
    vec3 cool = depthTint(mix(mix(mix(hueC, triC, vHubness), coolC(vSeed), 0.3 * (1.0 - vHubness)), shellC, 0.16 * vHubness), vDepth);
    vec3 flashC = mix(vec3(1.0, 0.72, 0.38), vec3(1.0), 0.3);
    vec3 col = mix(vec3(1.0, 0.94, 0.84), hueC, 0.18) * core * (1.45 + 0.4 * vHubness)
             + warm * bulge * (0.42 + 0.22 * vHubness)
             + discC * disc * (0.16 + 0.14 * vHubness)
             + cool * halo * (0.09 + 0.08 * vHubness)
             + mix(vec3(1.0, 0.96, 0.9), hueC, 0.35) * spark * 0.5;
    // the Earth ganglion's soma sits exactly on Earth's own glyph: keep only a small crisp core there (content first)
    float atEarth = 1.0 - smoothstep(0.3, 1.5, vG);
    col = mix(col, mix(vec3(1.0, 0.94, 0.84), hueC, 0.12) * core * 1.2 + warm * bulge * 0.18, atEarth);
    float inner = bulge;
    col *= breathe + flick;
    col += flashC * (core * 0.9 + inner * 0.5 + halo * 0.15) * vFlash;
    float hub = mix(0.4, 1.0, smoothstep(3.0, 12.0, vR));
    col *= hub * mix(1.0, 0.12 + 0.88 * vFoc, uFocus);
    col += vec3(1.0, 0.92, 0.78) * frontAt(vG) * core * 0.6;
    gl_FragColor = vec4(col * vis * hudSafe(), 1.0);
  }
`;

const DUST_VERT = /* glsl */ `
  ${FIELD}
  attribute float aShell;
  varying vec2 vFP;
  varying float vShell;
  varying float vCav;
  attribute vec4 aAttr; // size, hue, grow, seed
  attribute vec2 aAcc;
  varying vec2 vAcc;
  uniform float uPx;
  uniform float uRes;
  uniform vec3 uFocusP;
  varying float vHue;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  varying float vFoc;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vHue = aAttr.y;
    vAcc = aAcc;
    vG = aAttr.z;
    vSeed = aAttr.w;
    vec2 sh = shDec(aShell);
    vShell = sh.x;
    vFP = nebField(position, vHue, vSeed, 0.4, 1.0, sh);
    vCav = cavity(position);
    vDepth = -mv.z;
    vR = length(position);
    vec3 fd = position - uFocusP;
    vFoc = exp(-dot(fd, fd) / 300.0);
    float proj = uRes * 0.5 * projectionMatrix[1][1];
    gl_PointSize = clamp(aAttr.x * proj / max(vDepth, 0.1), 1.0 * uPx, 4.0 * uPx);
    gl_Position = projectionMatrix * mv;
  }
`;

const DUST_FRAG = /* glsl */ `
  ${COMMON}
  ${FRAG_UTIL}
  uniform float uFocus;
  varying float vHue;
  varying float vG;
  varying float vSeed;
  varying float vDepth;
  varying float vR;
  varying float vFoc;
  varying vec2 vAcc;
  varying vec2 vFP;
  varying float vShell;
  varying float vCav;
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(q, q);
    if (r2 > 1.0) discard;
    float g = exp(-r2 * 7.0);
    float tw = 0.65 + 0.35 * sin(uTime * (0.7 + vSeed * 1.6) + vSeed * 50.0);
    float vis = grownAt(vG) * smoothstep(2.0, 12.0, vDepth) * fogAt(vDepth) * edgeAt(vR, vSeed) * uDim;
    // field colour, with ~30 % coloured sparks (pink / cyan / amber) like bokeh among the gas
    float pick = hash11(vSeed * 173.0);
    vec3 tone = pick < 0.12 ? vec3(1.0, 0.42, 0.72) : (pick < 0.22 ? vec3(0.40, 0.88, 1.0) : (pick < 0.3 ? vec3(1.0, 0.66, 0.26) : nebHue(vFP, vShell, vSeed)));
    vec3 col = depthTint(tone, vDepth) * g * tw * 0.3 * mix(1.0, 0.15 + 0.85 * vFoc, uFocus) * mix(0.3, 1.0, vCav);
    gl_FragColor = vec4(col * vis * hudSafe(), 1.0);
  }
`;

const HAZE_VERT = /* glsl */ `
  ${FIELD}
  attribute float aShell;
  varying vec2 vFP;
  varying float vShell;
  varying float vSel;
  attribute vec3 aPos;
  attribute vec4 aAttr; // scale, hue, grow, alpha
  attribute vec2 aAcc;
  varying vec2 vAcc;
  varying vec2 vUv;
  varying float vHue;
  varying float vG;
  varying float vA;
  varying float vDepth;
  varying float vR;
  varying float vScale;
  void main() {
    vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
    mv.xy += position.xy * aAttr.x;
    vUv = position.xy * 2.0;
    vHue = aAttr.y;
    vG = aAttr.z;
    vA = aAttr.w;
    vDepth = -mv.z;
    vR = length(aPos);
    vScale = aAttr.x;
    vAcc = aAcc;
    vec2 sh = shDec(aShell);
    vShell = sh.x;
    vFP = nebField(aPos, vHue, aAttr.x * 3.1, 0.0, 1.0, sh);
    // ~40 % of the in-cluster gas puffs are dark dust clouds (drawn by the DARK pass with a darkening blend)
    vSel = aAcc.x > -1.5 && sh.x > 0.22 && sh.x < 1.3 && fh3(aPos * 1.7) < 0.58 ? 1.0 : 0.0;
#ifdef DARK
    if (vSel < 0.5) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
    mv.xy += position.xy * aAttr.x * 0.12;
#endif
    gl_Position = projectionMatrix * mv;
  }
`;

const HAZE_FRAG = /* glsl */ `
  ${COMMON}
  ${FRAG_UTIL}
  uniform float uFocus;
  varying vec2 vUv;
  varying float vHue;
  varying float vG;
  varying float vA;
  varying float vDepth;
  varying float vR;
  varying float vScale;
  varying vec2 vAcc;
  varying vec2 vFP;
  varying float vShell;
  varying float vSel;
  float n2d(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash11(dot(i, vec2(1.0, 57.0)));
    float b = hash11(dot(i + vec2(1.0, 0.0), vec2(1.0, 57.0)));
    float c = hash11(dot(i + vec2(0.0, 1.0), vec2(1.0, 57.0)));
    float d = hash11(dot(i + vec2(1.0, 1.0), vec2(1.0, 57.0)));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  void main() {
    float r2 = dot(vUv, vUv);
    if (r2 > 1.0) discard;
    float g = exp(-r2 * 3.2) * (1.0 - r2);
#ifndef DARK
    g *= 0.45 + 1.1 * n2d(vUv * 1.7 + vR * 0.53) * (0.6 + 0.4 * n2d(vUv * 4.1 + vR * 1.9));
#endif
    float near = smoothstep(vScale * 0.5, vScale * 2.2, vDepth);
    float breathe = 0.82 + 0.18 * sin(uTime * 0.23 + vR * 0.37);
    float vis = grownAt(vG) * near * fogAt(vDepth) * (1.0 - uEdge * smoothstep(0.1, 0.8, vR / uR)) * uDim;
#ifdef DARK
    // dark dust cloud: a ridged, lacy silhouette (reference 1) that eats the glow behind it; somas draw on top
    vec2 lp = vUv * 2.6 + vR * 1.37;
    float lace = 1.0 - abs(2.0 * n2d(lp) - 1.0);
    lace = lace * lace * (0.6 + 0.4 * (1.0 - abs(2.0 * n2d(lp * 2.3 + 5.1) - 1.0)));
    float body = smoothstep(0.35, 0.8, n2d(vUv * 1.3 + vR * 0.71));
    float a = exp(-r2 * 2.4) * (1.0 - r2) * clamp(0.25 * body + 0.95 * lace * (0.35 + 0.65 * body), 0.0, 1.0);
    gl_FragColor = vec4(0.0, 0.0, 0.0, clamp(a * 1.05 * vis * hudSafe() * (1.0 - 0.6 * uFocus), 0.0, 0.93));
    return;
#endif
    // gas: dim gold / green gas reads murky olive, so those patches become warm rust / peach dust (reference 2)
    vec3 tone = nebHue(vFP, vShell, vR);
    float olive = smoothstep(0.2, 0.06, abs(fract(vFP.x + 0.45 * step(0.5, vFP.y)) - 6.6 / 9.0));
    tone = mix(tone, mix(vec3(0.95, 0.58, 0.12), vec3(0.88, 0.42, 0.14), fract(vR * 0.37)), 0.75 * olive) * 1.15;
    tone = max(mix(vec3(dot(tone, vec3(0.3, 0.59, 0.11))), tone, 1.25), 0.0);
    if (vAcc.x < -1.5) {
      // veils: dark dust lanes cut through the gas (ridged noise), so the volume reads layered, not flat
      float ln = 1.0 - abs(2.0 * n2d(vUv * 2.2 + vR * 0.91) - 1.0);
      g *= 1.0 - 0.75 * smoothstep(0.72, 0.95, ln);
    }
    vec3 col = depthTint(tone, vDepth) * g * vA * breathe * (1.0 - 0.6 * uFocus) * (1.0 - vSel);
    gl_FragColor = vec4(col * vis * hudSafe(), 1.0);
  }
`;

const LAST = VOYAGE_PATH[VOYAGE_PATH.length - 1];
const IDX: Record<string, number> = Object.fromEntries(CIVILIZATIONS.map((c, i) => [c.id, i]));

/** Shared choreography state, read by every layer in useFrame (no React re-renders). */
const choreo = { enteredAt: -1, grow: 0, growOn: 0, hiTag: -10, hi: 0, edge: 0, arr: 0 };

const blend = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false } as const;
/** v5.3 occluders: dst × (1 − srcAlpha), i.e. dark dust that eats the additive glow already drawn behind it */
const darken = {
  transparent: true,
  depthWrite: false,
  toneMapped: false,
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.ZeroFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
} as const;

export function CosmicWeb() {
  const tier = qualityTier() === "low" ? "low" : "high";
  const data = useMemo(() => buildNeural(tier), [tier]);
  const R = CELESTIAL_RADIUS * 0.94;

  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uFocus: { value: 0 },
      uFocusP: { value: new THREE.Vector3() },
      uGrow: { value: 0 },
      uGrowOn: { value: 1 },
      uEdge: { value: 0 },
      uR: { value: R },
      uPx: { value: 1 },
      uGP: { value: data.globalPeriod },
      uPulse: { value: 1 },
      uScrH: { value: 1080 },
    }),
    [R, data],
  );

  const strands = useMemo(() => {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
    g.setIndex([0, 2, 1, 2, 3, 1]);
    const ia = (name: string, arr: Float32Array, n: number) => g.setAttribute(name, new THREE.InstancedBufferAttribute(arr, n));
    ia("iA", data.segA, 3);
    ia("iB", data.segB, 3);
    ia("iG", data.segGrow, 2);
    ia("iW", data.segW, 2);
    const pack = (n: number, parts: [Float32Array, number][]) => {
      const out = new Float32Array(data.segCount * n);
      for (let i = 0; i < data.segCount; i++) {
        let o = i * n;
        for (const [arr, k] of parts) for (let j = 0; j < k; j++) out[o++] = arr[i * k + j]!;
      }
      return out;
    };
    ia("iHue", pack(3, [[data.segHue, 2], [data.segSeed, 1]]), 3);
    ia("iT", data.segT, 4);
    ia("iMisc", data.segMisc, 4);
    ia("iTag", data.segTag, 2);
    ia("iAcc", data.segAcc, 3);
    ia("iL", pack(4, [[data.segArc, 2], [data.segShell, 2]]), 4);
    ia("iP", data.segPrev, 3);
    ia("iN", data.segNext, 3);
    g.instanceCount = data.segCount;
    const m = new THREE.ShaderMaterial({
      vertexShader: STR_VERT,
      fragmentShader: STR_FRAG,
      defines: tier === "low" ? { LOW: "" } : {},
      uniforms: {
        ...shared,
        uDim: { value: 1 },
        uRes: { value: new THREE.Vector2(1920, 1080) },
        uNear: { value: 0.1 },
        uHiTag: { value: -10 },
        uHi: { value: 0 },
        uNearEnd: { value: 24 },
        uAurora: { value: new THREE.Color("#8fe3cf") },
        uEmber: { value: new THREE.Color("#e2a463") },
        uRF: { value: 0 },
        uActTag: { value: new THREE.Vector2(-10, -10) },
        uNextTag: { value: new THREE.Vector2(-10, -10) },
      },
      ...blend,
    });
    // v5.3 dark occluding tendrils: same instances and uniforms, a darkening blend (dst × (1 − a)); high tier only
    const dark = tier === "low" ? null : new THREE.ShaderMaterial({ vertexShader: STR_VERT, fragmentShader: STR_FRAG, defines: { DARK: "" }, uniforms: m.uniforms, ...darken });
    return { g, m, dark };
  }, [data, shared, tier]);

  const points = useMemo(() => {
    const mk = (pos: Float32Array, attr: Float32Array, acc: Float32Array, shell: Float32Array, extra: Float32Array | null, vs: string, fs: string) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("aShell", new THREE.BufferAttribute(shell, 1));
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("aAttr", new THREE.BufferAttribute(attr, 4));
      g.setAttribute("aAcc", new THREE.BufferAttribute(acc, 2));
      if (extra) g.setAttribute("aT", new THREE.BufferAttribute(extra, 4));
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), CELESTIAL_RADIUS);
      const m = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { ...shared, uDim: { value: 1 }, uRes: { value: 1080 } }, ...blend });
      return { g, m };
    };
    return {
      somas: mk(data.somaPos, data.somaAttr, data.somaAcc, data.somaShell, data.somaT, SOMA_VERT, SOMA_FRAG),
      dust: mk(data.dustPos, data.dustAttr, data.dustAcc, data.dustShell, null, DUST_VERT, DUST_FRAG),
    };
  }, [data, shared]);

  const haze = useMemo(() => {
    const base = new THREE.PlaneGeometry(1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    g.setAttribute("position", base.attributes.position!);
    g.setAttribute("aPos", new THREE.InstancedBufferAttribute(data.hazePos, 3));
    g.setAttribute("aAttr", new THREE.InstancedBufferAttribute(data.hazeAttr, 4));
    g.setAttribute("aAcc", new THREE.InstancedBufferAttribute(data.hazeAcc, 2));
    g.setAttribute("aShell", new THREE.InstancedBufferAttribute(data.hazeShell, 1));
    g.instanceCount = data.hazeCount;
    base.dispose();
    const m = new THREE.ShaderMaterial({ vertexShader: HAZE_VERT, fragmentShader: HAZE_FRAG, uniforms: { ...shared, uDim: { value: 1 } }, ...blend });
    // v5.3 dark dust clouds: same instances / uniforms, darkening blend (dst × (1 − a))
    const dark = new THREE.ShaderMaterial({
      vertexShader: HAZE_VERT,
      fragmentShader: HAZE_FRAG,
      defines: { DARK: "" },
      uniforms: m.uniforms,
      ...darken,
    });
    return { g, m, dark };
  }, [data, shared]);

  useEffect(
    () => () => {
      strands.g.dispose();
      strands.m.dispose();
      strands.dark?.dispose();
      points.somas.g.dispose();
      points.somas.m.dispose();
      points.dust.g.dispose();
      points.dust.m.dispose();
      haze.g.dispose();
      haze.m.dispose();
      haze.dark.dispose();
    },
    [strands, points, haze],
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
      grow = u <= 0 ? 0 : u * u * (3 - 2 * u) * 0.55 + (1 - (1 - u) ** 2) * 0.45;
    }
    choreo.grow = grow;
    choreo.growOn = grow < 1 ? 1 : Math.max(0, choreo.growOn - dt * 0.8);
    if (grow < 1) choreo.growOn = 1;

    // Arrival highlight: strands tagged with the civilization light up; switch tag only once faded.
    const arrived = nav.phase === "arrived" && nav.selectedId ? IDX[nav.selectedId] : undefined;
    if (arrived !== undefined && arrived !== choreo.hiTag && choreo.hi < 0.05) choreo.hiTag = arrived;
    const target = arrived !== undefined && arrived === choreo.hiTag ? 1 : 0;
    choreo.hi += (target - choreo.hi) * (1 - Math.exp(-dt * (target ? 1.6 : 3.2)));

    // Edge of the universe: the web thins and dissolves from the rim inward.
    const atEdge = !cinema && nav.phase === "arrived" && nav.selectedId === LAST;
    choreo.edge += ((atEdge ? 1 : 0) - choreo.edge) * (1 - Math.exp(-dt * (atEdge ? 0.45 : 1.4)));

    // cinema: the web is backdrop to the console — quiet strands, few pulses, almost no dust/haze
    const lineVeil = cinema ? 0.34 : 1;
    const softVeil = cinema ? 0.2 : 1;
    const dim = sceneFocus.dim;
    // v5.5 hierarchy: at a live arrival the (brighter, multi-hue) web steps back behind the card and the node
    const liveArr = !cinema && nav.phase === "arrived" && !atEdge;
    choreo.arr += ((liveArr ? 1 : 0) - choreo.arr) * (1 - Math.exp(-dt * 1.2));
    const arr = choreo.arr;

    shared.uTime.value = t;
    shared.uGrow.value = grow * (data.maxGrow + 8);
    shared.uGrowOn.value = choreo.growOn;
    shared.uEdge.value = choreo.edge;
    shared.uFocus.value = choreo.hi;
    shared.uPulse.value = (cinema ? 0.45 : 1) * (1 - 0.7 * choreo.edge);
    if (choreo.hiTag >= 0) {
      const c = CIVILIZATIONS[choreo.hiTag];
      if (c) shared.uFocusP.value.set(c.position[0], c.position[1], c.position[2]);
    }
    shared.uPx.value = px;
    shared.uScrH.value = H;

    const su = strands.m.uniforms;
    updateRouteFocus(t, dt);
    su.uRF!.value = routeFocus.amt;
    su.uActTag!.value.set(routeFocus.actTag[0], routeFocus.actTag[1]);
    su.uNextTag!.value.set(routeFocus.nextTag[0], routeFocus.nextTag[1]);
    su.uRes!.value.set(W, H);
    su.uNear!.value = (state.camera as THREE.PerspectiveCamera).near ?? 0.1;
    su.uHiTag!.value = choreo.hiTag;
    su.uHi!.value = choreo.hi;
    const nearEnd = cinema ? 46 : 24 + 22 * choreo.hi;
    su.uNearEnd!.value += (nearEnd - su.uNearEnd!.value) * 0.08;
    su.uDim!.value += (dim * lineVeil * (1 - 0.25 * arr) - su.uDim!.value) * 0.08;
    for (const m of [points.somas.m, points.dust.m]) {
      m.uniforms.uRes!.value = H;
      const k = m === points.dust.m ? 1 - 0.55 * arr : 1 - 0.18 * arr;
      m.uniforms.uDim!.value += (dim * softVeil * k - m.uniforms.uDim!.value) * 0.08;
    }
    haze.m.uniforms.uDim!.value += (dim * softVeil * (1 - 0.25 * arr) - haze.m.uniforms.uDim!.value) * 0.08;
    if (group.current) group.current.rotation.y = Math.sin(t * 0.021) * 0.006;
    if (import.meta.env.DEV && group.current) {
      const w = window as unknown as { __hideWeb?: boolean; __webOff?: string };
      group.current.visible = !w.__hideWeb;
      const off = w.__webOff ?? "";
      group.current.children.forEach((c, i) => (c.visible = !off.includes(["haze", "strands", "dust", "somas", "dark", "dhaze"][i]!)));
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={haze.g} material={haze.m} frustumCulled={false} renderOrder={-2} />
      <mesh geometry={strands.g} material={strands.m} frustumCulled={false} renderOrder={-1} />
      <points geometry={points.dust.g} material={points.dust.m} frustumCulled={false} renderOrder={1} />
      <points geometry={points.somas.g} material={points.somas.m} frustumCulled={false} renderOrder={1} />
      {strands.dark ? <mesh geometry={strands.g} material={strands.dark} frustumCulled={false} renderOrder={0} /> : null}
      {strands.dark ? <mesh geometry={haze.g} material={haze.dark} frustumCulled={false} renderOrder={0} /> : null}
    </group>
  );
}
