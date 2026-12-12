/**
 * Cinematic post FX for the nebula demo (all screen-space, star-only):
 *  - LensFlarePass (HDR, before tone mapping): analytic flare anchored to the
 *    projected star — anamorphic streak, glare core, iridescent halo ring and
 *    ghosts — gated by a visibility probe. Screen-space god rays (radial blur
 *    toward the star, Mitchell / GPU Gems 3 ch.13). Realistic lens dirt:
 *    dust/smudge texture (public/lens-dirt.png) modulates flare + bloom-ish
 *    highlights so grit only shows where light hits (classic lens-dirt bloom:
 *    https://github.com/NatronGitHub/natron-plugins/.../HDR_Bloom.frag.glsl;
 *    procedural smudge idea: pasvulkan lens_dirt.frag).
 *  - GrainPass (display space, after OutputPass): luminance-weighted film
 *    grain (24 fps cadence) + soft vignette. Pure black stays black.
 *
 * Oil-ramp keys match nebula.js / docs/palette-from-refs.json (sampled from
 * public/refs/ref-color-*.jpg).
 */
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/** Procedural fallback if /lens-dirt.png fails to load. */
function makeProceduralDirtTexture() {
  const N = 256;
  const data = new Uint8Array(N * N * 4);
  const hash = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const fbm = (x, y) => {
    let v = 0, a = 0.5, f = 1;
    for (let i = 0; i < 5; i++) {
      const xi = Math.floor(x * f), yi = Math.floor(y * f);
      v += a * hash(xi, yi);
      a *= 0.5; f *= 2.03;
    }
    return v;
  };
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N;
      let smudge = 0;
      const blobs = [
        [0.22, 0.28, 0.28, 0.55], [0.78, 0.72, 0.32, 0.5],
        [0.65, 0.25, 0.22, 0.4], [0.35, 0.75, 0.25, 0.45],
      ];
      for (const [cx, cy, rad, amp] of blobs) {
        const d = Math.hypot(u - cx, v - cy);
        smudge += amp * Math.max(0, 1 - d / rad) ** 2;
      }
      smudge *= fbm(u * 3, v * 3);
      const dust = hash(x * 1.7, y * 2.3) > 0.985 ? 1 : 0;
      const dirt = Math.min(1, 0.55 * smudge + 0.9 * dust);
      const i = (y * N + x) * 4;
      data[i] = smudge * 255;
      data[i + 1] = dust * 255;
      data[i + 2] = dirt * 255;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.needsUpdate = true;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

/** pcDustJwst3c: prebaked JWST-like PSF impostor (thin 6+2 spikes + soft peach/white core).
 * Steal from tiffnix / MySimulator: sample atlas instead of thick candy analytic bloom. */
function makeJwstPsfDataTexture(N = 256) {
  const data = new Uint8Array(N * N * 4);
  const cx = (N - 1) * 0.5, cy = (N - 1) * 0.5;
  const inv = 1 / (N * 0.5);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const px = (x - cx) * inv;
      const py = (y - cy) * inv;
      const r = Math.hypot(px, py);
      // pcDustJwst8: tight edgeWin — no square soft plate on flare PSF
      const edgeWin = r >= 0.80 ? 0 : (r > 0.72 ? 1 - (r - 0.72) / 0.08 : 1);
      // hard peak + thin needles; drop large soft halo underlay
      const core = Math.exp(-r * r * 110) * 1.35 + Math.exp(-r * r * 36) * 0.14;
      let spikes = 0;
      for (let i = 0; i < 6; i++) {
        const a = i * (Math.PI / 3);
        const c = Math.cos(a), sn = Math.sin(a);
        const along = Math.abs(px * c + py * sn);
        const across = Math.abs(px * sn - py * c);
        const len = Math.exp(-along * 5.2) * 1.05 + Math.exp(-along * 14.0) * 0.22;
        spikes += Math.exp(-(across * across) * 4800) * len;
      }
      // pcDustJwst7: no extra horizontal — keep pure 0/60/120 hex
      const v = Math.min(1.8, (core + spikes * 0.88) * edgeWin);
      // near-neutral — no hard chromatic split
      const t = Math.min(1, core / (core + spikes * 0.55 + 1e-4));
      const R = Math.min(255, (v * (0.96 + 0.04 * t) * 255) | 0);
      const G = Math.min(255, (v * (0.95 + 0.03 * t) * 255) | 0);
      const B = Math.min(255, (v * (0.94 + 0.02 * t) * 255) | 0);
      const A = Math.min(255, (Math.min(1, v) * 255) | 0);
      const o = (y * N + x) * 4;
      data[o] = R; data[o + 1] = G; data[o + 2] = B; data[o + 3] = A;
    }
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.needsUpdate = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.name = 'JwstPsfImpostor';
  return tex;
}

let _psfTex = null;
function getJwstPsfTexture() {
  if (!_psfTex) _psfTex = makeJwstPsfDataTexture(256);
  return _psfTex;
}

let _dirtTex = null;
function getDirtTexture() {
  if (_dirtTex) return _dirtTex;
  _dirtTex = makeProceduralDirtTexture();
  const loader = new THREE.TextureLoader();
  loader.load(
    '/lens-dirt.png',
    (tex) => {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.NoColorSpace;
      tex.needsUpdate = true;
      if (_dirtTex && _dirtTex.isDataTexture) _dirtTex.dispose();
      _dirtTex = tex;
      // hot-swap into any live passes
      for (const p of _liveFlarePasses) {
        if (p.uniforms?.uDirtTex) p.uniforms.uDirtTex.value = tex;
      }
    },
    undefined,
    () => { /* keep procedural fallback */ },
  );
  return _dirtTex;
}

const _liveFlarePasses = [];

const LensFlareShader = {
  name: 'NebulaLensFlareShader',
  uniforms: {
    tDiffuse: { value: null },
    uDirtTex: { value: null },
    uStar: { value: new THREE.Vector2(0.5, 0.5) },
    uAspect: { value: 16 / 9 },
    uTexel: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
    uOnScreen: { value: 1.0 },
    uFlare: { value: 0.55 },
    uRays: { value: 0.0 },
    uOcclusion: { value: 1.0 }, // camera→star transmittance through nebula dust (soft)
    uStructOcc: { value: 1.0 }, // CPU multi-ray structure visibility (fallback when no depth)
    uDepthTex: { value: null }, // opaque-structure depth prepass (nebula.getDepthTexture)
    uHasDepth: { value: 0.0 },
    uHullDepthTex: { value: null }, // pc25f: packed depth of main hull only (near-star rings excluded)
    uHasHullDepth: { value: 0.0 },
    uVolOccTex: { value: null }, // half-res dens/α proxy (nebula.ensureVolOccMask)
    uHasVolOcc: { value: 0.0 },
    uStarDepth: { value: 0.5 }, // star window-space depth (0..1)
    uStarRadPx: { value: 12.0 }, // projected star-core radius in pixels
    uDirt: { value: 0.55 },
    uHullVeil: { value: 0.62 }, // pc21c: glare-core share over hull px (streak/dirt stay 1.0)
    uTint: { value: new THREE.Color(0.96, 0.90, 0.88) }, // pcDustJwst peach base // cool — avoid warm cream wash
    uFlareTLo: { value: 0.04 }, // pc24d: star-LOS transmittance where dens fully kills flare (OD ~3.2)
    uFlareTHi: { value: 0.12 }, // pc24d: at/above this T (OD <~2.1) flare is full strength
    uFlareGamma: { value: 1.0 }, // pc24d: gate exponent (old pc21c gate = lo 0, hi 0.42, gamma 2.25)
    uIriFlare: { value: (() => { try { const v = parseFloat(new URLSearchParams(location.search).get('iriflare')); return Number.isFinite(v) ? v : 1.5; } catch (e) { return 1.5; } })() }, // pc25c default (pc24e 2.0 washed 4031 hull pink) 2.0 (1.0 = 10-05 strength, barely visible at current exposure); pc24c: iridescent ring + chromatic ghosts (0 = off, 1 = 10-05 look); URL ?iriflare=
    uPsfTex: { value: null }, // pcDustJwst3c PSF impostor
    uPsfScale: { value: 0.030 }, // pcDustJwst4: smaller extent, high intensity via amp
    // Companion stars reuse the primary six-spike. len/amp are fractions of JW10_LEN / JW10_AMP.
    // Primary call stays at 1, so those constants do not change.
    uCompN: { value: 0 },
    uCompUv: { value: [new THREE.Vector2(), new THREE.Vector2(), new THREE.Vector2(), new THREE.Vector2()] },
    uCompOn: { value: [0, 0, 0, 0] },
    uCompLen: { value: [0.42, 0.42, 0.42, 0.42] },
    uCompAmp: { value: [0.30, 0.30, 0.30, 0.30] },
    uCompDepth: { value: [0.5, 0.5, 0.5, 0.5] },
    uCompOcc: { value: [1, 1, 1, 1] },
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */ `
#include <packing>
uniform sampler2D tDiffuse;
uniform sampler2D uDirtTex;
uniform sampler2D uHullDepthTex;
uniform float uHasHullDepth;
uniform vec2 uStar;
uniform float uAspect;
uniform vec2 uTexel;
uniform float uOnScreen;
uniform float uFlare;
uniform float uRays;
uniform float uOcclusion;
uniform float uStructOcc;
uniform sampler2D uDepthTex;
uniform float uHasDepth;
uniform sampler2D uVolOccTex;
uniform float uHasVolOcc;
uniform float uStarDepth;
uniform float uStarRadPx;
uniform float uDirt;
uniform float uHullVeil;
uniform vec3 uTint;
uniform float uIriFlare;
uniform float uFlareTLo;
uniform float uFlareTHi;
uniform float uFlareGamma;
uniform sampler2D uPsfTex;
uniform float uPsfScale;
uniform int uCompN;
uniform vec2 uCompUv[4];
uniform float uCompOn[4];
uniform float uCompLen[4];
uniform float uCompAmp[4];
uniform float uCompDepth[4];
uniform float uCompOcc[4];
varying vec2 vUv;
#define JW10_LEN 0.42
#define JW10_AMP 5.0

// Same 6+2 spike as the primary. lenMul/ampMul = 1 leaves JW10_LEN and JW10_AMP untouched.
vec3 jw10Spikes(vec2 dp, float lenMul, float ampMul) {
  vec2 p = dp / max(lenMul, 1e-3);
  float Hpx = 1.0 / max(uTexel.y, 1e-6);
  float Lm = JW10_LEN * Hpx;
  vec3 mSp = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float a = float(i) * 1.04719755;
    vec2 dir = vec2(cos(a), sin(a));
    float along = abs(dot(p, dir));
    float across = abs(p.x * dir.y - p.y * dir.x);
    float sg = 0.95 + 0.55 * exp(-along / 40.0);
    float prof = exp(-0.5 * across * across / (sg * sg)) + 0.08 * exp(-across / 2.4) * exp(-along / 55.0);
    float nearB = 0.08 + 0.92 / (1.0 + along / 14.0);
    vec3 tt = clamp(along / (Lm * vec3(1.0, 0.95, 0.88)), 0.0, 1.0);
    vec3 fall = (1.0 - tt) * (1.0 - tt);
    mSp += prof * nearB * fall;
  }
  {
    float along = abs(p.y), across = abs(p.x);
    float prof = exp(-0.5 * across * across / (0.8 * 0.8));
    float tt = clamp(along / (Lm * 0.45), 0.0, 1.0);
    mSp += vec3(prof * (1.0 - tt) * (1.0 - tt) * 0.20 / (1.0 + along / 25.0));
  }
  return mSp * vec3(1.0, 0.985, 0.97) * (JW10_AMP * ampMul);
}

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// Ref-sampled oil-slick keys (docs/palette-from-refs.json) — match nebula.js
vec3 oilRamp(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  vec3 k0 = vec3(0.020, 0.780, 1.000); // CORE_CYAN
  vec3 k1 = vec3(0.079, 0.710, 1.000); // TEAL_CYAN
  vec3 k2 = vec3(1.000, 0.493, 0.193); // GOLD thin
  vec3 k3 = vec3(1.000, 0.187, 0.470); // MAGENTA
  vec3 k4 = vec3(0.464, 0.150, 1.000); // VIOLET
  float i = floor(t), f = smoothstep(0.0, 1.0, t - i);
  vec3 a = i < 0.5 ? k0 : i < 1.5 ? k1 : i < 2.5 ? k2 : k3;
  vec3 b = i < 0.5 ? k1 : i < 1.5 ? k2 : i < 2.5 ? k3 : k4;
  return mix(a, b, f);
}

float ghost(vec2 uv, vec2 c, float size) {
  vec2 d = (uv - c) * vec2(uAspect, 1.0);
  float r = length(d) / size;
  return smoothstep(1.0, 0.82, r) * (0.55 + 0.45 * smoothstep(0.3, 0.95, r));
}

// Companion disc gate: same hull-depth taps and same nebula dens taps as the primary,
// but at this companion's screen position and depth. Does not read the primary's vis.
float compDiscVis(vec2 suv, float sDepth, float radPx, float occ) {
  float sVis = 1.0;
  if (uHasDepth > 0.5) {
    float seen = 0.0;
    float wsum = 0.0;
    float centerOk = 1.0;
    for (int i = 0; i < 5; i++) {
      float a = float(i) * 1.5707963;
      float rr = i == 0 ? 0.0 : 0.55;
      vec2 o = i == 0 ? vec2(0.0) : vec2(cos(a), sin(a)) * rr * radPx;
      float w = i == 0 ? 3.0 : 1.0;
      vec2 tuv = suv + o * uTexel;
      float dz = uHasHullDepth > 0.5 ? unpackRGBAToDepth(texture2D(uHullDepthTex, tuv)) : texture2D(uDepthTex, tuv).x;
      float ok = step(sDepth - 1e-5, dz);
      seen += w * ok;
      wsum += w;
      if (i == 0) centerOk = ok;
    }
    sVis = seen / wsum;
    sVis = pow(smoothstep(0.08, 0.98, sVis), 1.65) * mix(0.0, 1.0, centerOk * 0.92 + 0.08 * sVis);
  }
  float volT = occ;
  if (uHasVolOcc > 0.5) {
    float tStar = texture2D(uVolOccTex, suv).r * 2.0;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.5707963 + 0.785398;
      tStar += texture2D(uVolOccTex, suv + vec2(cos(a), sin(a)) * uTexel * max(radPx * 0.5, 2.0)).r;
    }
    tStar /= 6.0;
    volT = min(tStar, occ);
  }
  float dustVis = pow(smoothstep(uFlareTLo, uFlareTHi, volT), uFlareGamma);
  return dustVis * sVis;
}

void main() {
  vec4 base = texture2D(tDiffuse, vUv);

  // --- structure visibility: per-frame depth test of the star disc against
  // the opaque megastructure prepass. Metal in front → flare fully gated
  // (never half-strength "辉光只挡一半"). Fallback: CPU uStructOcc.
  float sVis = uStructOcc;
  if (uHasDepth > 0.5) {
    float seen = 0.0, wsum = 0.0;
    float centerOk = 1.0;
    // 5-tap disc (centre + 4 ring) — primary star only; companions never sample this.
    for (int i = 0; i < 5; i++) {
      float a = float(i) * 1.5707963;
      float rr = i == 0 ? 0.0 : 0.55;
      vec2 o = i == 0 ? vec2(0.0) : vec2(cos(a), sin(a)) * rr * uStarRadPx;
      float w = i == 0 ? 3.0 : 1.0; // centre dominates — half-cover must not leave half flare
      vec2 tuv = uStar + o * uTexel;
      float dz = uHasHullDepth > 0.5 ? unpackRGBAToDepth(texture2D(uHullDepthTex, tuv)) : texture2D(uDepthTex, tuv).x; // pc25f: rings never gate flare
      float ok = step(uStarDepth - 1e-5, dz); // background or metal behind star
      seen += w * ok;
      wsum += w;
      if (i == 0) centerOk = ok;
    }
    sVis = seen / wsum;
    // Soft continuous bury — no hard half-disk, no dither rings at the occlusion shoulder
    sVis = pow(smoothstep(0.08, 0.98, sVis), 1.65) * mix(0.0, 1.0, centerOk * 0.92 + 0.08 * sVis);
    sVis = min(sVis, uStructOcc); // no residual floor through dens/metal
  }

  // --- luminance probe around the star core (HDR) — low threshold so a dim
  // star still gets a findable flare when nothing blocks it ---
  float vis = 0.0, vw27 = 0.0, va27 = 0.0; // pc27c: skip ring-occluded probe taps
  for (int i = 0; i < 7; i++) {
    float a = float(i) * 1.0471976;
    vec2 puv = i == 6 ? uStar : uStar + vec2(cos(a), sin(a)) * uTexel * 3.5;
    float w = i == 6 ? 2.0 : 1.0;
    float L = lum(texture2D(tDiffuse, puv).rgb);
    va27 += w * L;
    float keep = 1.0;
    if (uHasDepth > 0.5 && uHasHullDepth > 0.5) {
      float dFull = texture2D(uDepthTex, puv).x;
      float dHull = unpackRGBAToDepth(texture2D(uHullDepthTex, puv));
      keep = (dFull < uStarDepth - 1e-5 && dHull >= uStarDepth - 1e-5) ? 0.0 : 1.0;
    }
    vis += w * keep * L;
    vw27 += w * keep;
  }
  vis = vw27 > 0.5 ? vis * 8.0 / vw27 : va27;
  // dens-in-front: CPU scalar + half-res dens/α proxy (no expensive full OD)
  float volT = uOcclusion;
  if (uHasVolOcc > 0.5) {
    // pc21: lens flare lives in the lens — gate by dens AT THE STAR (LOS) only, never per-pixel.
    // 5-tap star-disc average so a single noisy dens texel can't pop the whole flare.
    float tStar = texture2D(uVolOccTex, uStar).r * 2.0;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.5707963 + 0.785398;
      tStar += texture2D(uVolOccTex, uStar + vec2(cos(a), sin(a)) * uTexel * max(uStarRadPx * 0.5, 2.0)).r;
    }
    tStar /= 6.0;
    volT = min(tStar, uOcclusion);
  }
  float dustVis = pow(smoothstep(uFlareTLo, uFlareTHi, volT), uFlareGamma); // pc24d: only the densest gas (hides the megastructure) kills flare
  // Hard kill only when structure truly buries the star
  if (uStructOcc < 0.04) sVis = 0.0;
  vis = (0.35 + 0.65 * smoothstep(0.25, 1.8, vis / 8.0)) * uOnScreen * dustVis * sVis;

  vec2 d = (vUv - uStar) * vec2(uAspect, 1.0);
  float r = length(d);
  vec3 f = vec3(0.0);

  // pcDustJwst3d: very short desaturated anamorphic — bright peak, tiny extent
  float sy = abs(d.y), sx = abs(d.x);
  float streak = exp(-sy * sy * 260000.0) * (0.70 * exp(-sx * 7.5) + 0.30 * exp(-sx * 18.0));
  f += streak * vec3(0.96, 0.95, 0.96) * 0.070;

  // pcDustJwst3d: PSF impostor owns shape; analytic = needle assist near core only
  float psfR = max(uPsfScale, 1e-4);
  vec2 psfUv = d / psfR * 0.5 + 0.5;
  vec4 psf = (psfUv.x > 0.0 && psfUv.x < 1.0 && psfUv.y > 0.0 && psfUv.y < 1.0)
    ? texture2D(uPsfTex, psfUv) : vec4(0.0);
  // pcDustJwst4: thinner softer needles, near-neutral (no hard RGB split)
  // pcDustJwst7: three equal-angle lines at 0/60/120 (hex), analytic thin needles
  // pcJwst10: PRIMARY JWST diffraction spikes — dominant + longest in frame, crisp,
  // smooth 1/r x (1-t)^2 fade, same 0/60/120 set as field spike stars, + faint vertical pair
  // Primary: lenMul=1, ampMul=1. JW10_LEN 0.42 and JW10_AMP 5.0 unchanged.
  vec2 dp = d / max(uTexel.y, 1e-6);       // pixels
  f += jw10Spikes(dp, 1.0, 1.0);
  f += psf.rgb * psf.a * 1.75;

  // glare core — small extent, HIGH intensity
  vec3 fCore = mix(vec3(0.97, 0.90, 0.84), vec3(1.0, 0.99, 0.97), exp(-r * 130.0))
       * (1.05 * exp(-r * 110.0) + 0.18 * exp(-r * 32.0) + 0.03 * exp(-r * 9.0));
  f += fCore;

  // iridescent halo ring (subtle — no purple plate fringe)
  float ringR = 0.32, ringW = 0.05;
  float x = (r - ringR) / ringW;
  f += oilRamp(x * 0.5 + 0.5) * exp(-x * x * 1.6) * 0.012 * uIriFlare; // pc24c: ring back (10-05 strength) as trial

  // ghosts along the optical axis — ref magenta / cyan / gold / violet
  vec2 axis = vec2(0.5) - uStar;
  float edgeFade = (1.0 - smoothstep(0.15, 0.75, length(axis))) * uIriFlare; // pc24c: ghosts back (10-05), dialable
  f += ghost(vUv, uStar + axis * 0.45, 0.030) * vec3(0.020, 0.780, 1.000) * 0.02 * edgeFade;
  f += ghost(vUv, uStar + axis * 0.80, 0.060) * vec3(1.000, 0.187, 0.470) * 0.028 * edgeFade;
  f += ghost(vUv, uStar + axis * 1.30, 0.020) * vec3(0.690, 0.200, 1.000) * 0.035 * edgeFade; // orchid, no gold cream
  f += ghost(vUv, uStar + axis * 1.60, 0.095) * vec3(0.464, 0.150, 1.000) * 0.045 * edgeFade;
  f += ghost(vUv, uStar + axis * 2.10, 0.045) * vec3(0.079, 0.710, 1.000) * 0.025 * edgeFade;
  f += ghost(vUv, uStar + axis * 2.50, 0.140) * vec3(0.111, 0.568, 1.000) * 0.014 * edgeFade;

  // --- lens dirt: dust/smudge modulates flare; bright scene pixels reveal grit ---
  // packed texture: R=smudge, G=dust specks, B=combined dirt amount
  vec3 dirtSamp = texture2D(uDirtTex, vUv).rgb;
  float dirtAmt = dirtSamp.b;
  float dustSpeck = dirtSamp.g;
  float smudge = dirtSamp.r;
  // dirt only blooms where the analytic flare / scene is bright (dirty glass look)
  float sceneBright = smoothstep(0.35, 2.2, lum(base.rgb) + lum(f) * vis * 0.5);
  vec3 dirtGlow = vec3(0.86, 0.88, 0.90) * (0.55 * smudge + 1.1 * dustSpeck); // pc19 neutral // cool cyan grit, no cream
  // modulate flare through dirty glass (attenuation + highlight scatter)
  float dirtMask = mix(1.0, 0.55 + 0.9 * dirtAmt, uDirt);
  f *= dirtMask;
  fCore *= dirtMask;
  f += dirtGlow * sceneBright * uDirt * 0.55 * vis; // no 0.15 floor when star buried

  // --- screen-space god rays (8 taps; multi/perf sets uRays=0 so this is free) ---
  vec3 rays = vec3(0.0);
  if (uRays > 0.0 && uOnScreen > 0.0) {
    const int N = 8;
    vec2 delta = (vUv - uStar) * (0.92 / float(N));
    // Tiny temporal-ish jitter only — large spatial dither made circular leak rings on occlusion
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 0.25;
    vec2 uv = vUv - delta * jit;
    float decay = 1.0;
    for (int i = 0; i < N; i++) {
      uv -= delta;
      vec3 c = min(texture2D(tDiffuse, uv).rgb, vec3(3.0));
      float nearCore = exp(-length((uv - uStar) * vec2(uAspect, 1.0)) * 9.0);
      rays += c * smoothstep(1.2, 3.0, lum(c)) * decay * nearCore;
      decay *= 0.92;
    }
    rays *= uRays / float(N) * uOnScreen * dustVis * sVis;
    rays *= mix(1.0, 0.7 + 0.6 * dirtAmt, uDirt * 0.5);
  }

  // pc21: NO per-pixel metal kill — flare is camera-side and paints over hulls when the star
  // is visible. Metal truly in front of the star is handled by sVis (star-disc depth test).
  float pixHull = 0.0;
  if (uHasDepth > 0.5) pixHull = texture2D(uDepthTex, vUv).x < 0.99999 ? 1.0 : 0.0;
  vec3 fOut = f - fCore * ((1.0 - uHullVeil) * pixHull);
  // Companions: same spike + PSF shape, smaller and dimmer. Not gated by the primary's vis.
  vec3 compSp = vec3(0.0);
  for (int ci = 0; ci < 4; ci++) {
    if (float(ci) >= float(uCompN)) break;
    float on = uCompOn[ci];
    if (on < 0.001) continue;
    vec2 cd = (vUv - uCompUv[ci]) * vec2(uAspect, 1.0);
    vec2 cdp = cd / max(uTexel.y, 1e-6);
    float lenMul = max(uCompLen[ci], 1e-3);
    float amp = uCompAmp[ci] * on;
    float cRad = max(uStarRadPx * lenMul, 2.0);
    float cVis = compDiscVis(uCompUv[ci], uCompDepth[ci], cRad, uCompOcc[ci]);
    compSp += jw10Spikes(cdp, lenMul, amp) * cVis;
    float psfRc = max(uPsfScale * lenMul, 1e-4);
    vec2 psfUvc = cd / psfRc * 0.5 + 0.5;
    vec4 cpsf = (psfUvc.x > 0.0 && psfUvc.x < 1.0 && psfUvc.y > 0.0 && psfUvc.y < 1.0)
      ? texture2D(uPsfTex, psfUvc) : vec4(0.0);
    compSp += cpsf.rgb * cpsf.a * 1.75 * amp * cVis;
  }
  gl_FragColor = vec4(base.rgb + (fOut * vis * uFlare) * uTint + compSp * uFlare * uTint + rays, base.a);
}
`,
};

const GrainShader = {
  name: 'NebulaFilmGrainShader',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrain: { value: 0.045 },
    uVignette: { value: 0.28 },
    uRes: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */ `
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uGrain;
uniform float uVignette;
uniform vec2 uRes;
varying vec2 vUv;

float h12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  float fr = floor(uTime * 24.0);
  vec2 px = floor(vUv * uRes);
  float n = h12(px + fr * vec2(17.0, 59.0)) + h12(px * 1.37 + fr * vec2(-31.0, 7.0)) - 1.0;
  vec3 g = vec3(n) + 0.2 * vec3(h12(px + fr * 3.1) - 0.5, 0.0, h12(px - fr * 5.7) - 0.5);
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  // Grain only on brighter gas/highlights — mid/dark metal must stay smooth (no stipple bleach)
  float amt = uGrain * smoothstep(0.12, 0.55, l) * (0.20 + 0.80 * smoothstep(0.40, 0.95, l));
  c.rgb = max(c.rgb + g * amt, 0.0);
  vec2 q = vUv - 0.5;
  c.rgb *= 1.0 - uVignette * dot(q, q) * 2.0;
  gl_FragColor = c;
}
`,
};

export function createLensFlarePass() {
  const pass = new ShaderPass(LensFlareShader);
  pass.uniforms.uDirtTex.value = getDirtTexture();
  pass.uniforms.uPsfTex.value = getJwstPsfTexture();
  _liveFlarePasses.push(pass);
  return pass;
}

export function getJwstPsfTextureExport() { return getJwstPsfTexture(); }

export function createGrainPass() {
  return new ShaderPass(GrainShader);
}

const BloomMetalKillShader = {
  name: 'NebulaBloomMetalKillShader',
  uniforms: {
    tDiffuse: { value: null },
    tScene: { value: null },   // pc19: pre-bloom HDR scene (SavePass)
    uHasScene: { value: 0.0 },
    uDepthTex: { value: null },
    uHasDepth: { value: 0.0 },
    uSpill: { value: 0.05 },   // tiny neutral bloom spill over hull (no chroma)
    uVisAlpha: { value: 1.0 }, // pc23b: weight kill by hull visibility in scene alpha
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */ `
uniform sampler2D tDiffuse;
uniform sampler2D tScene;
uniform float uHasScene;
uniform sampler2D uDepthTex;
uniform float uHasDepth;
uniform float uSpill;
uniform float uVisAlpha;
varying vec2 vUv;

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  if (uHasDepth > 0.5) {
    // pc19: centre pixel only — exact hull coverage, no dilated echo rings.
    float metal = texture2D(uDepthTex, vUv).x < 0.99999 ? 1.0 : 0.0;
    if (metal > 0.5) {
      if (uHasScene > 0.5) {
        vec4 s4 = texture2D(tScene, vUv);
        vec3 s = s4.rgb;                                // star-lit hull as rendered
        float bl = lum(max(c.rgb - s, 0.0));            // bloom that landed on the hull
        float vis = uVisAlpha > 0.5 ? clamp(s4.a, 0.0, 1.0) : 1.0; // pc23b hull visibility
        c.rgb = mix(c.rgb, s + vec3(min(bl * uSpill, 0.02)), vis); // achromatic, capped spill
      } else {
        float L = lum(c.rgb);
        c.rgb = vec3(min(L, 0.05));
      }
    }
  }
  gl_FragColor = c;
}
`,
};

export function createBloomMetalKillPass() {
  return new ShaderPass(BloomMetalKillShader);
}

export function updateBloomMetalKill(pass, depthTex, sceneTex = null) {
  if (!pass?.uniforms) return;
  const u = pass.uniforms;
  u.uDepthTex.value = depthTex || null;
  u.uHasDepth.value = depthTex ? 1 : 0;
  u.tScene.value = sceneTex || null;
  u.uHasScene.value = sceneTex ? 1 : 0;
}

const _ndc = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _toStar = new THREE.Vector3();

/**
 * Per-frame: project the star into the flare pass uniforms.
 * opts.depthTex  opaque depth prepass (nebula.getDepthTexture()) — exact occlusion
 * opts.coreRadius world radius of the star core disc (for the depth taps)
 */
export function updateLensFlare(pass, camera, starWorld, width, height, opts = {}) {
  const u = pass.uniforms;
  u.uAspect.value = width / height;
  u.uTexel.value.set(1 / width, 1 / height);
  camera.getWorldDirection(_camDir);
  _toStar.copy(starWorld).sub(camera.position);
  const inFront = _toStar.dot(_camDir) > 0;
  _ndc.copy(starWorld).project(camera);
  const sx = _ndc.x * 0.5 + 0.5;
  const sy = _ndc.y * 0.5 + 0.5;
  u.uStar.value.set(sx, sy);
  const out = Math.max(Math.abs(_ndc.x), Math.abs(_ndc.y));
  u.uOnScreen.value = inFront ? THREE.MathUtils.clamp((1.05 - out) / 0.15, 0, 1) : 0;
  // star window depth (standard perspective depth; matches the prepass)
  u.uStarDepth.value = THREE.MathUtils.clamp(_ndc.z * 0.5 + 0.5, 0, 1);
  if (u.uDepthTex) {
    const tex = opts.depthTex || null;
    u.uDepthTex.value = tex;
    u.uHasDepth.value = tex ? 1 : 0;
  }
  if (u.uHullDepthTex) {
    u.uHullDepthTex.value = opts.hullDepthTex || null;
    u.uHasHullDepth.value = opts.hullDepthTex ? 1 : 0;
  }
  if (u.uVolOccTex) {
    const vtex = opts.volOccTex || null;
    u.uVolOccTex.value = vtex;
    u.uHasVolOcc.value = vtex ? 1 : 0;
  }
  if (opts.volOccScalar != null && u.uOcclusion) {
    // prefer tighter of CPU scalar vs existing (main already sets uOcclusion)
    u.uOcclusion.value = Math.min(u.uOcclusion.value, opts.volOccScalar);
  }
  // projected core radius in px (offset the star along camera-right)
  const rW = opts.coreRadius ?? 0.6;
  _right.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(rW).add(starWorld).project(camera);
  const rpx = Math.hypot((_right.x - _ndc.x) * 0.5 * width, (_right.y - _ndc.y) * 0.5 * height);
  u.uStarRadPx.value = THREE.MathUtils.clamp(rpx, 2, 80);
}
