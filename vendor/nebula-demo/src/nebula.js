/**
 * Static volumetric nebula wrapped around the megastructure (星云缠绕 mode).
 *
 * Pure black backdrop. No sky sphere, no far nebula: density is cut to zero
 * outside ~1.95 x the structure radius and inside the star's core.
 *
 * Techniques (see README / docs for sources):
 *  1. Bounded volume raymarch: one back-faced sphere proxy, ray/sphere clip
 *     (Duke "Dusty nebula 4" / Gaia Sky nebula style), clipped again against
 *     the scene depth buffer so the cage correctly occludes / is occluded.
 *  2. Inigo Quilez domain warping: f(p + 4r), r = fbm(p + 4q), q = fbm(p),
 *     in 3D, plus a ridged multifractal on the warped domain -> wispy filaments.
 *     The envelope (shell + two tori matching the cage rings) is itself warped,
 *     so the nebula hugs the structure without looking like a sphere.
 *  3. Emission + absorption integration, Beer-Lambert with the
 *     energy-conserving per-step form from Hillaire (Frostbite):
 *       T_step = exp(-sigma_t*dt);  L += T * Lsrc * (1 - T_step)
 *  4. Light from the central star inside the volume: inverse-square falloff,
 *     baked self-shadow transmittance toward the star, Henyey-Greenstein
 *     forward scattering (silver lining when backlit), iq directional-derivative
 *     rim, and a dust-attenuated glow halo around the star.
 *  5. Optics (runtime, physics-first — not palette-stop mixes):
 *       - Chromatic extinction σ_RGB≈(0.75,1.0,1.32); shadow = pow(T,σ);
 *         Frostbite per-channel stepT = exp(-σ dens dt).
 *       - Thin-film OPD → iq cosine spectrum (thickness from w/fil/rim/cosT);
 *         uFilm blends depth-hue gas with film fringe.
 *       - Dual-lobe HG with higher g in B → silver-cyan lining when backlit;
 *         backscatter cooler violet.
 *       - Duke dens→emission (dense darkens body; near-star cyan boost);
 *         dens³ filament emission; low-albedo dust vs ionized gas.
 *       - Clear-gas volumetric shafts (cyan near star).
 *     NO cream/beige/mint. Gas lit only by the central star.
 *
 * The nebula is STATIC: density + star shadow live in a 3D texture.
 * Prefer a prebaked volume (public/volumes/nebula-*.bin) so load is instant;
 * otherwise the GPU bakes once at runtime (async, chunked).
 * Prebake default: 128^3. Raymarch: cinematic 64 steps, perf 28 (multi ≥28/20 floor).
 *
 * API: createNebula(_, opts) -> { root, setQuality, setIntensity, setLook, update, dispose, ... }
 * opts.prebaked: { data: Uint8Array, size: number } skips runtime bake.
 * opts.look / setLook(id): runtime look presets (oil|cool|warm|thin|dense) via
 *   shader uniforms — shared density texture, no rebake required.
 * Seed-driven diversity (pickNebulaLook / pickNebulaMorph / applySeedOptics):
 *   colour+optics PLUS VDB morphology presets (filament|lobed|clumpy) via
 *   multi-lobe sample transforms on the shared prebaked dens — no rebake.
 *   Optical reactions — HG lobes, thin-film OPD, chromatic σ_RGB, dust/gas
 *   balance, rim/glow/rays — coupled to the seeded star colour. No new sliders.
 */
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* GLSL: noise                                                         */
/* ------------------------------------------------------------------ */
const NOISE_GLSL = /* glsl */ `
float hash13(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
// iq value noise, 0..1
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x),
        mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x),
        mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
`;

const FBM_GLSL = /* glsl */ `
// Rotate between octaves so lattice artefacts don't line up (iq).
const mat3 OCT_ROT = mat3( 0.00,  0.80,  0.60,
                          -0.80,  0.36, -0.48,
                          -0.60, -0.48,  0.64);
float fbm5(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = OCT_ROT * p * 2.02;
    a *= 0.5;
  }
  return v / 0.96875;
}
// Ridged multifractal (Musgrave-style weighting) -> thin sheets / filaments
float ridgedFbm(vec3 p) {
  float v = 0.0, a = 0.5, w = 1.0;
  for (int i = 0; i < 5; i++) {
    float n = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
    n = n * n * w;
    w = clamp(n * 1.5, 0.0, 1.0);
    v += a * n;
    p = OCT_ROT * p * 2.03;
    a *= 0.5;
  }
  return v / 0.96875;
}
`;

/* ------------------------------------------------------------------ */
/* GLSL: density field (baked once)                                    */
/* ------------------------------------------------------------------ */
const DENSITY_GLSL = /* glsl */ `
uniform float uR;      // structure radius
uniform float uSeed;
uniform float uCoverage;

vec3 rotX(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
}

// Where nebula is allowed to exist: hugs the cage, nothing far away.
float envelope(vec3 p) {
  float R = uR;
  float r = length(p);
  // thick shell around the cage radius
  float shell = exp(-pow((r - 1.05 * R) / (0.42 * R), 2.0));
  // main broken rings are TorusGeometry in the XY plane
  vec2 t1 = vec2(length(p.xy) - 1.0 * R, p.z);
  float tor1 = exp(-dot(t1, t1) / (0.25 * R * R));
  // meridian bands: tilted ~75deg about X
  vec3 pb = rotX(p, -3.14159265 / 2.4);
  vec2 t2 = vec2(length(pb.xy) - 1.05 * R, pb.z);
  float tor2 = exp(-dot(t2, t2) / (0.1444 * R * R));
  // Prefer ring/torus dens; spherical shell was mint thunder ball (≤0.18 vs tori)
  float env = max(shell * 0.18, max(tor1, tor2 * 0.90));
  // heavier underside (refs: bottom occlusion)
  env *= 1.2 - 0.55 * smoothstep(-0.9 * R, 0.9 * R, p.y);
  // hard outer cut (no far sky) + clear star core
  env *= smoothstep(1.95 * R, 1.5 * R, r) * smoothstep(0.4 * R, 0.7 * R, r);
  return env;
}

// x: density 0..1, y: colour/warp param 0..1, z: filament mask 0..1
vec3 densityField(vec3 p) {
  vec3 x = p / uR * 1.3 + vec3(uSeed);
  // --- iq domain warping, 3D ---
  vec3 q = vec3(fbm5(x),
                fbm5(x + vec3(5.2, 1.3, 2.8)),
                fbm5(x + vec3(1.7, 9.2, 4.1)));
  vec3 xr = x + 3.0 * q;
  vec3 r = vec3(fbm5(xr + vec3(1.7, 9.2, 3.3)),
                fbm5(xr + vec3(8.3, 2.8, 6.1)),
                fbm5(xr + vec3(4.4, 7.1, 0.5)));
  float f = fbm5(x + 3.5 * r);

  // envelope evaluated in a warped domain -> organic, non-spherical boundary
  float env = envelope(p + (r - 0.5) * uR * 0.8);

  // filaments: ridged noise on the warped domain
  float fil = ridgedFbm(x * 1.9 + 2.5 * r);
  float film = fil * fil * fil * smoothstep(0.05, 0.45, env);

  float fr = smoothstep(0.35, 0.72, f);
  float cov = env * 1.1 + fr * 0.95 - uCoverage;
  float dens = smoothstep(0.0, 0.35, cov);
  dens += film * film * film * 0.9;     // fine wisps add a bit of dust

  // iq: reuse warp internals for colour variation
  float colParam = clamp(length(q) * 0.9 + r.y * 0.6 - 0.6, 0.0, 1.0);
  return vec3(clamp(dens, 0.0, 1.0), colParam, film);
}
`;

/* ------------------------------------------------------------------ */
/* Bake shaders (render each Z-slice of a 3D render target)           */
/* ------------------------------------------------------------------ */
const bakeVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const bakeDensityFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uSliceZ;      // 0..1
uniform float uHalfSize;    // box half extent (world)
${NOISE_GLSL}
${FBM_GLSL}
${DENSITY_GLSL}
void main() {
  vec3 p = (vec3(vUv, uSliceZ) * 2.0 - 1.0) * uHalfSize;
  vec3 d = densityField(p);
  gl_FragColor = vec4(d.x, d.y, 1.0, d.z);
}
`;

// Pass 2: march from each voxel toward the star, store transmittance in B.
const bakeLightFrag = /* glsl */ `
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform float uSliceZ;
uniform float uHalfSize;
uniform sampler3D uDensityTex;
uniform vec3 uStarLocal;
uniform float uExtinction;
void main() {
  vec3 uvw = vec3(vUv, uSliceZ);
  vec3 p = (uvw * 2.0 - 1.0) * uHalfSize;
  vec4 s = texture(uDensityTex, uvw);
  const int LS = 48;
  float dist = length(uStarLocal - p);
  float ds = dist / float(LS);
  float tau = 0.0;
  for (int k = 0; k < LS; k++) {
    vec3 q = mix(p, uStarLocal, (float(k) + 0.5) / float(LS));
    tau += texture(uDensityTex, q / (2.0 * uHalfSize) + 0.5).r;
  }
  tau *= ds * uExtinction * 0.6;
  // single scattering + cheap multiple-scattering lobe (softer, longer reach)
  float T = exp(-tau) * 0.8 + exp(-tau * 0.25) * 0.2;
  gl_FragColor = vec4(s.r, s.g, T, s.a);
}
`;

/* ------------------------------------------------------------------ */
/* Runtime raymarch shader                                             */
/* ------------------------------------------------------------------ */
// pc19b: 64x64 void-and-cluster blue noise (static per pixel; no TAA needed)
const BLUE_NOISE_B64 = '43A8Go3nv0Eh35AOZeIC9TPaRJNasGlK7tc68ZMTVpor0Wz7iC3Wgr2r/NoJZn3WEbKGaZwlWqcOMmCPeyihXCCCtV/TdKVm7FKxNv+BKZZrpgeBJtIXg79iJn5F4PjAYRA4q5xE8ZUKyVyFHsXvPlr5LRq4CYDcTfga4lP/kkfuMKPyVBI2uIoqzXanQFu/Hudi8MFx9i6nBJ7NaS8Bg7DqfdwGxWQg4UsxouVQjAOX3KlQ5c89bsmynUO8B8ivZtYEySiB9gGeXvEJmBfr0Eh7tDmYCkKN5nX/G7qMTtcdlUcnV3SlOH1rEpRxK6+/I245kHb8mB6JA2mANdlyETuXd0WSwdxKfBy+SNa1cIygESviUqreXLdNN1mq6qA8cFvMtecZ97LR6rr1PNBhe0fqxRRer0gw69Un8qkeVoi+UemyGVyobsvmM2eGVC8H+VnHiBrMeiENxpfdEXYj88QJ/oQ0j00AiShXqQfeFv+kC4LaKQXAY6JQt12N5Z/6FSTbbTn+LA4/jqr4Id/FPa3ZbkT9ZzSg2W8ohETQZLMymhNpocPdXpxCHcSBTZs0zGezTJ7vheF3FDvGCkgsz4NeowmKzprgulgIoHgS7mV/JJa2BJHwsT7sYfm+ClWI4XpR2EMrDm/K/HhlkOm5WYwg8zLRbUAOyv6Xbtd8ZKz2Nrjse1BlIILtKdJEkbueSxbqMVzBTIAXjAKuMOWkGD+8qyHwfbrkNa4Q2S8icwFB4XhUkBu5WYwtrxn0ukECxpBJKMMS8rNMccRirzNYAPfJpHfkDyjVV8qcT3uUbcn4AmPNk1emHoZQlvFGp9H4v5gUrMf6JqTbSoBVJZzmcNUbZ+GgQJLVAzmX/RrldYrVOVOG0Wud9nO7H9Y58SRJjy7qchX6P2jtCcxbthdmgSlf1wdlN3XpAWnQ4jiKD1CZ8HgGsFswdqbhEIVP18Ala7ILILpCrBMvRONqDrld23eiTji2BYzXLbxyO4ef40yxPO6hSIe0mUK9EqhdxLIvqlg9zvyDyB30V7lsLZ8OQ+iVY/yPNep+mGD7qILNG6wMwuOCm8lNrHudId0F8zMNy4oie+bUF2D4M5Twdh/7fwq/jS0Xat9HiiXMQK3tXoCmLcRM3wJa2LUKiipTmUT+hyhaGdolYucTQ/5kxVR3lm39UcEwDVXEI26FB0zWZ0XrI9ubU6sLwGGdffcIjs4b9dkSdaJoxR5Nzz3AA+VzZTvPs2zudzW+WdSBrJEmvdkVqQJnk6fxf9uvzT3mlxTLiGFw9bpBlO811BhScTezTXlZPbaEKfWRduxsn9UzteuUBfVDkwmk9I4LMEsY6DizW+o+0bdyOkmfG1O3J6ZzNbWjSAR84yhytAHlwZnfKb0Dm8oc6EaoOA+sJPZYfBEhqFF+MK/HSh9rt8nvoml+Rx+ahOAZJ4voA2b/jlzA91Ed5xPTOIYcWKRDaIUdX/uIaPAyjtMHWMDcYYMXQo/JX9zDZxPWVoXiO5h0XQPejPnJcjFMYPrHri583Q0yggDSeC7AX6fG9NaO/yuvSdIPp0Pirl9w/3ubLEfMuOKl+ixGnuSN+ymhzRH6J9VAwhAtpgbywJ4JVmzUQ5zEbeJBmrCL+06WC2ZLDnfL6547dMUffgtOJ7QU5IvwDJdoNgOIbww6HrtyAGN9q1OEtZZPZeVYj7B32RaWuiDzTKok8GTcO24i6Hgtt8M4GVcGkPEwVdiTzaDDP2pTsHQoT8J51LnzrXtcQe+0R+cVNfQceK/RI0QSOuyATjaJEl/Qkw9UGZ8Gz6xA3aBdldp/vN9itaL4FzbyhR/UATf52RztqlcjlU3o0pwz2STBjKFtyOo4m4Hdaswpp/fK4LB5OIS7yn7zXL2DFO6HI/dpqU0mFYdGbbx4SmLpqZLHf6FejkAQ32QuBsQWgpJqWAXgXCoISr8N/rdaixxlAXAs6gr9SSu14EaQMVVvAq5CDC/zb8vqACtb5AiZMHFaFka7CMww/oO/popsVP0LqfXPPbh9+I5gcTGhS+bAPZxSvaFa1qdylhAkatj9xUrU5I3GoD96rpnPi6XWE8r9tt4rZ+d6tGxGGfA5s95EySx4Sx+X26Ua0+ggkwZzr9p++RhCjR9lNVLI7aCzHJgrdbpWgR3XDlM6/BpBuH1PIj+G9JpPIKWR2VvPdiSiG2K8nuiHDGdSQayDVcj1FzJeIpDOasHmA/eFPXkFXjuApmEWN/1ktJHhYMJyJu1njaEFrnUP0Tz2ASqeDUvnlH/uNxRvsM0y7cMAOrLYQofE8EqrB9w6erDQE6fBTOTTDPXokwTOSCXvMQuD261YMsDx0F02wolh3VXFfvpltwTQUY3YVkD5JHmSbPspemSlCpl25C+GTp0pW9ts+iaJbrZPQMGr3nKGo7xqnUoDld4RR2zkJaDuFbhzrjaNzCw+cKsm9ALFYJ65FtpbnBzkUNE5uxNZt/IO6ZAyG5WwM5vLIX1pGppZEUDNHfM3zvl3IIOUDLRLfC+XRB/kFadY8N8Ruph8qBuJReYLyou+D3DsJWP/lm4hxHRFt/FjCulZFN8wivApuffje0+rhxhhtjqp1lb1yWjiCM7xUG6+hx56X0YuauA203NTpTdK8zCqkIDJRNekO2GqzVV+PsdGeP+kXsXUUDaOAl4r6W/GoVLrwix0PhmPWKqEYKEG20Waw/+Lz+xPD/yyJ+9qf7XVQVcBsR2KCt/4hQAq4aPXh7sDkLBDCHWoaMex2ZMKQCiPCGP7nQGu1CL+vzwqfPgxDa44B6MhvpNdg8IalwVfIZ7h9jR4UrouSxiavm8QH2grUTntGIL63CGcRxS+Vf/T4Ed9HYm76UY0cw3elbTNW2vX53RXgT+tBjHXQ+HL/HcRvGWYzvFpknbT6olN+ZSr8sJz0WSVvA08fvYydaWCaBWwyDfcXWuAmaZNZ+wgTqmRJkm4F/TLZuigcFaLqDVQiNIpShXkJceoP2CyMs48WtwOnSLkLkpc69OKZOEfuTWacOinTynLGvbYFMeKAHPxFYTIYpXdJHlLFPW7ECdoses9cauEnQRY/Q4h8Ah9uBiARYlWtqTNcaooUgXK7EwN9CZaBpXvDbVVLHusRTO43jyf+jECpTmN0LCUPHzmwxiVBd7CX0K0NH/cn5Fj426l6Mcz/AB8HZAQwbORPp1fiM/BjEPTcYRBw5HpXvzUgGMLVa/VcFG96xwuYgHSTZ3zXH4j+xHt2Y7AblI/wh9LLAZfrddpP/TlOGf7G3opst47eRr8rjOg4GYeOgmWJaHG6ngfRIf3DVpt4cb+h3ItQ822T6IveGVKGivOpoH80pvzd5ITTr2bVYLbSKPW8W0AVKRmvA9f8gaxd9C+cFcYSS27mOPEKrGcgUWiVKwe2wuNbDnTk7sKqvfiAl0TNYxTuz0g74bSJQjKLHMJV8MYl/Yu10t/xydRi/mkTeOz9pDTawhcF3o+8MEkEjfuZr6j+RPphhtU1ps7d7WU23OxF2jdyKNyM7FhqJTjuIkzSq2D4yKR6j2Z2BlELhCFNgN8qj7+jqjYZgaM3Xa3B5JKejOtYsRB9GwiiE7sLUbGB+aEKklcEeH/dxbyQh9oz+d1Pgi2bBWrdF265WmZ2Mlm7CNTyTTqTc0wVvmZ01vmxyZY3QR2KuKyy2EOv2r0VqE49q4ElrlBjU+/Nlyq/ZsPvWDJnFfUMf/KAX6v9BxaRZ/dD7aCIXGhFbNsSCuEPRXyiLtOl6aBBzX/nxzjgCPRlV56zO1qINQCnYTYC3wsVR35iUXxDoZMIpE5UiV1j8Euh3RhmgC79ZI6yxypaNqvb50e/NgWXUmSetOtiw+5cUIa2lE1p3/pLstv7EfHj9ylNNEndqW/4m6i79G9pgj7rxXO90njP13dhuwLxf2WATTMQWguyPG+5iVSQTRgpv0JwIwm+AvCVWWwGye5YzrvbX4Dr+U7ZAq0QhdjMeNAbU/nOacoxX4RJHOjU30jRlntfwy1j3M7EaNvAMfV6ylO3WagtHJGkqI8+oxTmgWuFkm7WpEZUJoq93vbiZgRgdUhllsJbY2x1Uy/MeBiuI3BpdZL56lVhdpjufiXGXWRyIMx6BJb1eMYeQzcznT2gsqe6Ndp+sjei8JOBcdXtetgxXq62u1SNPxnlAT1PRDlLXQSYifPBB+xRS6BWkizBTupHXk+yIYpt+5Jpy9A4SJWLQ0/Ibd/EF01qWso+Ug1qwItRYUcmwymG9Kuh53Paxz6mYfyNp/7kukT4J/A9GPiVvK9mPsEN21ZxH9hEr1olP55i6kyR3LVG+6f33Udm4f+0qLzYsx04lY6cCJJs4FUOce2W3u+alB1xTwk2H0Wm9BrDktirZ/RIpcAs/KIRqzVwGDunAH1lrFAhA+80GYUTnENO7gnQryC7sNb2gzsqd9HFwnbQSrRCYqta1IviUMosowu333pQ4r93Tmfzxs0Bk0T0FThviNRzmAvkD/vsuKUWK19548CmiwU/nkylGQli2+r6pUZ76Nc/hDppLr6CHXrxB9TCrwWZ1Enc1nrbZnfdCiFZDqPeucE9lOmeyc3vyDbElH6atdLpI+5QssAvffUMVSFY7RIMcyWA3HIXtxQojzXknH0MqvIkuUPv4HzPK65GqPMaxa3o3HC2Qteyor4ZaDGNB2yYOYHax3yo057niDLvwLgeh6CP7VKIDaTGINnEqjOXITZCHxJsSykIFqO+EXpCf8yR98iORmF60kEdSxFhqp4yj2A0FTghF42FGdD/HM4m/XB1mPh9XzTre+9/jC3SCSZQLod92VBytgEacYweVCsxJR/Y5z8uWqqnea21AfrWQ30IjSwmSrC2O22khCoJldrEakqhhafZStGAVl83wzodvFYot6LDJV5TOUXmNokiVvzDNRRjkIq0Bs6VJNtKNmOvKFw+UgYdK0FheVM3tCOQuxQk75WB+iLb82bP45rpRjKKm400VT7szOngFa0b+QUPiuoyADieVnygA7A/z+cTWQTiMUJ6Y8+V8YrX3y6GbF3Cjdvz7I6xh7ktCX3w1E4s5EFgL0WbCTvwQ3TOwKezWq47HE0shKYw2jcpR59sTDw20BY0mai/iFumjoM+THayKD9HETuXaR+TxLSYgSJ3V/7S+esPuCeXkSR+mTtvH5OmBddg/baTCOMMkhg5RjCAXqsI7h/L0zZtPDLo2mIWSJi3i+XeSYM+5M3dqsv7nsU0qQlYY/EA4ZyHiymRxoz/YjjRyaiZjyt+AO2zIlX0m2Q5jiW4BWqeQgcglHtAJpIf6yKUtjDabDaWvOcRrwjmT1yEO94L0/W57fLdoveXyPUB7XGkArPd+Sebu0QmDb3Thlh8wVVzo1kROAmrT7muPIGvQ/4nUktBoPGFm/VT67GiFO2zBr9oTcPl1QLr8NwqD547lAeu10VUjwndkWouSqgyXVDwus19r6VdMPSE2w3zg==';
let _blueNoiseTex = null;
function getBlueNoiseTex() {
  if (_blueNoiseTex) return _blueNoiseTex;
  const bin = atob(BLUE_NOISE_B64);
  const data = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
  const tex = new THREE.DataTexture(data, 64, 64, THREE.RedFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.unpackAlignment = 1;
  tex.needsUpdate = true;
  _blueNoiseTex = tex;
  return tex;
}

const volVert = /* glsl */ `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const volFrag = /* glsl */ `
precision highp float;
precision highp sampler3D;
#define MAX_STEPS 128
#define MAX_LOBES 5
#define MAX_STARS 4

uniform sampler3D uVol;
uniform sampler2D uDepth;
uniform float uUseDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform vec3 uCamForward;

uniform vec3 uCenter;      // root world position (lobes / stars are root-local)
uniform vec3 uProxyC;      // proxy sphere centre (root-local)
uniform float uBoundR;     // proxy sphere radius
uniform float uHalfSize;   // 3D texture half extent
uniform float uR;          // structure radius
uniform float uExtinction;
uniform float uEmission;
uniform float uRim;
uniform float uGlow;
uniform float uIntensity;
uniform int uSteps;
uniform float uDetail;
uniform float uFilm;
uniform float uFilmLook; // pc24b: look's uncapped film strength (pre-pc12c 10-05 look)
uniform float uPc24Iri;
uniform float uPc25Hue; // pc25c thin-film hue drift amplitude (rad)
uniform float uPc26Hue; // pc26c density-opposed hue offset amplitude (rad)
uniform float uPc26Gain; // pc26c 1 - normalised palette hue spread (JS)
uniform vec4 uPc26Th; // pc26c thickness drive: dens smoothstep lo/hi, viewTau mix, w mix
uniform float uPc27Guard;    // pc27d: 1 = thin-edge sat cap + lime guard
uniform float uPc27ThinSat;  // pc27d: HSV saturation ceiling on thin edges
uniform float uPc27LimeBack; // pc27d: strength of the sour (yellow-green) push-back, 1 = full
uniform float uPc28Steer;    // pc28b: 1 = one-way (cyan-ward) steering of green-band hues
uniform float uPc28GreenAmp; // pc28b: max one-way shift as a multiple of the rotation amplitude A
uniform float uPc28Off;      // pc28b: offset (x A) added before clamping to [0, amp*A] (slope 1 kept)
uniform float uPc27SourD;    // pc27d: min hue distance (0..1 turn) to 105 deg that the rotation may reach
uniform float uPc24SatMax; // pc24b chroma ceiling when uPc24Iri=1  // pc24b: 0 = pc23 iridescence, 1 = restored 10-05 oil-film iridescence (colour only)       // thin-film iridescence strength 0..1
uniform float uRays;       // clear-gas star in-scatter (volumetric shafts)
uniform float uSat;        // gas palette saturation
uniform float uBaked;      // 0 until 3D bake finishes
uniform float uDensScale;  // thin / dense veil (runtime, no rebake)
uniform float uHueBias;    // <0 lean to palette core, >0 lean to palette deep
uniform float uWrapTight;  // >1 hug structure tighter (sample remap)
// Seed-driven optical reactions (no rebake):
uniform vec3  uSigmaRgb;     // chromatic extinction ratios
uniform float uFilmOpd;      // thin-film OPD fringe scale
uniform float uHgFwd;        // forward HG g mean (~0.78)
uniform float uHgBack;       // back HG g mean (~-0.36)
uniform float uHgFwdW;       // forward lobe weight (~0.72)
uniform float uDustMul;      // dark-dust albedo multiplier
uniform float uGasEmit;      // ionized-gas emission vs dust balance
uniform float uPhaseBoost;   // overall scatter phase strength

// Multi-lobe layout: the ONE baked shell is instanced per star (+ a wide
// envelope lobe for multi-star civs), each with its own rotation /
// anisotropic scale / hue shift. Soft union of densities -> nebula spreads
// across the whole system instead of hugging star 0. No rebake.
uniform int   uLobeCount;
uniform vec3  uLobeC[MAX_LOBES];    // root-local lobe centres
uniform mat3  uLobeM[MAX_LOBES];    // local offset -> baked-volume space (rot * 1/scale)
uniform float uLobeW[MAX_LOBES];    // density weight
uniform float uLobeHue[MAX_LOBES];  // hue rotation (rad) -> colour range between lobes
uniform float uLobeLit[MAX_LOBES];  // 1 = baked star-shadow valid (a star sits at centre)
// Every star lights the gas (companions included).
uniform int   uStarCount;
uniform vec3  uStarsPos[MAX_STARS];
uniform float uStarsPow[MAX_STARS];
uniform float uStarsScale[MAX_STARS];
uniform vec3  uStarsCol[MAX_STARS];
uniform float uLite;       // 1 = multi-star lite path (fewer taps / lights)
uniform float uQuality;    // 1 = cinematic rim/detail path; 0 = perf/multi lite
uniform float uStructGlow; // CPU metal×dust gate for star glow (1=clear, 0=buried)
uniform vec3  uLaneSeed;   // pc14 foreground dust-lane noise offset (seeded)
uniform float uLaneAmt;    // pc14 lane extinction strength
uniform float uLaneBright; // pc14 lane lit-dust brightness
uniform vec3  uRadFade;    // pc15 gas emission radial falloff (inR, outR, floor) in uR units
uniform vec4  uLaneFade;   // pc15 lanes: (openIn, openOut, metalIn, metalOut) in uR units
uniform float uLaneOpenEmit; // pc15 lane lit-dust emission over OPEN pixels (no metal behind)
uniform float uLaneMetalEmit; // pc15b lane lit-dust emission over metal (deck veil)

// Seed palette family (thin -> thick), NOT a fixed cyan/magenta set.
uniform vec3  uPal0;       // near-star / thin core emission
uniform vec3  uPal1;       // thin gas
uniform vec3  uPal2;       // mid optical depth
uniform vec3  uPal3;       // thick / far
uniform vec3  uPalAccent;  // spatial accent (warp-param driven)
uniform vec3  uPalDeep;    // dark dust tint
uniform vec3  uPalSilver;  // backlit lining
uniform float uAccentAmt;
uniform float uHueSpread;  // spatial hue drift across warp param (rad)
uniform float uGreenCap;   // thin-film G clamp (palette dependent)
uniform vec3  uFilmPhase;  // iq cosine phase (palette dependent)
uniform sampler2D uBlueNoise; // pc19b
uniform float uBnScramble; // pc26e
uniform float uEdgeAA; // pc27b: 3x3 depth-coverage silhouette AA for the volume clip
uniform float uEdgeAASharp; // pc27b: 0 = tent coverage, 1 = smoothstep-sharpened
uniform float uPc22Dbg; // pc22 debug view (0 off)
uniform float uPc22Thick; // pc22 dense-core extinction boost
uniform float uPc22Lo;
uniform float uPc23;     // pc23 unified physical path
uniform float uPc23Lmax; // pc23 per-sample in-scatter soft clamp
uniform float uPc23Exp; // pc23e global exposure on unified path (colour only, alpha untouched)
uniform float uPc23NearL; // pc23e near-star luminance-cap raise (screen, applies to all pixels)
uniform float uPc23Edge; // pc23d lobe-box edge density fade start (0.495 = off)
uniform float uPc23Amb;  // pc23 view-independent ambient in-scatter lift // pc22i thick ramp start
uniform float uPc22Bury;  // pc22 thick-front true-volume composite over metal (0 = pc21c)
uniform float uJitAmt; // pcJwst16
uniform float uTaa;      // pcJwst14: 1 = temporal accumulation pass (full quality)
uniform float uTaaMode;  // 0 exact full march, 1 still: reuse exact history where depth 3x3 unchanged, 2 moving: 1/N steps + reprojected blend
uniform sampler2D uTaaHist;
uniform sampler2D uTaaHistD;
uniform mat4  uTaaPrevVP;
uniform float uTaaPhase;
uniform float uTaaN;
uniform float uTaaAlpha;
uniform float uTaaClamp;
uniform float uTaaClampAbs;
uniform float uAdaptSteps; // pcJwst13: 1 = perf quality adaptive steps
uniform float uJw12; // pcJwst12: 1 = lossless perf gates on, 0 = exact legacy path (A/B)
uniform float uStarVis; // pc19e CPU LOS transmittance camera->star (0 buried .. 1 clear)

varying vec3 vWorldPos;
${NOISE_GLSL}

const vec3 HOT_CY = vec3(0.92, 0.97, 1.00); // white-hot — no cream

vec3 saturateCol(vec3 c, float s) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return max(mix(vec3(l), c, s), 0.0);
}

// Rodrigues rotation about the grey axis = cheap hue rotation.
vec3 hueRot(vec3 c, float a) {
  const vec3 k = vec3(0.57735027);
  float ca = cos(a);
  return max(c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca), 0.0);
}
// pc27d helpers: HSV hue (0..1) / saturation, luminance-preserving saturation ceiling, yellow-green band weight
float hue27(vec3 c) {
  float mx = max(max(c.r, c.g), c.b), mn = min(min(c.r, c.g), c.b), d = mx - mn;
  if (d < 1e-5) return 0.0;
  float h = (mx == c.r) ? mod((c.g - c.b) / d, 6.0) : ((mx == c.g) ? (c.b - c.r) / d + 2.0 : (c.r - c.g) / d + 4.0);
  return h / 6.0;
}
float sat27(vec3 c) { float mx = max(max(c.r, c.g), c.b); return mx > 1e-5 ? (mx - min(min(c.r, c.g), c.b)) / mx : 0.0; }
vec3 capSat27(vec3 c, float S) {
  float mx = max(max(c.r, c.g), c.b), mn = min(min(c.r, c.g), c.b);
  if (mx < 1e-5 || (mx - mn) / mx <= S) return c;
  float Lq = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float den = (mx - mn) - S * (mx - Lq);
  float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
  return max(mix(vec3(Lq), c, k), 0.0);
}

float henyeyGreenstein(float cosT, float g) {
  g = clamp(g, -0.90, 0.90); // pc19g: |g| >= 1 is not a phase function (negative lobe / pole)
  float g2 = g * g;
  return (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * cosT, 1e-4), 1.5);
}

void dualLobeHG_RGB(float cosT, out vec3 fwdW, out vec3 backW) {
  // pc19g: keep every channel's g a valid HG lobe (was g_B = gf + 0.08 up to 1.03)
  float gf = clamp(uHgFwd, 0.35, 0.80);
  float gb = clamp(uHgBack, -0.75, -0.05);
  vec3 gF = vec3(gf - 0.08, gf, gf + 0.06);
  vec3 gB = vec3(gb + 0.06, gb, gb - 0.06);
  float wf = clamp(uHgFwdW, 0.35, 0.92);
  float wb = 1.0 - wf;
  fwdW  = wf * vec3(
    henyeyGreenstein(cosT, gF.r),
    henyeyGreenstein(cosT, gF.g),
    henyeyGreenstein(cosT, gF.b));
  backW = wb * vec3(
    henyeyGreenstein(cosT, gB.r),
    henyeyGreenstein(cosT, gB.g),
    henyeyGreenstein(cosT, gB.b));
}

// iq cosine palette driven by thin-film OPD; phase comes from the palette.
vec3 iqCosSpectrum(float t) {
  vec3 a = vec3(0.48, 0.40, 0.52);
  vec3 b = vec3(0.50, 0.42, 0.50);
  vec3 col = a + b * cos(6.2831853 * (t + uFilmPhase));
  col.g = min(col.g, max(col.r, col.b) * uGreenCap);
  return max(col, 0.0);
}

vec3 thinFilmFromOpd(float thickness, float cosI, float fil, float rim) {
  float d = thickness * (0.55 + 0.45 * fil) * (0.65 + 0.55 * rim);
  float opd = 2.0 * 1.33 * d * max(cosI, 0.04);
  return iqCosSpectrum(opd * uFilmOpd);
}

// Optical depth -> position on the seeded palette ramp.
vec3 depthHue(float tau01) {
  float t = clamp(tau01 + uHueBias * 0.42, 0.0, 1.0);
  vec3 mid23 = mix(uPal2, uPal3, 0.5);
  vec3 c = mix(uPal0, uPal1, smoothstep(0.0, 0.22, t));
  c = mix(c, uPal2, smoothstep(0.18, 0.55, t));
  c = mix(c, mix(mid23, uPal3, smoothstep(0.55, 0.85, t)), smoothstep(0.45, 1.0, t));
  if (uHueBias < 0.0) c = mix(c, mix(uPal0, uPal1, 0.55), clamp(-uHueBias, 0.0, 1.0) * 0.45);
  else c = mix(c, mix(uPal2, mid23, 0.55), clamp(uHueBias, 0.0, 1.0) * 0.4);
  return c;
}

vec3 chromaticShadow(float Tshadow) {
  // pc12: near-achromatic extinction — kill cyan/green fringe at dens↔metal
  float s = max(Tshadow, 1e-4);
  vec3 sig = mix(vec3(1.0), max(uSigmaRgb, vec3(0.70)), 0.28);
  return pow(vec3(s), sig * 0.92);
}

// smooth erf approximation (Winitzki), |err| < 4e-4
float erfA(float x) {
  float x2 = x * x;
  float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}

float viewZToDepthDistance(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}

// Multi-lobe sample. Returns (dens, colourParam, starShadow, filament); hue out.
vec4 sampleNeb(vec3 pl, out float hueOut) {
  float keep = 1.0, fil = 0.0, wsum = 0.0, wacc = 0.0, shacc = 0.0, hacc = 0.0;
  for (int i = 0; i < MAX_LOBES; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * (uWrapTight / (2.0 * uHalfSize));
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    vec4 s = texture(uVol, tc + 0.5);
    float di = clamp(s.r * uLobeW[i], 0.0, 1.0);
    if (uPc23 > 0.5) di *= 1.0 - smoothstep(uPc23Edge, 0.495, ma23); // pc23d: no hard box faces
    keep *= 1.0 - di;
    fil = max(fil, s.a * min(uLobeW[i], 1.0));
    float wt = di + 0.15 * s.a + 1e-3;
    wsum += wt;
    wacc += wt * s.g;
    shacc += wt * mix(0.8, s.b, uLobeLit[i]);
    hacc += wt * uLobeHue[i];
  }
  float inv = 1.0 / max(wsum, 1e-4);
  hueOut = hacc * inv;
  return vec4(1.0 - keep, wacc * inv, wsum > 0.0 ? shacc * inv : 1.0, fil);
}
float sampleDens(vec3 pl) {
  float keep = 1.0;
  for (int i = 0; i < MAX_LOBES; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * (uWrapTight / (2.0 * uHalfSize));
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    float ef23 = uPc23 > 0.5 ? 1.0 - smoothstep(uPc23Edge, 0.495, ma23) : 1.0; // pc23d
    keep *= 1.0 - clamp(texture(uVol, tc + 0.5).r * uLobeW[i] * ef23, 0.0, 1.0);
  }
  return 1.0 - keep;
}

// pc14: foreground dust lanes — 3D, view-independent, shell hugging the megastructure
// hull (0.6R..1.9R) so SOME lanes always sit between camera and FG decks.
// pcJwst12 perf (lossless): 'need' = smallest lane value the caller can use (ld > 1e-3).
// Every early-out below only fires when a rigorous upper bound (vnoise in [0,1]) proves the
// final value is < 0.999 * need, i.e. the caller would discard it anyway -> identical output.
float jw12BandMax(float lo, float span) {
  float dmin = max(max(lo - 0.56, 0.56 - (lo + span)), 0.0) - 1e-4;
  return clamp(1.0 - max(dmin, 0.0) / 0.075, 0.0, 1.0);
}
float fgLane(vec3 pl, float need) {
  float r0 = length(pl);
  if (r0 > 2.4 * uR) return 0.0;
  float need9 = 0.999 * need;
  vec3 q = pl / uR * 1.35 + uLaneSeed;
  // pc14d: low-freq clump mask → lane PATCHES with clean black-metal gaps
  // (pcJwst12: evaluated first — it does not depend on lump; shell <= 1 and bb <= 1)
  float clump = smoothstep(0.42, 0.62, vnoise(q * 0.75 + vec3(31.0, 5.0, 17.0)));
  if (clump < need9) return 0.0;
  // lumpy boundary: radius warped by low-freq noise → no spherical limb doughnut
  float lump = vnoise(pl / uR * 0.85 + uLaneSeed.zxy * 0.37 + 3.1);
  float r = r0 * (0.72 + 0.62 * lump);
  float shell = smoothstep(0.22 * uR, 0.60 * uR, r0) * (1.0 - smoothstep(1.30 * uR, 1.90 * uR, r));
  if (shell < 1e-3) return 0.0;
  float cs = clump * shell;
  if (cs < need9) return 0.0;
  float wv = vnoise(q * 1.7 + 7.3);
  vec3 lq = q + vec3(wv * 0.95, wv * 0.25, -wv * 0.75);
  float n1 = 0.58 * vnoise(lq * vec3(1.0, 2.3, 1.0));
  float b1 = jw12BandMax(n1, 0.42);
  if (b1 * b1 * cs < need9) return 0.0;
  float n2 = 0.27 * vnoise(lq * 3.1 + 19.1);
  float b2 = jw12BandMax(n1 + n2, 0.15);
  if (b2 * b2 * cs < need9) return 0.0;
  float nz = n1 + n2 + 0.15 * vnoise(lq * 7.3 + 41.7);
  // ridged band → lanes are filament ribbons, not fog sheets
  float band = 1.0 - abs(nz - 0.56) / 0.075;
  float bb = clamp(band, 0.0, 1.0);
  return bb * bb * clump * shell;
}
void main() {
  if (uBaked < 0.5) discard;
  if (uTaa > 0.5 && uTaaMode > 0.5 && uTaaMode < 1.5) { // pcJwst14 still: exact history reuse
    bool same14 = true;
    for (int j14 = -1; j14 <= 1; j14++) for (int i14 = -1; i14 <= 1; i14++) {
      vec2 uq14 = (gl_FragCoord.xy + vec2(float(i14), float(j14))) / uResolution;
      if (texture(uDepth, uq14).x != texture(uTaaHistD, uq14).x) same14 = false;
    }
    if (same14) { gl_FragColor = texture(uTaaHist, gl_FragCoord.xy / uResolution); return; }
  }
  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWorldPos - ro);
  float ang25 = acos(clamp(dot(rd, normalize(uStarsPos[0] + uCenter - ro)), -1.0, 1.0)); // pc25d per-ray angle to star

  vec3 oc = ro - (uCenter + uProxyC);
  float b = dot(oc, rd);
  float c = dot(oc, oc) - uBoundR * uBoundR;
  float h = b * b - c;
  if (h <= 0.0) discard;
  h = sqrt(h);
  float tNear = max(-b - h, 0.0);
  float tFar = -b + h;

  // Scene depth from opaque megastructure prepass.
  // Inner 5-tap = dens/burial silhouette; outer glow taps dilate metal coverage so
  // star glow soft-fades BEFORE the hard edge (no half-disk cookie-cut).
  float tScene = 1e20;
  float softW = 0.0;
  float backKeep = 0.0;          // fraction of behind-metal volume kept (edge AA only)
  float metalCov = 0.0;          // 0..1 opaque structure coverage of this pixel
  float metalHard = 0.0;         // 1 = this pixel's depth is metal (no soft halo 描线)
  float glowCov = 0.0;           // dilated coverage — gates star glow/halo softly
  float tFarFull = tFar;
  // pc20: centre depth only (no dilated silhouette ghosts) + FULL front-of-metal raymarch.
  // Metal pixel => tScene clips the march; dens/lanes with t < tScene WRAP in front of decks.
  // Samples at the metal contact stay absorption-only (surfFade / nearMetal) -- no gas paint-on-face.
  // Open pixel => tScene stays 1e20, full volume as before.
  if (uUseDepth > 0.5 && uEdgeAA > 0.5) { // pc27b
    float dC = texture(uDepth, gl_FragCoord.xy / uResolution).x;
    float cw27 = dC < 0.99999 ? 4.0 : 0.0;
    float dN27 = dC;
    for (int j27 = -1; j27 <= 1; j27++) for (int i27 = -1; i27 <= 1; i27++) {
      if (i27 == 0 && j27 == 0) continue;
      float dd27 = texture(uDepth, (gl_FragCoord.xy + vec2(float(i27), float(j27))) / uResolution).x;
      if (dd27 < 0.99999) { cw27 += (i27 == 0 || j27 == 0) ? 2.0 : 1.0; dN27 = min(dN27, dd27); }
    }
    float cov27 = cw27 / 16.0;
    cov27 = mix(cov27, smoothstep(0.0, 1.0, cov27), uEdgeAASharp);
    if (cov27 > 0.0) {
      bool ctr27 = dC < 0.99999;
      metalHard = ctr27 ? 1.0 : 0.0;
      metalCov = metalHard;
      glowCov = metalHard;
      float viewDist = viewZToDepthDistance(ctr27 ? dC : dN27);
      tScene = viewDist / max(dot(rd, uCamForward), 1e-4);
      tScene -= 0.01 * uR;
      softW = clamp(0.02 * uR, 0.06, 0.28);
      backKeep = 1.0 - cov27;
      if (backKeep < 1e-3) tFar = min(tFar, max(tNear + 1e-4, tScene));
    }
  } else if (uUseDepth > 0.5) {
    float dC = texture(uDepth, gl_FragCoord.xy / uResolution).x;
    if (dC < 0.99999) {
      metalHard = 1.0;
      metalCov = 1.0;
      glowCov = 1.0; // centre-only: this pixel is metal (no neighbor dilation = no echo ghosts)
      float viewDist = viewZToDepthDistance(dC);
      tScene = viewDist / max(dot(rd, uCamForward), 1e-4);
      tScene -= 0.01 * uR;
      softW = clamp(0.02 * uR, 0.06, 0.28);
      backKeep = 0.0; // hard stop -- zero volume behind opaque metal
      tFar = min(tFar, max(tNear + 1e-4, tScene));
    }
  }
  float starGlowGate = pow(max(0.0, 1.0 - glowCov), 1.15) * clamp(uStructGlow, 0.0, 1.0);
  if (uStructGlow < 0.04) starGlowGate = 0.0; // truly buried
  float sgg23 = (uPc23 > 0.5) ? ((uStructGlow < 0.04) ? 0.0 : clamp(uStructGlow, 0.0, 1.0)) : starGlowGate; // pc23 open value for all rays
  // pc20: NO early-return on metal -- march the camera->metal segment so dens/lanes wrap.
  if (tFar <= tNear) discard;

  // pcJwst13: quality 'perf' = constant-spacing adaptive steps (short rays take fewer); 'full' = original
  int stepsEff = uSteps;
  if (uAdaptSteps > 0.5) stepsEff = int(clamp(ceil(float(uSteps) * (tFar - tNear) / max(1.2 * uBoundR, 1e-3)), 24.0, float(uSteps)));
  if (uTaa > 0.5 && uTaaMode > 1.5) stepsEff = max(1, uSteps / int(uTaaN + 0.5)); // pcJwst14
  float dt = (tFar - tNear) / float(stepsEff);
  // Spatial dither only in open gas — near metal it creates circular stipple/leak rings.
  // pc19: decorrelated per-pixel dither (no IGN diagonal hatch, no metal-side slicing)
  float jitter = texture(uBlueNoise, gl_FragCoord.xy / 64.0).r; // pc19b blue noise
  if (uBnScramble > 0.5) { // pc26e: de-tile (per-64px-tile offset + value rotation)
    vec2 tile26 = floor(gl_FragCoord.xy / 64.0);
    vec3 h26 = fract(sin(vec3(dot(tile26, vec2(127.1, 311.7)), dot(tile26, vec2(269.5, 183.3)), dot(tile26, vec2(419.2, 371.9)))) * 43758.5453);
    jitter = fract(texture(uBlueNoise, (gl_FragCoord.xy + floor(h26.xy * 64.0)) / 64.0).r + h26.z);
  }
  jitter = mix(0.5, jitter, uJitAmt); // pcJwst16 test
  if (uTaa > 0.5 && uTaaMode > 1.5) jitter = (jitter + uTaaPhase) / uTaaN; // pcJwst14 interleaved subsets: union over phases == the full-mode sample set
  float t = tNear + dt * jitter;
  float taaTm = 1.0, taaA = 0.0, taaT = 0.0; // pcJwst14 opacity-weighted representative depth

  vec3 col = vec3(0.0);
  vec3 Tr = vec3(1.0);
  // Transmittance at the ray's closest approach to star 0: gas BEHIND the star
  // still adds light but must not hide the star sprite; dust in FRONT does.
  vec3 starW = uCenter + uStarsPos[0];
  float tStar = dot(starW - ro, rd);
  float dRay = length(ro + rd * tStar - starW);
  float starMask = (tStar > tNear && tStar < tFar) ? exp(-pow(dRay / (0.32 * uR), 2.0)) : 0.0;
  // Screen-ray proximity to star (constant along ray). Foreground dens on this ray
  // silhouettes the disc even when 3D nd is large — must use this, not only nd.
  // TIGHT core only (pc5 1.75*uR ionized the whole dens shell → self-emissive look)
  float rayNearStar = exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0));
  vec3 TrStar = vec3(1.0);
  bool starPassed = tStar <= tNear;
  // Transmittance accumulated ONLY in FRONT of opaque metal — drives burial alpha.
  // (Full Tr can keep marching past edge backKeep; starMask mix must not un-bury metal.)
  vec3 TrFront = vec3(1.0);
  bool frontPassed = !(tScene < 1e19);
  float densFrontMax = 0.0;
  float densFrontAcc = 0.0;
  float densNearMax = 0.0; // dens within soft band of metal depth (coplanar / near)
  float glowFrontAcc = 0.0; // glow/shaft energy in FRONT of metal (can tint without dens)
  float laneTr = 1.0;      // pc14 lane transmittance (front-to-back)
  vec3 laneL = vec3(0.0);  // pc14 lane lit-dust premul colour
  // keep aperture / star LOS open (screen-ray distance to star)
  float laneOpen = smoothstep(0.22 * uR, 0.70 * uR, dRay); // pc20e: more lane wrap near aperture rim
  // pc15: lanes are a deck VEIL — full only on metal pixels; open sky gets absorption + faint tint
  float laneMetal = max(metalHard, smoothstep(0.10, 0.50, metalCov));
  if (uPc23 > 0.5) laneMetal = 0.0; // pc23: lanes identical on hull and open rays
  // pc15b: screen-radial falloff of the deck veil — bright near aperture, outer decks stay dark
  float laneScr = mix(0.16, 1.0, 1.0 - smoothstep(0.85 * uR, 1.65 * uR, dRay));

  for (int i = 0; i < MAX_STEPS; i++) {
    if (i >= stepsEff || max(max(Tr.r, Tr.g), Tr.b) < 0.01) break;
    if (!starPassed && t >= tStar) { TrStar = Tr; starPassed = true; }
    if (!frontPassed && t >= tScene) { TrFront = Tr; frontPassed = true; }
    vec3 p = ro + rd * t;
    vec3 pl = p - uCenter;
    // pc23: hull influence only at the contact band (same gas on hull/open rays elsewhere)
    float mH23 = metalHard;
    if (uPc23 > 0.5) mH23 = (tScene < 1e19) ? (1.0 - smoothstep(0.0, 0.35 * uR, tScene - t)) : 0.0;

    // --- star lights the gas; multi-star lite = primary only (companions = sprites) ---
    float starI = 0.0;
    vec3 starCol = vec3(0.0);
    vec3 glowAcc = vec3(0.0);
    float bestI = -1.0;
    vec3 Ldir = vec3(0.0, 1.0, 0.0);
    float nd = 10.0;
    int kLit = (uLite > 0.5) ? 1 : uStarCount;
    for (int k = 0; k < MAX_STARS; k++) {
      if (k >= kLit) break;
      vec3 toP = pl - uStarsPos[k];
      float dist = length(toP);
      float ndk = dist / (uR * uStarsScale[k]);
      float ik = uStarsPow[k] / (1.0 + ndk * ndk * 2.5);
      starI += ik;
      starCol += ik * uStarsCol[k];
      if (ik > bestI) { bestI = ik; Ldir = toP / max(dist, 1e-3); nd = ndk; }
      float rel = uStarsPow[k] / max(uStarsPow[0], 1e-3);
      // Volumetric soft-ball FULLY OFF — mint thunder orb residual killed.
      float gk = (uPc23 > 0.5 && uJw12 > 0.5) ? 0.0 : exp(-ndk / 0.028); // pcJwst12: glowAcc only feeds legacy path (x0.0 in col)
      if (k == 0) {
        vec3 gcol = mix(uPal0, HOT_CY, 0.06 * exp(-ndk * 10.0));
        glowAcc += gk * gcol * uStarsCol[k] * uStarsScale[k] * 0.002;
      } else {
        glowAcc += gk * uStarsCol[k] * uPal1 * uStarsScale[k] * 0.0008 * rel;
      }
    }
    starCol /= max(starI, 1e-4);
    float cosT = dot(Ldir, -rd);

    float lobeHue;
    vec4 s = sampleNeb(pl, lobeHue);
    float densRaw = clamp(s.r * uDensScale, 0.0, 1.5);
    float dens = densRaw;
    float shadow = s.b;
    float w = s.g;
    float fil = clamp(s.a * mix(1.0, uDensScale, 0.5), 0.0, 1.5);
    // pc15: emission radial falloff — bright near star/centre, fades to dark dust toward outer shell
    float radE;
    {
      float rC = min(length(pl) / max(uR, 1e-3), nd);
      float f = smoothstep(uRadFade.x, uRadFade.y, rC);
      radE = mix(1.0, uRadFade.z, f * (2.0 - f));
    }
    // pc14: foreground lanes — only in front of metal (t < tScene) on metal pixels
    if (uLaneAmt > 1e-4 && laneOpen > 1e-3 && laneTr > 0.02 && t < tScene) {
      float rr = length(pl) / max(uR, 1e-3);
      // pc15: open pixels — lanes die out beyond ~1.1-1.7R (no dark/bright limb ring over the sky)
      float laneRadOpen = 1.0 - smoothstep(uLaneFade.x, uLaneFade.y, rr);
      float laneRadMetal = (1.0 - 0.80 * smoothstep(uLaneFade.z, uLaneFade.w, rr)) * laneScr * uLaneMetalEmit;
      float laneMul12 = laneOpen * mix(laneRadOpen, 1.0, laneMetal);
      float ld = laneMul12 > 0.0 ? fgLane(pl, uJw12 > 0.5 ? 1e-3 / laneMul12 : 0.0) * laneOpen * mix(laneRadOpen, 1.0, laneMetal) : 0.0; // pcJwst12 lossless gate (same product order)
      if (ld > 1e-3) {
        // pc16: metal lanes absorb harder so veil buries rear decks (emit still laneRadMetal)
        float la = 1.0 - exp(-ld * uLaneAmt * (7.0 / max(uR, 1e-3)) * dt * mix(1.0, 2.85, laneMetal)); // pc20b stronger FG lane absorb
        vec3 lanePal = hueRot(mix(uPal2, uPal3, 0.45), lobeHue);
        float lpl = max(dot(lanePal, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
        lanePal = mix(vec3(1.0), lanePal / lpl, 0.70); // luminance-normalised, half desat
        lanePal = min(lanePal, vec3(1.6));
        float lit = (0.35 + 0.65 * shadow) / (1.0 + rr * rr * 0.9);
        vec3 laneC = lanePal * (0.012 + 0.065 * lit) * uLaneBright;
        // pc20e: open sky uses openEmit; metal gets faint lit-dust (wrap) via uLaneMetalEmit
        laneC *= mix(uLaneOpenEmit * laneRadOpen * laneRadOpen, max(laneRadMetal, 0.12) * 0.55, laneMetal);
        float trG = (Tr.r + Tr.g + Tr.b) * 0.333;
        laneL += laneTr * la * laneC * trG;
        laneTr *= 1.0 - la;
      }
    }
    // Front-of-metal dens probe uses RAW dens (pre-carve).
    // pc10d: mild bleed + narrower densNear band (avoid nebula luminance nuke)
    if ((uPc23 < 0.5 || uJw12 < 0.5) && (!frontPassed || t < tScene + softW * 0.55)) { // pcJwst12: legacy-only
      densFrontMax = max(densFrontMax, densRaw);
      densFrontAcc += densRaw * dt;
    }
    // pc13c: wider coplanar wrap so dens hugging metal buries decks
    if ((uPc23 < 0.5 || uJw12 < 0.5) && tScene < 1e19 && abs(t - tScene) < softW * 1.85) { // pcJwst12: legacy-only
      densNearMax = max(densNearMax, densRaw);
    }
    // HARD kill soft dens SHELL BALL (bake ~1.05R): carve spherical isosurface
    // so dens reads as irregular wisps/rings — mint/teal thunder orb residual.
    {
      float shellIso = exp(-pow((nd - 1.05) / 0.48, 2.0));
      float ballGate = shellIso * (1.0 - smoothstep(0.04, 0.28, fil));
      dens *= mix(1.0, 0.04 + 0.35 * fil + 0.10 * w, clamp(ballGate * 1.15, 0.0, 1.0)); // pc11b keep mid gas
      // Kill polar + mid-latitude shell → break perfect ball into ring preference
      float ny = abs(normalize(pl + 1e-4).y);
      dens *= mix(1.0, mix(1.0, 0.08, ny), clamp(ballGate * 1.2, 0.0, 1.0));
      // Broad clear cavity — empty/soft shell must not fill as glowing ball
      float coreClear = (1.0 - smoothstep(0.12, 1.15, nd)) * mix(1.0 - metalHard, 1.0, step(0.5, uPc22Bury)); // pc22c same field on hull rays
      dens *= mix(1.0, 0.004 + 0.22 * fil, coreClear);
      fil *= mix(1.0, 0.12 + 0.55 * (1.0 - shellIso), ballGate);
    }

    // First-person: dens must not veil the primary star core, and near-camera
    // gas must not wrap the lens into a fog sheet (user: 挡恒星 / 包裹过强).
    {
      float frontOfStar = t < tStar ? 1.0 : 0.0;
      float coreClearStar = exp(-pow(dRay / max(0.20 * uR, 1e-3), 2.0)) * frontOfStar;
      dens *= mix(1.0, 0.05, coreClearStar);
      fil *= mix(1.0, 0.10, coreClearStar);
      float nearCam = 1.0 - smoothstep(0.12 * uR, 0.55 * uR, t);
      dens *= mix(1.0, 0.22, nearCam);
      fil *= mix(1.0, 0.35, nearCam);
    }

    float viewTau = 1.0 - (Tr.r + Tr.g + Tr.b) * 0.333;
    float starTau = 1.0 - shadow;
    vec3 shRGB = chromaticShadow(shadow);

    // Hard-ish contact: narrow band only (stable under camera move; no swim)
    float surfFade = (tScene < 1e19)
      ? max(smoothstep(0.0, max(softW, dt * 0.8), tScene - t), t > tScene ? backKeep : 0.0)
      : 1.0;
    float occW = (tScene < 1e19 && t > tScene) ? backKeep : 1.0;
    // Match dens fade width — wide glowFade was the swimming halo around metal
    float glowFade = (tScene < 1e19)
      ? max(smoothstep(0.0, max(softW * 1.15, dt * 1.0), tScene - t), t > tScene ? backKeep : 0.0)
      : 1.0;

    // Soft volumetric glow. Over metalHard: kill. Open cavity: NEVER apply
    // starGlowGate — metal glowCov dilation was blackening the near-star shell.
    // pc13c: soft metalCov edges must NOT keep full gas emit (was teal glowing outline)
      // pc20: emission allowed in FRONT of metal (wrapping dens/lanes); kill only at contact.
      float nearMetal = (tScene < 1e19)
        ? (1.0 - smoothstep(0.0, max(softW * 1.6, dt * 1.8), max(tScene - t, 0.0)))
        : 0.0;
      float metalFace = max(metalHard, smoothstep(0.18, 0.72, metalCov));
      float metalEmitGate = 1.0 - nearMetal * metalFace;
      float edgeEmitGate = metalEmitGate * mix(1.0, 0.55, glowCov * glowCov * nearMetal);
    // Open-gas glow gate: full in clear sky; only soft-dim near metal face
    float openGlowGate = mix(1.0, starGlowGate, metalFace * nearMetal);
    float glowStep = length(Tr * uGlow * glowAcc) * dt * glowFade * openGlowGate * edgeEmitGate;
    // Amp 0 — residual soft sphere from volumetric glowAcc fully suppressed
    col += Tr * dt * uGlow * glowAcc * glowFade * openGlowGate * edgeEmitGate * 0.0;
    // No cavity soft-ball fill — empty core stays dark; dens blobs provide lit gas
    if (!frontPassed || t < tScene) {
      glowFrontAcc += glowStep;
    }

    vec3 nearCol = hueRot(uPal0, lobeHue);
    // Tyndall / clear-gas volumetric shafts — ALWAYS when uRays>0 (silhouette reads
    // through lit gas; multi keeps shafts at reduced strength via uniform).
    if (uRays > 1e-4) {
      float clear = (1.0 - smoothstep(0.02, 0.22, dens)) * shadow;
      float hgFwd = henyeyGreenstein(cosT, 0.84) * 0.0796;
      hgFwd = hgFwd / (1.0 + hgFwd * 2.5);
      vec3 shaftHue = mix(nearCol, mix(uPal1, uPal3, smoothstep(0.7, 1.6, nd)),
                          smoothstep(0.35, 1.2, nd));
      shaftHue = mix(shaftHue, depthHue(starTau * 0.55 + viewTau * 0.35), 0.30);
      float shaftGate = clear * smoothstep(0.25, 0.65, nd) * (1.0 - smoothstep(1.4, 2.05, nd));
      // Boost shafts slightly so megastructure cuts a readable dark form in the lit gas
      float shaftAmp = (uLite > 0.5 ? 2.4 : 3.2);
      float shaftStep = length(Tr * uRays * starI * hgFwd * shaftHue * shaftGate * shaftAmp) * dt * surfFade * edgeEmitGate;
      col += Tr * laneTr * dt * uRays * starI * hgFwd * shaftHue * shaftGate * shaftAmp * surfFade * edgeEmitGate * radE;
      if (!frontPassed || t < tScene) glowFrontAcc += shaftStep * 0.55;
    }

    if (dens > 0.003 || fil > 0.003) {
      float baseDens = dens;
      if (uDetail > 0.5) {
        float nz = 0.65 * vnoise(p * 2.4 + 11.0) + 0.35 * vnoise(p * 5.1 + 3.7);
        dens = max(0.0, dens * 1.15 - (1.0 - nz) * 0.26 * (1.0 - dens));
      }

      float gasFrac = clamp(fil * 1.35 + (1.0 - smoothstep(0.18, 0.75, baseDens)) * 0.65, 0.0, 1.0);
      // Near-CORE dens ionize only — steep nd falloff; mid/far keep dust/gas mix
      float hullNear22 = (tScene < 1e19) ? (1.0 - smoothstep(0.0, 0.35 * uR, tScene - t)) : 0.0;
      float mGate22 = mix(1.0 - metalHard, 1.0 - metalHard * hullNear22, step(0.5, uPc22Bury)); // pc22h
      float nearForce = exp(-nd * 2.6) * mGate22 // pc19c 3D only (pc22h contact-only hull gate)
                      * smoothstep(0.05, 0.25, baseDens);
      gasFrac = mix(gasFrac, max(gasFrac, 0.88), nearForce);
      float dustFrac = 1.0 - gasFrac;
      float lane = 0.5 + 0.5 * sin(6.28318531 * (w * 2.1 + nd * 0.7));
      lane = mix(0.12, 1.0, smoothstep(0.18, 0.72, lane));

      vec3 fwdW, backW;
      dualLobeHG_RGB(cosT, fwdW, backW);
      float phaseScalar = (fwdW.g + backW.g) * 0.0796;

      // Rim derivative costs a full multi-lobe fetch — skip when multi-star / perf.
      float rim = 0.0;
      if (uQuality > 0.5 && uLite < 0.5 && uStarCount <= 1) {
        float d2 = sampleDens(pl - Ldir * 0.5);
        rim = clamp((baseDens - d2) / 0.55, 0.0, 1.0);
        rim = rim * rim * (3.0 - 2.0 * rim) * 0.85;
        rim *= smoothstep(0.02, 0.3, baseDens) * (1.0 - smoothstep(0.45, 1.0, baseDens));
      } else if (uStarCount > 1) {
        // cheap lobe stand-in: density falloff vs warp param
        rim = clamp(baseDens * (1.0 - baseDens) * 1.6, 0.0, 0.55);
      }

      float thickness = mix(0.10, 1.70, w)
                      * mix(0.70, 1.35, fil)
                      * mix(0.55, 1.30, rim)
                      * mix(1.20, 0.50, abs(cosT));
      float cosI = mix(0.12, 1.0, abs(cosT));
      cosI = mix(cosI, 0.06 + 0.45 * (1.0 - abs(cosT)), rim);
      vec3 oil = saturateCol(thinFilmFromOpd(thickness, cosI, fil, rim), uSat);

      float tauHue = clamp(starTau * 0.55 + viewTau * 0.45 + nd * 0.18, 0.0, 1.0);
      vec3 gasHue = depthHue(tauHue);
      // spatial colour range: lobe hue + warp-param drift + accent pockets
      gasHue = hueRot(gasHue, lobeHue + (w - 0.5) * uHueSpread);
      float acc = smoothstep(0.58, 0.9, w + 0.18 * fil) * uAccentAmt;
      gasHue = mix(gasHue, hueRot(uPalAccent, lobeHue * 0.5), acc);
      gasHue = saturateCol(gasHue, uSat);
      // pc11c: suppress oil iridescence over/near metal (异色 fringe at dens occlusion)
      float filmGate = clamp(uFilm, 0.0, 1.0) * (1.0 - metalHard) * (1.0 - smoothstep(0.2, 0.85, metalCov));
      float film24 = clamp(mix(uFilm, uFilmLook, uPc24Iri), 0.0, 1.0);
      if (uPc23 > 0.5) filmGate = film24 * (1.0 - mH23);
      gasHue = mix(gasHue, oil, filmGate * mix(0.22 + 0.30 * rim, 0.35 + 0.45 * rim, uPc24Iri) * gasFrac);
      vec3 pre27 = gasHue; // pc27d
      float g27 = 0.0;
      float a28 = 0.0; // pc28b: total pc25+pc26 rotation (rad)
      float A28 = 0.0; // pc28b: its amplitude (max |a28| at this sample)
      if (uPc25Hue > 0.0) {
        // pc25c: thin-film style hue drift (colour only; strongest on thin edges / wisps, weak in dense cores)
        float thinW = mix(0.30, 1.0, 1.0 - smoothstep(0.15, 0.85, baseDens)) * (1.0 - 0.5 * smoothstep(0.40, 0.95, viewTau));
        thinW = max(thinW, 0.85 * fil * (1.0 - smoothstep(0.50, 0.95, baseDens)));
        float ph25 = 6.28318531 * (1.6 * ang25 + 0.85 * w + 0.20 * rim); // pc25d: ray-coherent phase
        float hShift = uPc25Hue * thinW * sin(ph25) * (1.0 - mH23 * step(0.5, uPc23)) * uPc26Gain; // pc26c: x(1-spread)
        gasHue = hueRot(gasHue, hShift);
        a28 += hShift;
        A28 += uPc25Hue * thinW * (1.0 - mH23 * step(0.5, uPc23)) * uPc26Gain;
      }

      if (uPc26Hue > 0.0) {
        // pc26c: thin edges vs thick core in opposition (+ / -), not a global tint
        float th26 = clamp(mix(smoothstep(uPc26Th.x, uPc26Th.y, baseDens), smoothstep(0.05, 0.90, viewTau), uPc26Th.z) * (1.0 - uPc26Th.w) + uPc26Th.w * smoothstep(0.25, 1.0, w), 0.0, 1.0);
        float g26 = 1.0 - 2.0 * th26;
        g27 = g26;
        float a26 = uPc26Hue * uPc26Gain * g26 * (1.0 - mH23 * step(0.5, uPc23));
        gasHue = hueRot(gasHue, a26);
        a28 += a26;
        A28 += uPc26Hue * uPc26Gain * (1.0 - mH23 * step(0.5, uPc23));
      }
      if (uPc28Steer > 0.5) { // pc28b: green band -> shifts only toward cyan / blue-violet
        float hP28 = hue27(pre27);
        float wG28 = smoothstep(0.222, 0.250, hP28) * (1.0 - smoothstep(0.486, 0.528, hP28)) * smoothstep(0.04, 0.12, sat27(pre27));
        gasHue = hueRot(pre27, mix(a28, clamp(a28 + uPc28Off * A28, 0.0, uPc28GreenAmp * A28), wG28)); // slope-1 one-way: [0, amp*A]
      }
      if (uPc27Guard > 0.5) { // pc27d: lime guard + thin-edge saturation ceiling
        // sour guard: the iridescent rotation may not bring the hue closer to yellow-green (105 deg) than
        // min(pre-rotation distance, uPc27SourD); pushes back along the hue circle (continuous, colour only).
        float hA27 = hue27(pre27), hB27 = hue27(gasHue);
        float sB27 = fract(hB27 - 0.2917 + 0.5) - 0.5;
        float sA27 = fract(hA27 - 0.2917 + 0.5) - 0.5;
        float dA27 = abs(sA27), dB27 = abs(sB27);
        float lim27 = min(dA27, uPc27SourD);
        bool cross27 = sign(sA27) != sign(sB27) && dA27 < 0.25; // rotation swept THROUGH yellow-green: return to the pre side
        if ((dB27 < lim27 || cross27) && sat27(gasHue) > 0.04) gasHue = hueRot(gasHue, (sign(sA27) * lim27 - sB27) * uPc27LimeBack * 6.2831853);
        float thin27 = max(g27, 0.0) * (1.0 - mH23 * step(0.5, uPc23));
        gasHue = capSat27(gasHue, mix(1.0, uPc27ThinSat, thin27));
      }
      // soft-clamped irradiance: shell brightness kept, core no longer saturates
      float starIc = 2.35 * starI / (1.0 + starI * 0.95); // pc11b brighter gas irradiance
      vec3 directRGB = starIc * shRGB;
      float backlit = smoothstep(0.15, 0.85, cosT);

      vec3 fwdTint  = mix(gasHue, uPalSilver, 0.55 * backlit);
      vec3 backTint = mix(uPal3, mix(mix(uPal2, uPal3, 0.5), uPalDeep, starTau), 0.65);
      vec3 phaseRGB = (fwdW * fwdTint + backW * backTint) * 0.0796;
      // soft-cap the forward-scatter spike looking INTO the star: keeps the
      // silver lining but stops gas in front of the core from turning into a
      // white plate (dust silhouettes stay readable)
      phaseRGB = max(phaseRGB, vec3(0.0)); // pc19g: cap has a pole at -0.625 — never feed it negatives
      phaseRGB = phaseRGB / (1.0 + phaseRGB * 1.6);

      float dukeBody = exp(-2.8 * baseDens) * (1.0 - 0.75 * smoothstep(0.35, 0.9, baseDens));
      // Dens-gated near-CORE ion — tight Gaussian; mid/far restore absorption dukeBody
      float densGate = smoothstep(0.04, 0.22, baseDens);
      float nearIonPre = exp(-nd * 2.8) * mGate22 * densGate; // pc19c / pc22h
      dukeBody = mix(dukeBody, max(dukeBody, 0.55), nearIonPre * 0.85);
      float nearCyan = exp(-nd * 3.2) * (0.45 + 0.55 * shadow) * densGate; // pc19c
      vec3 dukeEmit = mix(gasHue, nearCol, 0.40 * nearCyan) * dukeBody * nearCyan * 0.80;

      vec3 DUST_ALBEDO = vec3(0.016, 0.009, 0.025) * uDustMul;
      float gasW = clamp(uGasEmit, 0.35, 1.85);
      float dustW = clamp(2.0 - gasW, 0.35, 1.65);
      // Near CORE only: soften dust absorption (mid/far keep DUST_ALBEDO extinction)
      float dustNearKill = mix(1.0, 0.18, nearIonPre);
      vec3 Lsrc = DUST_ALBEDO * starCol * (directRGB * phaseScalar * 0.30) * dustFrac * dukeBody * dustW * dustNearKill;
      Lsrc += uPalDeep * starI * (0.03 + 0.10 * shadow) * dustFrac * 0.35 * dustW * dustNearKill;

      Lsrc += gasHue * starCol * (directRGB * phaseRGB * 16.5 * uPhaseBoost) * gasFrac * lane * gasW; // pc11b
      Lsrc += dukeEmit * starCol * (0.55 + 2.2 * length(directRGB)) * gasFrac * 0.72 * gasW; // pc11b
      // Cap ion emit — only tight nearIonPre; avoid global self-glow
      vec3 ionHue = mix(nearCol, gasHue, 0.40);
      // Ion emit crushed — was mint thunder orb fill in dense/emerald
      Lsrc += ionHue * starCol * (0.04 + 0.25 * length(directRGB)) * nearIonPre * gasW * 0.12;

      float sheen = rim * smoothstep(0.35, 2.0, fwdW.b);
      // pc13b: NO teal/white rim lining on metal silhouette
      float rimMetalKill = (1.0 - metalHard) * (1.0 - smoothstep(0.08, 0.55, metalCov));
      if (uPc23 > 0.5) rimMetalKill = 1.0 - mH23;
      vec3 rimCol = mix(gasHue, oil, film24 * rimMetalKill);
      rimCol = mix(rimCol, uPalSilver * starCol, sheen * 0.25 * backlit * rimMetalKill);
      Lsrc += rimCol * (rim * length(directRGB) * (0.25 + 1.0 * fwdW.b * 0.0796)) * uRim * 0.55 * gasFrac * rimMetalKill;

      // dens→sigma base (near-star ion cut applied after openEmit is known)
      float densEff = dens * mix(1.7, 0.9, gasFrac);
      densEff *= 1.0 + uPc22Thick * smoothstep(0.20, 0.65, baseDens); // pc22: dense cores go opaque
      densEff *= 1.0 + 1.35 * dustFrac * smoothstep(0.04, 0.38, baseDens);
      // Open gas near star must STAY lit — starGlowGate is metal-silhouette only.
      float nearStarGate = mix(max(sgg23, 0.92), 1.0, smoothstep(0.08, 0.85, nd)); // pc23
      // pc13c: gate by metalCov even when centre pixel is open gas (soft silhouette)
      float openEmit = metalEmitGate; // pc20: front lit, contact dark (was whole-pixel kill)
      // pc11c: bright cool rim catch along metal silhouette (readable decks vs luminous gas)
      {
        // pc13b: edgeCatch fully off
        float edgeCatch = 0.0;
        Lsrc += vec3(0.0) * edgeCatch;
      }
      // Near-CORE dens: mild extinction cut + small emit boost (mid/far keep densEff)
      float nearIon = exp(-nd * 2.8) * openEmit * densGate; // pc19c
      densEff *= mix(1.0, 0.32, nearIon);
      Lsrc *= mix(1.0, 1.40, nearIon);
      // pc19c: screen-space LOS boost removed (was the flat near-star plate)
      // pc11: kill 异色 fringe — when dens sits on/near metal, force neutral extinction
      // (chromatic σ left emerald/magenta rims at dens↔glow occlusion boundaries)
      float buryChroma = clamp(metalHard * smoothstep(0.002, 0.08, dens) + metalCov * smoothstep(0.006, 0.12, dens) * 0.95, 0.0, 1.0);
      if (uPc23 > 0.5) buryChroma = mH23 * smoothstep(0.002, 0.08, dens);
      vec3 sigBase = mix(max(uSigmaRgb, vec3(0.55)), vec3(1.0, 1.0, 1.0), buryChroma); // pc12c achromatic near metal
      vec3 sigma = densEff * uExtinction * sigBase * occW;
      vec3 stepT = exp(-sigma * dt);
      // clearLit soft-fill REMOVED near star — it painted the thunder orb into empty dens
      float clearLit = (1.0 - smoothstep(0.01, 0.22, baseDens)) * openEmit
                     * (0.55 + 0.45 * exp(-nd * 1.1));
      // Only far from star: gentle clear-gas lift. Near star: dens blobs only.
      float clearFar = clearLit * (1.0 - nearIon) * (1.0 - rayNearStar * 0.85);
      Lsrc *= mix(1.0, 1.35, clearFar);
      if (uPc23 > 0.5) {
        // pc23: world-space in-scatter soft clamp (anti plate / anti orb, identical for every ray)
        float lS = dot(Lsrc, vec3(0.2126, 0.7152, 0.0722));
        Lsrc *= uPc23Lmax / (uPc23Lmax + lS);
        // view-independent ambient in-scatter (dense unlit gas never reads as a hole)
        Lsrc += uPc23Amb * mix(gasHue, uPalDeep, 0.45) * radE * (0.35 + 0.65 * shadow);
      }
      col += Tr * laneTr * Lsrc * (1.0 - stepT) * surfFade * nearStarGate * openEmit * radE;

      float filMK23 = (uPc23 > 0.5) ? (1.0 - mH23) : (1.0 - metalHard) * (1.0 - 0.7 * metalCov);
      float dens3 = baseDens * baseDens * baseDens;
      float fl = fil * fil * dens3 * smoothstep(0.08, 0.50, fil)
               * (1.0 - 0.80 * smoothstep(0.35, 0.9, baseDens));
      vec3 filCol = mix(gasHue, oil, film24 * mix(0.22 + 0.30 * backlit, 0.40 + 0.50 * backlit, uPc24Iri) * filMK23); // pc11c / pc23
      filCol *= lane * gasFrac;
      filCol = mix(filCol, nearCol, 0.40 * nearCyan);
      col += Tr * laneTr * dt * filCol * fl * (0.02 + 1.4 * length(directRGB)) * uEmission * surfFade * openEmit * mix(1.0, 1.25, clearFar) * radE;

      Tr *= stepT;
    }
    if (uTaa > 0.5) { float tm14 = (Tr.r + Tr.g + Tr.b) * 0.333; float dA14 = taaTm - tm14; taaA += dA14; taaT += dA14 * t; taaTm = tm14; }
    t += dt;
  }

  if (!starPassed) TrStar = Tr;
  if (!frontPassed) TrFront = Tr;

  // Analytic hot core per star: Gaussian line integral, erf-clipped by the
  // ray segment and by opaque metal → smooth, resolution-free, and fully
  // dark when structure sits between camera and star (no light leak).
  {
    float tFront = min(tFarFull, tScene);
    // Companions skip analytic disc when multi/lite (sprites + primary glow)
    int kMax = (uLite > 0.5 || uStarCount > 1) ? 1 : uStarCount;
    for (int k = 0; k < MAX_STARS; k++) {
      if (k >= kMax) break;
      vec3 sW = uCenter + uStarsPos[k];
      float ts = dot(sW - ro, rd);
      float dr = length(ro + rd * ts - sW);
      float g = 0.009 * uR * uStarsScale[k]; // pinpoint — no soft analytic ball
      float lat = exp(-(dr * dr) / (g * g));
      if (lat < 1e-4) continue;
      float segF = max(0.0, 0.5 * (erfA((tFront - ts) / g) - erfA((tNear - ts) / g)));
      float segB = (tScene < 1e19) ? max(0.0, 0.5 * (erfA((tFarFull - ts) / g) - erfA((tFront - ts) / g))) : 0.0;
      float segVis = segF + segB * backKeep * backKeep;
      // Soft-gate analytic disc by metal coverage: centre-on-metal → kill;
      // edge → soft fade (never a hard half-disk cookie-cut of the glow sphere).
      float metalGlowGate = 1.0 - smoothstep(0.15, 0.85, metalCov);
      if (tScene < 1e19 && ts > tScene + softW * 0.25) {
        // star centre behind this pixel's metal → fully bury analytic glow
        metalGlowGate = min(metalGlowGate, backKeep);
      }
      segVis *= metalGlowGate * starGlowGate;
      float rel = uStarsPow[k] / max(uStarsPow[0], 1e-3);
      vec3 gc = HOT_CY;
      if (k > 0) gc = mix(gc, uStarsCol[k] * uPal1, 0.5);
      vec3 Tk = k == 0 ? TrStar : sqrt(Tr);
      // Soft residual core only — screen sprites own the bright disc (avoids dark ring under sprites)
      col += uGlow * Tk * gc * uStarsCol[k] * uStarsScale[k] * rel * (k > 0 ? 0.18 * rel : 1.0)
           * lat * segVis * (0.10 * g) * pow(clamp(Tk.r, 0.0, 1.0), 1.2);
    }
  }
  if (uPc23 > 0.5) {
    // ---- pc23 unified physical composite (hull and open identical) ----
    const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
    vec3 c = (col * clamp(uIntensity, 0.0, 1.55) + laneL) * uPc23Exp;
    float Tm = clamp((Tr.r + Tr.g + Tr.b) * 0.333, 0.0, 1.0);
    float a = clamp(1.0 - Tm * laneTr, 0.0, 1.0);
    c = mix(c, c * vec3(0.55, 0.72, 1.05), pow(1.0 - Tm, 0.85) * 0.10); // cool far haze (all rays)
    float Lk = dot(c, LW);
    if (Lk > 1e-5) c *= (1.55 * (1.0 - exp(-Lk / 1.55))) / Lk; // HDR knee
    {
      float maxL = mix(2.15, 0.32, pow(a, 0.72));
      maxL = max(maxL, mix(0.32, uPc23NearL, exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0))));
      float e2 = dot(c, LW);
      if (e2 > maxL) c *= maxL / max(e2, 1e-4);
    }
    {
      float mx = max(max(c.r, c.g), c.b);
      float mn = min(min(c.r, c.g), c.b);
      float Lq = dot(c, LW);
      float sat = (mx - mn) / max(mx, 1e-5);
      float mag = clamp((min(c.r, c.b) - c.g) / max(mx, 1e-5), 0.0, 1.0);
      float cya = clamp((min(c.g, c.b) - c.r) / max(mx, 1e-5), 0.0, 1.0);
      float S = mix(0.74 - 0.30 * mag - 0.14 * cya, uPc24SatMax - 0.16 * mag - 0.06 * cya, uPc24Iri);
      if (sat > S && mx > 1e-5) {
        float den = (mx - mn) - S * (mx - Lq);
        float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
        c = max(mix(vec3(Lq), c, k), 0.0);
      }
    }
    c = max(c, vec3(0.0));
    if (uTaa > 0.5 && uTaaMode > 1.5) { // pcJwst14 moving: reproject history by representative depth, clamp, blend
      vec4 cur14 = vec4(c, a);
      if (any(isnan(c)) || isnan(a) || (a < 0.0015 && dot(c, LW) < 0.0015)) cur14 = vec4(0.0);
      float tR14 = taaA > 1e-3 ? taaT / taaA : ((tScene < 1e19) ? tScene : 0.5 * (tNear + tFar));
      vec4 pc14 = uTaaPrevVP * vec4(ro + rd * tR14, 1.0);
      vec2 puv14 = pc14.xy / max(pc14.w, 1e-6) * 0.5 + 0.5;
      float w14 = uTaaAlpha;
      if (pc14.w <= 0.0 || any(lessThan(puv14, vec2(0.0))) || any(greaterThan(puv14, vec2(1.0)))) w14 = 1.0;
      else if (step(texture(uDepth, gl_FragCoord.xy / uResolution).x, 0.99999) != step(texture(uTaaHistD, puv14).x, 0.99999)) w14 = 1.0;
      vec4 h14 = texture(uTaaHist, puv14);
      vec4 r14 = uTaaClamp * cur14 + uTaaClampAbs;
      h14 = clamp(h14, cur14 - r14, cur14 + r14);
      gl_FragColor = mix(h14, cur14, w14);
      return;
    }
    if (any(isnan(c)) || isnan(a)) discard;
    if (a < 0.0015 && dot(c, LW) < 0.0015) discard;
    gl_FragColor = vec4(c, a);
    if (uPc22Dbg > 0.5) {
      float Tf3 = (TrFront.r + TrFront.g + TrFront.b) * 0.333;
      gl_FragColor = vec4(1.0 - Tf3, 1.0 - Tm, metalHard, 1.0);
    }
    return;
  }
  vec3 colPreSupp22 = col; // pc22g
  // Near-star suppress ONLY over metal silhouette — open gas keeps lit shell.
  // Old mix(starGlowGate) + wide uStructGlow kill blackened the nebula around the star.
  {
    float metalSupp = clamp(metalHard * 0.95 + metalCov * 0.35, 0.0, 1.0);
    float suppress = mix(1.0, max(starGlowGate, 0.08), metalSupp * clamp(starMask * 0.7 + glowCov * 0.35, 0.0, 1.0));
    colPreSupp22 = col; // pc22g
    col *= suppress;
  }

  float Tmean = (Tr.r + Tr.g + Tr.b) * 0.333;
  float TmeanStar = (TrStar.r + TrStar.g + TrStar.b) * 0.333;
  float Tfront = (TrFront.r + TrFront.g + TrFront.b) * 0.333;
  // Pinpoint glimmer through thick dust (sprites own the disc; volume stays soft)
  float pin = (tStar > tNear && tStar < tFar) ? exp(-pow(dRay / (0.035 * uR), 2.0)) : 0.0;
  // No pin floor through thick dens — dens must fully bury (was mint ball leak)
  TmeanStar = mix(TmeanStar, max(TmeanStar, 0.12 * pin), step(0.55, TmeanStar));
  // Optical coverage only — never invent α from glow energy (that bleached metal white).
  float Tvis = mix(Tmean, TmeanStar, starMask * 0.65);
  float opticalA = clamp(1.0 - Tvis, 0.0, 0.995);
  float frontA = clamp(1.0 - clamp(Tfront, 0.0, 1.0), 0.0, 0.995);
  // Rays through the star neighborhood: dens OD must not own α (mud silhouette)
  {
    float starNearA = rayNearStar * (1.0 - metalHard);
    opticalA *= mix(1.0, 0.28, starNearA);
    frontA *= mix(1.0, 0.32, starNearA);
  }
  col *= clamp(uIntensity, 0.0, 1.55);
  // pc11 atmospheric perspective: distant gas cools + softens
  {
    float Tnow = (Tr.r + Tr.g + Tr.b) * 0.333;
    float farHaze = pow(clamp(1.0 - Tnow, 0.0, 1.0), 0.85);
    vec3 coolFar = vec3(0.55, 0.72, 1.05);
    col = mix(col, col * coolFar, farHaze * 0.10 * (1.0 - metalHard)); // pc11b milder
  }
  // Gentle HDR knee only (OutputPass does ACES once)
  float Lc = dot(col, vec3(0.2126, 0.7152, 0.0722));
  const float KNEE = 1.55;
  if (Lc > 1e-5) col *= (KNEE * (1.0 - exp(-Lc / KNEE))) / Lc;
  float energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 colVol22 = colPreSupp22 * clamp(uIntensity, 0.0, 1.55); // pc22g: un-suppressed front march
  {
    float LcU = dot(colVol22, vec3(0.2126, 0.7152, 0.0722));
    if (LcU > 1e-5) colVol22 *= (KNEE * (1.0 - exp(-LcU / KNEE))) / LcU;
  }
  float aVol22 = clamp(1.0 - Tfront, 0.0, 1.0);

  // Optical α from transmittance. Bright emission over metal BLEACHES via
  // out=col+(1-α)·dst — so over metal we FORCE ABSORPTION-ONLY veil (dark premul).
  // densFront* = RAW dens pre shell-carve, only while t < tScene (camera→metal).
  // pc10d: dens burial stronger than pc9 for edge highlights, WITHOUT nuking nebula luminance.
  // densNear helps coplanar burial lightly; metalAny stays near pc9 (soft edge catch only).
  float densVeil = smoothstep(0.003, 0.10, densFrontMax) * 1.15
                 + smoothstep(0.0015, 0.08, densFrontAcc / max(uR, 1e-3)) * 0.85
                 + smoothstep(0.003, 0.08, densNearMax) * 0.55; // pc13 dens wins
  float alpha = clamp(max(opticalA, frontA * 0.95), 0.0, 0.995); // pc22 was 0.96 (4% bleed-through)

  float metalAny = max(metalHard, smoothstep(0.08, 0.48, metalCov)); // pc16 tighter soft-edge
  float densPresent = smoothstep(0.00012, 0.016, densFrontMax + densVeil * 0.85 + densNearMax * 0.55);
  // pc16: also count lane absorption as dens presence (lanes are the FG veil)
  densPresent = max(densPresent, (1.0 - laneTr) * 0.98);
  if (metalAny > 0.05 && densPresent > 0.008) {
    float Tf = clamp(Tfront, 0.0, 1.0);
    float aAbs = clamp(max(1.0 - Tf * Tf, densVeil * 1.65), 0.0, 0.99) * densPresent;
    aAbs = max(aAbs, smoothstep(0.0003, 0.022, densFrontMax) * 0.99 * densPresent);
    aAbs = max(aAbs, smoothstep(0.004, 0.08, densFrontAcc / max(uR, 1e-3)) * 0.96 * densPresent);
    aAbs = max(aAbs, smoothstep(0.003, 0.07, densNearMax) * 0.88 * densPresent);
    float bleachRisk = smoothstep(0.004, 0.055, energy) * (1.0 - smoothstep(0.38, 0.90, alpha));
    aAbs = max(aAbs, bleachRisk * 0.96);
    alpha = mix(alpha, max(alpha, aAbs), densPresent * metalAny);
    alpha = min(alpha, 0.98);
    // pc11b: cool luminous dens haze over metal (readable silhouette) — achromatic to kill yise,
    // NOT near-black mud. Cap raised so FG decks sit in front of visible gas, not void.
    // pc13d: VISIBLE dens burial — darkened palette dust, not invisible black-on-black
    vec3 dustAlb = mix(uPalDeep, mix(uPal0, uPal3, 0.30), 0.22) * vec3(0.085, 0.090, 0.095);
    float absorbW = densPresent * metalAny;
    absorbW = max(absorbW, bleachRisk * metalAny * 0.95);
    absorbW = max(absorbW, densPresent * metalAny * smoothstep(0.008, 0.14, densFrontMax) * 0.98);
    absorbW = max(absorbW, densPresent * metalAny * smoothstep(0.008, 0.10, densNearMax) * 0.80);
    absorbW = clamp(absorbW * 1.35, 0.0, 1.0);
    absorbW = max(absorbW, (1.0 - laneTr) * metalAny * 0.98);
    // pc20d: contact densNear crushes to dark veil; FG dens (wrap) keeps more of its marched color
    float contactCrush = smoothstep(0.0008, 0.045, densNearMax);
    absorbW *= mix(0.08, 1.0, contactCrush); // pc20e: even more FG dens kept
    float atmosFar = (tScene < 1e19) ? smoothstep(uR * 0.85, uR * 4.5, tScene) : 0.0;
    // Far metal: more luminous cool wrap (atmospheric perspective); near: darker silhouette
    vec3 coolAlb = mix(dustAlb * 0.70, dustAlb * vec3(0.88, 0.95, 1.12), atmosFar);
    // pc18: dens over metal = DARKEN only — never mix gas emission chroma onto hull albedo
    vec3 densHaz = coolAlb * mix(0.35, 0.70, atmosFar);
    float eH = dot(densHaz, vec3(0.2126, 0.7152, 0.0722));
    float hazCap = mix(0.02, 0.16, atmosFar); // pc20e brighter dusty wrap
    if (eH > hazCap) densHaz *= hazCap / max(eH, 1e-4);
    col = mix(col, densHaz, absorbW * mix(0.55, 0.30, atmosFar));
    // Kill hue fringe at dens/glow edge without zeroing energy
    {
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
      vec3 neut = vec3(eB) * mix(vec3(1.0), vec3(0.90, 0.94, 1.06), atmosFar);
      col = mix(col, neut, absorbW * 0.94); // pc12b
    }
    float eM = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // Soft caps: near metal dens can stay dim silhouette; far keeps haze glow
    float cap = mix(0.035, mix(0.006, 0.022, atmosFar), absorbW); // pc14c dark metal; lanes = visible dens
    if (eM > cap) col *= mix(1.0, cap / max(eM, 1e-4), absorbW);
    alpha = max(alpha, absorbW * mix(0.99, 0.88, atmosFar));
    alpha = min(alpha, 0.995); // pc13b dens fully buries metal under cloud
    // pc13d: crush ONLY bright gas lining, keep dens haze readable
    {
      float edgeKill = smoothstep(0.15, 0.65, metalCov) * (1.0 - densPresent * 0.55);
      float eK = dot(col, vec3(0.2126, 0.7152, 0.0722));
      if (eK > 0.08) col *= mix(1.0, 0.25, edgeKill * absorbW);
    }
  }

  // Sky/gas luminance cap. Crush mid/far dens; rescue ONLY tight open core (anti-mud disc).
  {
    float maxL = mix(2.15, 0.32, pow(clamp(alpha, 0.0, 1.0), 0.72)); // pc11
    float starNear = exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0));
    float openNear = starNear * (1.0 - metalHard);
    maxL = max(maxL, mix(0.32, 1.85, openNear));
    float e2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // NO palette rescue into open disc — painted mint thunder orb into empty dens
    if (e2 > maxL) col *= maxL / max(e2, 1e-4);
  }

  // Dens-over-disc: keep existing dens energy ONLY — no synthetic lift plate
  // (lift*clear painted the yellow translucent sphere into empty cavity)
  float starOpen = rayNearStar;
  // Do NOT clear α over metal — that reopened MeshStandard specular under dens.
  float clear = starOpen * (1.0 - max(metalHard, metalAny * 0.85));
  float eNow = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float eKeep = smoothstep(0.08, 0.45, eNow);
  alpha = mix(alpha, min(alpha, mix(0.08, 0.32, eKeep)), clear * 0.45);
  // NO palette lift into empty dens — that was the glowing sphere fill

  // Crush soft dens SHELL / mint THUNDER ORB: any soft circular plate near star.
  // NEVER crush over metalAny — that deleted dens burial and left specular shining through.
  {
    float ndBall = dRay / max(uR, 1e-3);
    float shellR = abs(ndBall - 1.05);
    float shellBall = exp(-shellR * shellR * 6.0);
    float discBall = (1.0 - smoothstep(0.15, 1.25, ndBall)) * smoothstep(0.04, 0.55, alpha);
    float ball = max(shellBall, discBall * 0.92) * (1.0 - max(metalHard, metalAny));
    float softPlate = mix(1.0 - eKeep, 1.0, 0.55) * smoothstep(0.04, 0.42, alpha);
    float crush = clamp(ball * softPlate * 1.55, 0.0, 1.0);
    alpha *= mix(1.0, 0.02, crush);
    col *= mix(1.0, 0.05, crush);
  }

  // pc18: stronger contact dim beside metal — starve bloom of teal limb feed
  {
    float edgeOpen = (1.0 - metalHard) * max(smoothstep(0.06, 0.45, glowCov), smoothstep(0.04, 0.30, metalCov));
    col *= mix(1.0, 0.18, edgeOpen);
    // also neuter chroma on the contact band
    float eC = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, vec3(eC), edgeOpen * 0.75);
  }
  // pc14: composite foreground dust lanes OVER everything behind (premul)
  // pc15: over OPEN pixels lanes may only tint gas already there — never light the black void
  {
    vec3 lw = vec3(0.2126, 0.7152, 0.0722);
    float eBehind = dot(col, lw);
    float eLane = dot(laneL, lw);
    float capL = mix(0.45 * eBehind + 0.0008, 1e3, laneMetal);
    if (eLane > capL) laneL *= capL / max(eLane, 1e-5);
  }
  col += laneL;
  alpha = 1.0 - (1.0 - clamp(alpha, 0.0, 1.0)) * laneTr;
  alpha = min(alpha, 0.995);
  // pc16c: front dens/metal must occlude rear structure — no premul bleach through hulls.
  // Premul out = col + (1-a)*dst: bright col with low a paints teal THROUGH black metal.
  {
    float laneBury = 1.0 - laneTr;
    // Coplanar dens + lanes own the veil; far densFront alone must NOT paint a teal plate
    float nearVeil = max(
      smoothstep(0.001, 0.07, densNearMax),
      laneBury
    );
    nearVeil = max(nearVeil, smoothstep(0.004, 0.12, densFrontAcc / max(uR, 1e-3)) * 0.55);
    float mHard = metalHard;
    float mSoft = max(metalAny * (1.0 - mHard), smoothstep(0.05, 0.40, metalCov) * (1.0 - mHard));
    // pc18: dense coverage / soft AA fringe → opaque near-black (no teal plate on limbs)
    // pc20d: FG dens/lanes composite OVER lit hull (spatial wrap). Desat+L-cap = no teal paint-on-face.
    if (mHard > 0.5 || metalCov > 0.18) {
      float wrapAmt = max(nearVeil, densPresent);
      wrapAmt = max(wrapAmt, (1.0 - laneTr) * 0.98);
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0);
      // allow readable dusty wrap; still far below open-gas bloom levels
      float veilCap = mix(0.04, 0.70, clamp(wrapAmt, 0.0, 1.0)); // pc20e readable wrap
      if (eB > veilCap && eB > 1e-6) col *= veilCap / eB;
      float e2 = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0);
      col = mix(vec3(e2) * vec3(0.88, 0.93, 1.00), col, 0.40); // desat but keep dens identity
      alpha = clamp(max(max(alpha, wrapAmt * 0.88), (1.0 - laneTr) * 0.92), 0.0, 0.88);
      if (wrapAmt < 0.008 && (1.0 - laneTr) < 0.01) { alpha = 0.0; col = vec3(0.0); }
    } else if (mSoft > 0.02 || metalCov > 0.04) {
      float edge = clamp(max(mSoft, smoothstep(0.04, 0.22, metalCov)) * 1.55, 0.0, 1.0);
      alpha = max(alpha, mix(0.85, 1.0, edge));
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
      float veilL = mix(0.0002, 0.004, nearVeil);
      float capE = mix(eB, veilL, edge);
      if (eB > capE) col *= capE / eB;
      float e2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, vec3(e2) * vec3(0.92, 0.94, 0.98), edge);
      // crush residual chroma on soft limb
      col = mix(col, vec3(e2), edge * 0.85);
    }
  }
  // pc22: THICK gas in front of metal = the metal is simply not visible. Use the physical
  // front-to-back result (premul col, alpha = 1 - T_front*laneTr). Thin/contact veil keeps pc20 path.
  if (metalHard > 0.5 && uPc22Bury > 0.0) {
    float aV = aVol22; // dens only (lanes = hull-only veil, keep pc20 path)
    float thick = smoothstep(uPc22Lo, 0.80, aV) * clamp(uPc22Bury, 0.0, 1.0); // pc22i
    vec3 cV = colVol22;
    float eV = dot(cV, vec3(0.2126, 0.7152, 0.0722));
    float maxLV = mix(2.15, 0.32, pow(aV, 0.72)); // same sky/gas cap as open pixels
    if (eV > maxLV) { cV *= maxLV / max(eV, 1e-4); eV = maxLV; }
    // crush an OPEN ray at this screen position would get (shell / disc band) -> no override there
    {
      float ndB = dRay / max(uR, 1e-3);
      float shB = exp(-(ndB - 1.05) * (ndB - 1.05) * 6.0);
      float discB = (1.0 - smoothstep(0.15, 1.25, ndB)) * smoothstep(0.04, 0.55, aV);
      float eKV = smoothstep(0.08, 0.45, eV);
      float crushV = clamp(max(shB, discB * 0.92) * mix(1.0 - eKV, 1.0, 0.55) * smoothstep(0.04, 0.42, aV) * 1.55, 0.0, 1.0);
      cV *= mix(1.0, 0.05, crushV); // pc22f same colour crush as open neighbours
    }
    col = mix(col, cV + laneL * laneTr * 0.0, thick);
    alpha = mix(alpha, max(aV, 1.0 - (1.0 - aV) * laneTr), thick);
  }
  // pc19b: anti white-plate near the star — aperture gas was a flat lavender-white disc.
  {
    float Lp = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float rn = rayNearStar * rayNearStar * (3.0 - 2.0 * rayNearStar);
    col *= mix(1.0, 0.22 / (0.22 + Lp), rn); // pc19d soft knee
    // pc19e: buried star => the dens in front shows its unlit face (dim), never a glowing plate
    col *= mix(1.0, 0.22 + 0.78 * smoothstep(0.0, 0.6, clamp(uStarVis, 0.0, 1.0)), rn);
  }
  // pc19: chroma limiter — no neon magenta/cyan glow (异色). Hue kept, saturation bounded.
  {
    float mx = max(max(col.r, col.g), col.b);
    float mn = min(min(col.r, col.g), col.b);
    float Lq = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = (mx - mn) / max(mx, 1e-5);
    float mag = clamp((min(col.r, col.b) - col.g) / max(mx, 1e-5), 0.0, 1.0); // magenta
    float cya = clamp((min(col.g, col.b) - col.r) / max(mx, 1e-5), 0.0, 1.0); // cyan
    float S = 0.74 - 0.30 * mag - 0.14 * cya;
    if (sat > S && mx > 1e-5) {
      // pc19d: solve mix(L, c, k) so (max-min)/max == S exactly (old form under-corrected blues)
      float den = (mx - mn) - S * (mx - Lq);
      float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
      col = max(mix(vec3(Lq), col, k), 0.0);
    }
  }
  col = max(col, vec3(0.0));
  if (uPc22Bury > 0.0) {
    float physA = (metalHard > 0.5) ? aVol22 : clamp(1.0 - Tmean, 0.0, 1.0);
    physA = 1.0 - (1.0 - physA) * laneTr;
    alpha = max(alpha, physA * clamp(uPc22Bury, 0.0, 1.0) * 0.995); // pc22e
  }
  if (any(isnan(col)) || isnan(alpha)) discard; // pc19g
  energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  if (alpha < 0.0015 && energy < 0.0015) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  if (uPc22Dbg > 0.5) gl_FragColor = vec4(1.0 - Tfront, 1.0 - Tmean, metalHard, 1.0);
}
`;

const QUALITY = {
  // Multi further cuts in recomputeProxy (floor ~24). Prebaked volume carries detail.
  cinematic: { steps: 84, detail: 1.0 }, // pc19
  perf: { steps: 24, detail: 0.0 },
};

/**
 * Create the static wrapping volumetric nebula.
 * @param {number} [_skyRadius] unused — kept for call-site back-compat
 * @param {{ structureRadius?: number, perfMode?: boolean, bakeSize?: number,
 *           depthAware?: boolean, seed?: number,
 *           prebaked?: { data: Uint8Array|ArrayBuffer, size: number },
 *           onBakeProgress?: (p:number)=>void }} [opts]
 */

/**
 * Runtime look presets — form / colour / optical reactions via uniforms.
 * Density texture stays shared (prebaked or one bake); no rebake needed.
 * Keys match URL `?nebula=oil|cool|warm|thin|dense` (optional override).
 * Default diversity path: pickNebulaLook(seed) + applySeedOptics — not sliders.
 *
 * Optical fields (beyond dens/hue/wrap):
 *  film, filmOpd — iridescence strength + OPD fringe scale
 *  hgFwd / hgBack / hgFwdW — dual-lobe HG phase bias
 *  sigmaRgb — chromatic extinction ratios (R penetrates, B dies first)
 *  dustMul / gasEmit / phaseBoost — dust albedo vs ionized emission + scatter
 *  rim / glow / rays / emission / sat / extinctionMul — lighting response
 *  flareMul / grainMul — soft postfx response multipliers (applied in main)
 */
export const NEBULA_LOOKS = {
  // Working v6 dens/intensity (pre thin-wrap crush). Single reads cinematic;
  // multi gets densScale boost in applyOptics to compensate for lite path.
  oil: {
    id: 'oil', label: 'oil',
    densScale: 1.12, hueBias: 0.0, wrapTight: 1.02,
    film: 1.0, filmOpd: 1.85, sat: 1.45, emission: 0.58, rim: 0.85, glow: 0.11, rays: 0.18,
    extinctionMul: 1.08, intensity: 1.18,
    hgFwd: 0.78, hgBack: -0.36, hgFwdW: 0.72,
    sigmaRgb: [0.75, 1.0, 1.32], dustMul: 1.0, gasEmit: 1.0, phaseBoost: 1.0,
    flareMul: 0.65, grainMul: 1.0,
  },
  cool: {
    id: 'cool', label: 'cool',
    densScale: 0.88, hueBias: -0.72, wrapTight: 1.22,
    film: 0.38, filmOpd: 1.35, sat: 1.48, emission: 1.28, rim: 1.35, glow: 0.2, rays: 0.42,
    extinctionMul: 0.88, intensity: 1.22,
    hgFwd: 0.9, hgBack: -0.22, hgFwdW: 0.86,
    sigmaRgb: [0.52, 0.90, 1.55], dustMul: 0.62, gasEmit: 1.42, phaseBoost: 1.28,
    flareMul: 0.78, grainMul: 0.85,
  },
  warm: {
    id: 'warm', label: 'warm',
    densScale: 1.32, hueBias: 0.72, wrapTight: 0.96,
    film: 1.42, filmOpd: 2.35, sat: 1.62, emission: 0.95, rim: 1.05, glow: 0.14, rays: 0.22,
    extinctionMul: 1.22, intensity: 1.2,
    hgFwd: 0.62, hgBack: -0.55, hgFwdW: 0.52,
    sigmaRgb: [1.05, 1.08, 1.10], dustMul: 1.4, gasEmit: 0.68, phaseBoost: 0.82,
    flareMul: 0.48, grainMul: 1.15,
  },
  thin: {
    id: 'thin', label: 'thin',
    densScale: 0.78, hueBias: -0.22, wrapTight: 0.92,
    film: 1.45, filmOpd: 2.55, sat: 1.42, emission: 1.35, rim: 1.48, glow: 0.22, rays: 0.45,
    extinctionMul: 0.68, intensity: 1.24,
    hgFwd: 0.92, hgBack: -0.18, hgFwdW: 0.9,
    sigmaRgb: [0.48, 0.82, 1.42], dustMul: 0.45, gasEmit: 1.55, phaseBoost: 1.38,
    flareMul: 0.8, grainMul: 0.8,
  },
  dense: {
    id: 'dense', label: 'dense',
    densScale: 1.28, hueBias: 0.28, wrapTight: 1.12,
    film: 0.58, filmOpd: 1.18, sat: 1.4, emission: 0.72, rim: 0.82, glow: 0.08, rays: 0.12,
    extinctionMul: 1.35, intensity: 1.1,
    hgFwd: 0.55, hgBack: -0.62, hgFwdW: 0.42,
    sigmaRgb: [0.95, 1.12, 1.48], dustMul: 1.65, gasEmit: 0.55, phaseBoost: 0.68,
    flareMul: 0.38, grainMul: 1.25,
  },
};
export const NEBULA_LOOK_IDS = Object.keys(NEBULA_LOOKS);

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Seed → nebula look id. P1: bias to 3 clear phases (cool/warm/dense), soft variants as spill. */
export function pickNebulaLook(seed) {
  const rnd = mulberry32((seed ^ hashStr('nebula:look') ^ 0xc2b2ae35) >>> 0);
  rnd(); rnd(); // decorrelate sequential seeds
  const phase = (((seed >>> 0) ^ hashStr('nebula:phase')) >>> 0) % 3;
  const phaseLooks = ['cool', 'warm', 'dense'];
  // ~3/4 sticks to phase so re-detect cycles through visibly different faces
  if (rnd() < 0.78) return phaseLooks[phase];
  const weights = { oil: 1.0, cool: 0.85, warm: 0.85, thin: 0.9, dense: 0.7 };
  let total = 0;
  for (const id of NEBULA_LOOK_IDS) total += weights[id] || 1;
  let r = rnd() * total;
  for (const id of NEBULA_LOOK_IDS) {
    r -= weights[id] || 1;
    if (r <= 0) return id;
  }
  return phaseLooks[phase];
}

/**
 * VDB morphology presets — reshape how the shared prebaked dens is sampled
 * (lobe count / anisotropy / offsets). Not palette: same look can still look
 * like silk strands vs petals vs clumps. Applied in setLayout (single-star
 * primary; multi only mild envelope bias so P0-B stays stable).
 */
export const NEBULA_MORPHS = {
  filament: {
    id: 'filament', label: '丝状',
    densBias: 0.98, wrapBias: 0.94,
    // elongated soft ribbon cloud — coherent volume, NOT shredded strands
  },
  lobed: {
    id: 'lobed', label: '叶瓣',
    densBias: 1.04, wrapBias: 1.00,
    // 2–3 soft overlapping petals that merge into one mass
  },
  clumpy: {
    id: 'clumpy', label: '块状',
    densBias: 1.12, wrapBias: 1.06,
    // 2–3 large soft islands with overlap — blocky silhouette, not pepper noise
  },
};
export const NEBULA_MORPH_IDS = Object.keys(NEBULA_MORPHS);

/** Seed → morphology id. Cycles filament/lobed/clumpy so 再侦测 changes shape. */
export function pickNebulaMorph(seed) {
  const rnd = mulberry32((seed ^ hashStr('nebula:morph') ^ 0x27d4eb2d) >>> 0);
  rnd(); rnd();
  const phase = (((seed >>> 0) ^ hashStr('nebula:morphPhase')) >>> 0) % 3;
  const ids = NEBULA_MORPH_IDS;
  // ~85% stick to phase so consecutive seeds land on visibly different faces
  if (rnd() < 0.85) return ids[phase];
  return ids[(phase + 1 + (rnd() < 0.5 ? 0 : 1)) % 3];
}

/**
 * Seed micro-variation on top of a look — wrap / dens / optical jitter so two
 * seeds sharing the same look id still react differently. No rebake.
 */
export function seedOpticsJitter(seed, lookId) {
  const look = NEBULA_LOOKS[lookId] || NEBULA_LOOKS.oil;
  const rnd = mulberry32((seed ^ hashStr('nebula:optics:' + look.id) ^ 0x85ebca6b) >>> 0);
  const j = (a, b) => a + (b - a) * rnd();
  const sig = look.sigmaRgb || [0.75, 1.0, 1.32];
  return {
    densScale: look.densScale * j(0.90, 1.12),
    hueBias: look.hueBias + j(-0.14, 0.14),
    wrapTight: look.wrapTight * j(0.92, 1.10),
    film: look.film * j(0.88, 1.14),
    filmOpd: look.filmOpd * j(0.85, 1.2),
    sat: look.sat * j(0.94, 1.08),
    emission: look.emission * j(0.9, 1.12),
    rim: look.rim * j(0.88, 1.14),
    glow: look.glow * j(0.85, 1.2),
    rays: look.rays * j(0.85, 1.2),
    extinctionMul: look.extinctionMul * j(0.92, 1.1),
    intensity: look.intensity,
    hgFwd: look.hgFwd + j(-0.06, 0.06),
    hgBack: look.hgBack + j(-0.08, 0.08),
    hgFwdW: look.hgFwdW + j(-0.08, 0.08),
    sigmaRgb: [
      sig[0] * j(0.9, 1.12),
      sig[1] * j(0.94, 1.08),
      sig[2] * j(0.9, 1.12),
    ],
    dustMul: look.dustMul * j(0.85, 1.2),
    gasEmit: look.gasEmit * j(0.85, 1.2),
    phaseBoost: look.phaseBoost * j(0.88, 1.15),
    flareMul: look.flareMul * j(0.9, 1.12),
    grainMul: look.grainMul * j(0.9, 1.12),
  };
}

/**
 * Couple nebula optics to the seeded star colour / character.
 * Warm giant → thicker film, softer forward scatter, redder extinction.
 * Cool neutron → thinner film, sharp forward HG, bluer extinction, more gas emit.
 */
export function coupleOpticsToStar(optics, starLook) {
  if (!optics) return optics;
  const out = { ...optics, sigmaRgb: [...(optics.sigmaRgb || [0.75, 1.0, 1.32])] };
  const warmth = starLook?.warmth ?? 0.5; // 0 = ice/neutron, 1 = warm giant
  const size = starLook?.sizeBias ?? 1.0;
  // warmth shifts film / extinction / HG
  out.film = (out.film ?? 1) * (0.85 + 0.35 * warmth);
  out.filmOpd = (out.filmOpd ?? 1.85) * (1.15 - 0.3 * warmth);
  out.hgFwd = (out.hgFwd ?? 0.78) + 0.08 * (1 - warmth) - 0.05 * warmth;
  out.hgBack = (out.hgBack ?? -0.36) - 0.06 * warmth;
  out.hgFwdW = (out.hgFwdW ?? 0.72) + 0.1 * (1 - warmth) - 0.08 * warmth;
  out.gasEmit = (out.gasEmit ?? 1) * (1.2 - 0.35 * warmth);
  out.dustMul = (out.dustMul ?? 1) * (0.8 + 0.4 * warmth);
  out.sigmaRgb[0] *= 0.9 + 0.25 * warmth;
  out.sigmaRgb[2] *= 1.15 - 0.3 * warmth;
  out.glow = (out.glow ?? 0.055) * (0.85 + 0.25 * size);
  out.rays = (out.rays ?? 0.14) * (0.9 + 0.25 * (1 - warmth) + 0.1 * size);
  out.flareMul = (out.flareMul ?? 1) * (0.85 + 0.35 * (starLook?.flareBias ?? 1));
  out.hueBias = (out.hueBias ?? 0) + (warmth - 0.5) * 0.18;
  return out;
}

/* ------------------------------------------------------------------ */
/* Seed palette families (v6) — colour is no longer locked to one       */
/* cyan/magenta/violet ramp. Each family = thin→thick ramp + accent.    */
/* Seed picks a family (weighted by star warmth), then jitters hue,     */
/* accent amount, spatial hue drift and thin-film phase. No sliders.    */
/* All saturated — still no cream / beige / pale mint.                  */
/* ------------------------------------------------------------------ */
export const NEBULA_PALETTES = {
  oil:     { id: 'oil',     label: 'oil', warm: 0.35, greenCap: 0.88, film: [0.00, 0.55, 0.80],
    p0: [0.02, 0.78, 1.00], p1: [0.08, 0.71, 1.00], p2: [1.00, 0.19, 0.47], p3: [0.46, 0.15, 1.00], acc: [0.69, 0.20, 1.00] },
  hubble:  { id: 'hubble',  label: 'hubble',   warm: 0.65, greenCap: 1.25, film: [0.10, 0.30, 0.62],
    p0: [0.10, 0.78, 1.00], p1: [0.10, 0.85, 0.72], p2: [1.00, 0.60, 0.10], p3: [0.80, 0.22, 0.06], acc: [0.25, 0.45, 1.00] },
  halpha:  { id: 'halpha',  label: 'halpha',   warm: 0.8,  greenCap: 0.8,  film: [0.00, 0.62, 0.72],
    p0: [1.00, 0.50, 0.62], p1: [1.00, 0.22, 0.36], p2: [0.85, 0.05, 0.20], p3: [0.36, 0.04, 0.24], acc: [0.22, 0.55, 1.00] },
  emerald: { id: 'emerald', label: 'emerald',  warm: 0.2,  greenCap: 1.5,  film: [0.40, 0.10, 0.62],
    p0: [0.12, 1.00, 0.85], p1: [0.04, 0.88, 0.50], p2: [0.00, 0.62, 0.48], p3: [0.02, 0.30, 0.40], acc: [0.95, 0.28, 0.70] },
  ember:   { id: 'ember',   label: 'ember',   warm: 1.0,  greenCap: 0.95, film: [0.00, 0.18, 0.42],
    p0: [1.00, 0.70, 0.22], p1: [1.00, 0.40, 0.08], p2: [0.92, 0.12, 0.06], p3: [0.38, 0.04, 0.12], acc: [0.15, 0.70, 1.00] },
  azure:   { id: 'azure',   label: 'azure',     warm: 0.0,  greenCap: 0.95, film: [0.55, 0.62, 0.78],
    p0: [0.55, 0.88, 1.00], p1: [0.18, 0.55, 1.00], p2: [0.12, 0.24, 0.95], p3: [0.14, 0.06, 0.48], acc: [0.78, 0.40, 1.00] },
  aurora:  { id: 'aurora',  label: 'aurora',   warm: 0.25, greenCap: 1.5,  film: [0.30, 0.05, 0.70],
    p0: [0.18, 1.00, 0.62], p1: [0.08, 0.80, 0.92], p2: [0.55, 0.20, 1.00], p3: [0.85, 0.10, 0.55], acc: [1.00, 0.72, 0.18] },
  sunset:  { id: 'sunset',  label: 'sunset',   warm: 0.9,  greenCap: 0.95, film: [0.05, 0.35, 0.65],
    p0: [1.00, 0.78, 0.30], p1: [1.00, 0.45, 0.35], p2: [0.92, 0.14, 0.55], p3: [0.26, 0.10, 0.62], acc: [0.10, 0.80, 1.00] },
  uv:      { id: 'uv',      label: 'uv',   warm: 0.3,  greenCap: 0.8,  film: [0.60, 0.70, 0.90],
    p0: [0.80, 0.60, 1.00], p1: [0.60, 0.25, 1.00], p2: [0.30, 0.20, 1.00], p3: [0.20, 0.04, 0.42], acc: [1.00, 0.30, 0.60] },
  tidal:   { id: 'tidal',   label: 'tidal',   warm: 0.55, greenCap: 1.2,  film: [0.45, 0.25, 0.10],
    p0: [0.30, 0.95, 1.00], p1: [0.00, 0.62, 0.72], p2: [0.95, 0.45, 0.22], p3: [0.32, 0.10, 0.16], acc: [1.00, 0.80, 0.28] },
};
export const NEBULA_PALETTE_IDS = Object.keys(NEBULA_PALETTES);

/** Hue rotation about the grey axis (matches GLSL hueRot). */
function hueRotRGB(c, a) {
  const k = 0.57735027;
  const ca = Math.cos(a), sa = Math.sin(a);
  const dot = k * (c[0] + c[1] + c[2]);
  // cross(k, c) with k=(k,k,k)
  const cx = k * (c[2] - c[1]), cy = k * (c[0] - c[2]), cz = k * (c[1] - c[0]);
  return [
    Math.max(0, c[0] * ca + cx * sa + k * dot * (1 - ca)),
    Math.max(0, c[1] * ca + cy * sa + k * dot * (1 - ca)),
    Math.max(0, c[2] * ca + cz * sa + k * dot * (1 - ca)),
  ];
}

/** Seed (+ star warmth) → palette id. Warm stars lean warm families, not locked. */
export function pickNebulaPalette(seed, starLook = null) {
  const rnd = mulberry32((Math.imul(seed >>> 0, 0x9e3779b1) ^ hashStr('nebula:palette')) >>> 0);
  rnd(); rnd(); // decorrelate sequential seeds
  const warmth = starLook?.warmth ?? 0.5;
  let total = 0;
  const ws = NEBULA_PALETTE_IDS.map((id) => {
    const pw = NEBULA_PALETTES[id].warm;
    const w = 0.7 + 0.6 * (1 - Math.abs(pw - warmth));
    total += w;
    return w;
  });
  let r = rnd() * total;
  for (let i = 0; i < ws.length; i++) {
    r -= ws[i];
    if (r <= 0) return NEBULA_PALETTE_IDS[i];
  }
  return 'oil';
}

/** Palette id + seed → concrete uniforms (hue jitter / accent / drift / film phase). */
export function seedPalette(seed, id) {
  const base = NEBULA_PALETTES[id] || NEBULA_PALETTES.oil;
  const rnd = mulberry32((seed ^ hashStr('nebula:palette:' + base.id) ^ 0x7f4a7c15) >>> 0);
  const j = (a, b) => a + (b - a) * rnd();
  const hue = j(-0.32, 0.32); // ±18° whole-family shift
  const rot = (c) => hueRotRGB(c, hue);
  const p0 = rot(base.p0), p1 = rot(base.p1), p2 = rot(base.p2), p3 = rot(base.p3);
  const acc = hueRotRGB(base.acc, hue + j(-0.25, 0.25));
  const deep = p3.map((v) => v * 0.24 + 0.012);
  const silver = p0.map((v) => 0.55 + 0.45 * v);
  return {
    id: base.id, label: base.label,
    p0, p1, p2, p3, acc, deep, silver,
    accentAmt: j(0.25, 0.6),
    hueSpread: j(0.35, 1.1) * (rnd() < 0.5 ? -1 : 1),
    greenCap: base.greenCap,
    filmPhase: base.film.map((v) => v + j(-0.08, 0.08)),
  };
}

/* ------------------------------------------------------------------ */
/* Stardust (星尘): simple additive sparkles only. No dens/OD/metal     */
/* burial, no volume shadow, no Tyndall. Placement may use dens bake;   */
/* shading is pure additive twinkle lit by stars.                       */
/* ------------------------------------------------------------------ */
const dustVert = /* glsl */ `
#define MAX_STARS 4
attribute float aSize;
attribute float aDens;    // local baked density 0..1 — drives occlusion alpha
attribute vec4 aRnd;      // x twinkle phase, y palette pick, z sparkle, w lobe hue
uniform float uTime;
uniform float uPixelScale;
uniform float uDustBright;
uniform float uIntensity;
uniform float uStructGlow; // metal occludes star → kill near-star dust plate
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uR;
uniform int   uStarCount;
uniform vec3  uStarsPos[MAX_STARS];
uniform float uStarsPow[MAX_STARS];
uniform float uStarsScale[MAX_STARS];
uniform vec3  uStarsCol[MAX_STARS];
uniform vec3  uPal0;
uniform vec3  uPal1;
uniform vec3  uPal2;
uniform vec3  uPalAccent;
// pc22: LOS transmittance through baked dens (stardust behind thick gas is extinguished)
precision highp sampler3D;
uniform sampler3D uVol;
uniform float uHalfSize;
uniform float uWrapTight;
uniform float uDensScale;
uniform float uExtinction;
uniform int   uLobeCount;
uniform vec3  uLobeC[5];
uniform mat3  uLobeM[5];
uniform float uLobeW[5];
uniform vec3  uCenter;
uniform vec3  uProxyC;
uniform float uBoundR;
uniform float uDustLos;
uniform float uPc22Thick;
uniform float uDustAA;      // pc24a: 1 = resolved energy-conserving Gaussian splats (no sub-pixel popping)
uniform float uDustSigMin;  // pc24a: min Gaussian sigma in px
uniform float uDustSparkGain; // pc24a: spark energy gain (perceived presence after spreading)
uniform float uDustSigK;    // pc26a: sigma per projected px (was 0.1147)
uniform float uDustPeakCap; // pc26a: max linear peak luminance of a splat (0 = off)
uniform float uDustArea;    // pc27a: 1 = pixel-area integrated splat
uniform float uDustKSig;    // pc27a: kernel Gaussian sigma (px)
uniform float uDustKBox;    // pc27a: kernel box width (px), 0 = plain Gaussian
varying vec2  vCpx;         // pc27a: projected centre (px)
varying float vArea;        // pc27a
float dustDensAt(vec3 pl) {
  float keep = 1.0;
  float inv2H = uWrapTight / (2.0 * uHalfSize);
  for (int i = 0; i < 5; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * inv2H;
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    keep *= 1.0 - clamp(texture(uVol, tc + 0.5).r * uLobeW[i] * (1.0 - smoothstep(0.40, 0.495, ma23)), 0.0, 1.0); // pc23d
  }
  return 1.0 - keep;
}
varying vec3  vCol;
varying float vSpark;
varying float vCover;
varying float vViewZ;
varying float vSig;
varying float vGlow; // pcDustJwst3: 1 = JWST mini-spike star (same style as primary)
varying float vPsz;  // pcDustJwst7: gl_PointSize for 1px analytic spike width
varying float vMag;  // pcJwst9: spike magnitude 0..1 (power-law, glow stars only)
varying float vCoreV; // pcJwst9: per-star core size variation 0..1

vec3 hueRot(vec3 c, float a) {
  const vec3 k = vec3(0.57735027);
  float ca = cos(a);
  return max(c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca), 0.0);
}

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float I = 0.0;
  vec3 sc = vec3(0.0);
  for (int k = 0; k < MAX_STARS; k++) {
    if (k >= uStarCount) break;
    float nd = length(position - uStarsPos[k]) / (uR * uStarsScale[k]);
    float ik = uStarsPow[k] / (1.0 + nd * nd * 2.2);
    I += ik;
    sc += ik * uStarsCol[k];
  }
  sc /= max(I, 1e-4);
  float pick = aRnd.y;
  vec3 pal = mix(uPal0, uPal1, smoothstep(0.0, 0.5, pick));
  pal = mix(pal, uPal2, smoothstep(0.5, 0.85, pick));
  pal = mix(pal, uPalAccent, step(0.9, pick));
  pal = hueRot(pal, aRnd.w);
  float spark = step(0.5, aRnd.z);
  float glowStar = step(1.5, aRnd.z); // pcDustJwst3: rare JWST mini-spike field stars
  // pcDustJwst3: richer JWST hierarchy — cool / warm / muted / bright white layers
  float coolW = smoothstep(0.0, 0.32, pick) * (1.0 - smoothstep(0.32, 0.48, pick));
  float mutedW = smoothstep(0.42, 0.58, pick) * (1.0 - smoothstep(0.58, 0.72, pick));
  float warmW = smoothstep(0.68, 1.0, pick);
  vec3 cool = vec3(0.42, 0.82, 1.55); // ice cyan
  vec3 warm = vec3(1.55, 0.58, 0.32); // amber/orange
  vec3 muted = vec3(0.78, 0.72, 0.68); // dusty beige-grey
  vec3 baseW = vec3(1.06, 1.02, 0.98);
  vec3 tint = mix(baseW, cool, coolW * 1.05);
  tint = mix(tint, muted, mutedW * 0.95);
  tint = mix(tint, warm, warmW * 1.05);
  tint = hueRot(tint, aRnd.w * 0.55);
  // value hierarchy: most motes dim/muted; sparks punch; glowStar slightly peach-lifted
  float valMul = mix(0.55, 1.35, pow(aRnd.x, 1.35));
  vec3 c = mix(pal * 0.22 + tint * 0.78, tint, 0.40 + 0.45 * spark) * mix(sc, vec3(1.0), 0.55);
  c = mix(c, tint, 0.42) * valMul;
  c = mix(c, tint * vec3(1.12, 1.02, 0.98), glowStar * 0.55); // pcDustJwst3 bright core for spikes
  float tw = 0.88 + 0.12 * sin(aRnd.x * 43.0); // pc20: static phase (no uTime flicker)
  float size = aSize * uPixelScale / max(-mv.z, 0.1);
  float px = max(size, 1.0);
  // sub-pixel motes keep tiny energy; aRnd.x varies brightness (fine dust field)
  float cov = min(1.0, size * size);
  float brightVar = mix(0.16, 2.25, pow(aRnd.x, 1.55)); // pcDustJwst2 wider value range
  float Tl = 1.0;
  if (uDustLos > 0.0) {
    vec3 camL = cameraPosition - uCenter;
    vec3 seg = position - camL;
    float Ls = length(seg);
    vec3 rdL = seg / max(Ls, 1e-4);
    vec3 oc = camL - uProxyC;
    float bq = dot(oc, rdL);
    float hq = bq * bq - (dot(oc, oc) - uBoundR * uBoundR);
    if (hq > 0.0) {
      hq = sqrt(hq);
      float t0 = max(-bq - hq, 0.0);
      float t1 = min(-bq + hq, Ls - 0.015 * uR);
      if (t1 > t0) {
        float dtl = (t1 - t0) / 10.0;
        float tau = 0.0;
        for (int i = 0; i < 10; i++) {
          vec3 q = camL + rdL * (t0 + (float(i) + 0.5) * dtl);
          float dd = dustDensAt(q) * uDensScale;
          float ndq = length(q - uStarsPos[0]) / max(uR * uStarsScale[0], 1e-3);
          dd *= mix(1.0, 0.08, 1.0 - smoothstep(0.12, 1.15, ndq)); // same cavity carve as volume
          dd *= 1.0 + uPc22Thick * smoothstep(0.20, 0.65, dd);
          tau += dd * dtl;
        }
        Tl = exp(-tau * uExtinction * 1.45 * uDustLos);
      }
    }
  }
  vCol = Tl * c * I * uDustBright * mix(0.22, 3.6, spark) * tw * cov * brightVar * clamp(uIntensity, 0.0, 1.5);
  vSpark = spark;
  vCover = 0.0; // unused — additive sparkles only
  vViewZ = -mv.z;
  // pcDustJwst8: hard discs + rare hex spikes; smaller PG so bloom cannot square-plate
  vSig = 0.0;
  vArea = 0.0;
  vGlow = glowStar;
  vMag = glowStar > 0.5 ? (aRnd.z >= 1.95 ? clamp(aRnd.z - 2.0, 0.0, 1.0) : -1.0) : 0.0; // pcJwst9: -1 = bright core, no spikes
  vCoreV = fract(sin(aRnd.x * 91.7 + aRnd.y * 37.3) * 43758.5453); // pcJwst9 static per-star
  {
    float sE = min(size, 5.5);
    float eK = 0.0827 * sE * sE * mix(0.04, 1.25, spark) + 0.0206 * sE * sE * spark;
    vec3 eCol = Tl * c * I * uDustBright * mix(0.22, 3.6, spark) * tw * brightVar * clamp(uIntensity, 0.0, 1.5)
         * eK * mix(1.0, uDustSparkGain, spark);
    if (glowStar > 0.5) {
      // pcDustJwst8b: keep under bloom thr — hard core+needles readable without soft plate
      // pcJwst9: sprite (=spike length) scales strongly with power-law magnitude
      float mg = max(vMag, 0.0);
      float jit = 0.85 + 0.30 * fract(aRnd.x * 17.31 + aRnd.y * 5.7);
      // pcJwst11: only top field stars (m>=0.70, ~3-5) keep real spikes; the rest = tiny soft sparkle
      float topS = step(0.70, mg);
      float mmS = clamp(mg / 0.70, 0.0, 1.0);
      float twS = smoothstep(0.70, 0.98, mg); // pcJwst11b: continuous ramp, only the very brightest get full JWST length
      float PG = floor(mix(mix(7.0, 27.0, mmS), mix(27.0, 124.0, pow(twS, 1.3)), topS) * mix(0.9, 1.1, fract(aRnd.y * 23.9)) * 0.5) * 2.0 + 1.0;
      vCol = eCol * 3.20 * (vMag < 0.0 ? mix(1.40, 2.10, fract(aRnd.y * 41.3)) : mix(mix(0.95, 1.20, mmS), mix(1.25, 1.60, mg), topS) * jit);
      if (vMag < 0.0) PG = 9.0;
      gl_PointSize = PG;
      vPsz = PG;
    } else {
      float target = clamp(mix(3.0, 4.4, spark) * clamp(sE / 2.0, 0.85, 1.35), 3.0, 5.0);
      float P = min(2.0 * ceil(0.5 * target) + 1.0, 5.0);
      vCol = eCol * (1.35 / max(P * P * 0.22, 0.60));
      gl_PointSize = P;
      vPsz = P;
    }
  }
  gl_Position = projectionMatrix * mv;
  vCpx = (gl_Position.xy / gl_Position.w * 0.5 + 0.5) * uResolution; // pc27a
}
`;
const dustFrag = /* glsl */ `
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uR;
varying vec3  vCol;
varying float vSpark;
varying float vCover;
varying float vViewZ;
varying float vSig;
varying float vGlow; // pcDustJwst3 mini-spike
varying float vPsz;  // pcDustJwst7
varying float vMag;  // pcJwst9
varying float vCoreV; // pcJwst9
varying vec2  vCpx;  // pc27a
varying float vArea; // pc27a
uniform float uDustKSig;
uniform float uDustKBox;
uniform float uDustPeakK;
uniform sampler2D uPsf; // pcDustJwst3c JWST PSF impostor
float erf27(float x) { // Abramowitz-Stegun style, |err| < 2e-4
  float x2 = x * x; float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}
float Phi27(float x) { return 0.5 + 0.5 * erf27(x * 0.70710678); }
float cdf27(float u) { // CDF of Gaussian(sigma) * box(width)
  float sg = max(uDustKSig, 0.05); float wb = uDustKBox;
  if (wb < 1e-3) return Phi27(u / sg);
  float a = u + 0.5 * wb, b = u - 0.5 * wb;
  float Ga = a * Phi27(a / sg) + sg * 0.39894228 * exp(-0.5 * a * a / (sg * sg));
  float Gb = b * Phi27(b / sg) + sg * 0.39894228 * exp(-0.5 * b * b / (sg * sg));
  return (Ga - Gb) / wb;
}
float pxw27(float d) { return max(cdf27(d + 0.5) - cdf27(d - 0.5), 0.0); }
float dustViewZ(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}
void main() {
  // pcDustJwst8: CLEAR square soft plates — discard r>0.80, falloff 0.72-0.80
  // spike = hard core + DF thin needles ONLY (NO large soft halo underlay)
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float dist = length(q);
  vec3 emit = vec3(0.0);
  float alpha = 0.0;
  if (dist > 0.78) discard;
  float edgeWin = 1.0 - smoothstep(0.70, 0.78, dist);
  float psz = max(vPsz, 1.0);
  if (vGlow > 0.5) {
    // pcJwst9: photographic JWST PSF — hard core + thin needles fading smoothly (no glyph ends)
    float noSpk = step(vMag, -0.5);
    float m = max(vMag, 0.0);
    float halfPx = psz * 0.5;
    vec2 p = q * halfPx;              // pixel offset from centre
    float rpx = length(p);
    float top = step(0.70, m);          // pcJwst11
    float mm = clamp(m / 0.70, 0.0, 1.0);
    float tw = smoothstep(0.70, 0.98, m); // pcJwst11b
    float coreR = mix(mix(1.05, 1.55, mm), mix(1.55, 2.6, tw * tw), top) * mix(0.88, 1.12, vCoreV);
    if (noSpk > 0.5) coreR = mix(1.45, 2.40, vCoreV);
    float core = smoothstep(coreR + 0.75, max(coreR - 0.75, 0.0), rpx) * 3.4;
    // compact PSF shoulder only on the biggest stars (few px, not a halo)
    core += exp(-rpx / mix(0.7, 1.9, m)) * 0.55 * tw * tw * top;
    float Lpx = halfPx * 0.74;        // needle ends fade to 0 before edge window
    float sig = mix(0.40, mix(0.42, 0.56, tw), top);   // gaussian width (px) — thin
    float amp = mix((0.07 + 0.17 * mm) * smoothstep(0.15, 0.40, mm), 0.65 * (0.22 + 0.78 * tw * tw) * (0.28 + 0.72 * pow(m, 0.75)), top); // pcJwst11d // pcJwst11 low-contrast sparkle
    float kNear = mix(0.8, mix(0.9, 0.6 + 1.4 * m, tw), top); // pcJwst11e: less near-core blob on top stars      // near-core 1/r-like boost scale
    vec3 spk = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      float a = float(i) * 1.04719755;
      vec2 dir = vec2(cos(a), sin(a));
      float across = abs(p.x * dir.y - p.y * dir.x);
      float along = abs(dot(p, dir));
      float prof = exp(-0.5 * across * across / (sig * sig));
      float nf = mix(0.06, mix(0.08, 0.20, tw), top);
      float nearB = nf + (1.0 - nf) / (1.0 + along / kNear);
      // per-channel length: red diffracts farther -> faint warm fringe at tips
      vec3 t = clamp(along / (Lpx * vec3(1.0, 0.94, 0.86)), 0.0, 1.0);
      vec3 fall = (1.0 - t) * (1.0 - t) * mix(1.0 - t, 1.0 - t * 0.35, tw * top);
      spk += prof * nearB * fall;
    }
    // JWST secondary: faint short pair perpendicular to the 0deg pair, biggest stars only
    {
      float sec = tw * top;
      float across = abs(p.x);
      float along = abs(p.y);
      float prof = exp(-0.5 * across * across / (0.45 * 0.45));
      float t = clamp(along / (Lpx * 0.48), 0.0, 1.0);
      spk += vec3(prof * (1.0 - t) * (1.0 - t) * 0.22 * sec / (1.0 + along / 6.0));
    }
    // spikes carry the star tint (vCol) with slightly whiter inner part
    float spkNorm = min(1.0, 3.5 / max(dot(vCol, vec3(0.2126, 0.7152, 0.0722)), 1e-3)); // pcJwst11e: arm radiance stops scaling with star brightness (no saturated fat crosses)
    vec3 shapeC = vec3(core) + spk * amp * 1.05 * spkNorm * (1.0 - noSpk);
    shapeC *= edgeWin;
    if (max(shapeC.r, max(shapeC.g, shapeC.b)) < 0.006) discard;
    emit = vCol * shapeC * vec3(1.02, 0.99, 0.96);
    alpha = 0.0;
  } else {
    // Pure hard analytic core ONLY (no micro-needles, no soft glow plate); pcJwst9 size varies per star
    float coreRadPx = mix(1.55, 2.20, vSpark) * mix(0.72, 1.12, vCoreV);
    float aaPx = mix(0.55, 0.85, vSpark);
    float r0 = (coreRadPx * 2.0) / psz;
    float aa = (aaPx * 2.0) / psz;
    float hard = smoothstep(r0 + aa, max(r0 - aa, 0.0), dist) * edgeWin;
    if (hard < 0.015) discard;
    emit = vCol * hard * mix(1.00, 1.40, vSpark) * mix(1.22, 0.95, vCoreV);
    alpha = 0.0;
  }
  // mild peak compress (spikes less compressed so needles stay readable)
  {
    float lum = dot(emit, vec3(0.2126, 0.7152, 0.0722));
    emit *= 1.0 / (1.0 + lum * mix(0.30, 0.06, vGlow)); // pcDustJwst7b: less spike crush
  }
  {
    float mx = max(emit.r, max(emit.g, emit.b));
    float K = 1.20;
    if (mx > K) { float e = mx - K; emit *= (K + e / (1.0 + e * 2.0)) / mx; } // pcJwst9 knee (max ~1.8)
  }
  if (uHasDepth > 0.5) {
    float dz = texture2D(uDepth, gl_FragCoord.xy / uResolution).x;
    if (dz < 0.99999) {
      float sceneZ = dustViewZ(dz);
      float gap = sceneZ - vViewZ;
      float band = max(0.04 * uR, 0.12);
      float gate = smoothstep(band * 0.15, band, gap);
      emit *= gate;
      alpha *= gate;
    }
  }
  if (alpha < 1e-6 && max(emit.r, max(emit.g, emit.b)) < 1e-6) discard;
  gl_FragColor = vec4(emit, alpha);
}
`;

/* small mat3 helpers (row-major arrays) */
function m3mulv(m, v) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ];
}
function randRot(rnd) {
  // uniform random rotation (Shoemake quaternion)
  const u1 = rnd(), u2 = rnd() * Math.PI * 2, u3 = rnd() * Math.PI * 2;
  const a = Math.sqrt(1 - u1), b = Math.sqrt(u1);
  const q = new THREE.Quaternion(a * Math.sin(u2), a * Math.cos(u2), b * Math.sin(u3), b * Math.cos(u3));
  return new THREE.Matrix4().makeRotationFromQuaternion(q);
}

const PC26_SPREAD_LO = 0.04, PC26_SPREAD_HI = 0.30; // pc26c palette circ-var -> gain 1..0
const MAX_LOBES = 5;
const MAX_STARS = 4;
const DUST_MAX = 24000; // pcDustJwst8: hard discs + fewer hex spikes (no soft plates)
const DUST_BRIGHT = 0.92; // pcDustJwst8: energy spread over discs
const JWST9_SPIKE_KEEP = 0.25;
const JWST9_SPIKE_CAP = 40;   // pcJwst9: max spike stars per build // pcJwst9: fraction of jwst8 hex candidates that keep spikes
function jwst9Hash(k) {
  let x = Math.imul((k ^ 0x9e3779b9) >>> 0, 0x85ebca6b);
  x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
const STARFIELD_STARS = 90000; // pcDustJwst8: hard pinpoints only (no low-res spike stamps)
const STARFIELD_W = 4096;
const STARFIELD_H = 2048;

export function createNebula(_skyRadius = 500, opts = {}) {
  const R = opts.structureRadius ?? 8;
  const boundR = R * 1.95;
  const halfSize = R * 2.0;
  const prebaked = opts.prebaked || null;
  const bakeSize = prebaked?.size ?? opts.bakeSize ?? (opts.perfMode ? 80 : 96);
  const depthAware = opts.depthAware ?? true;
  const seed = opts.seed ?? 3.1;
  const extinction = 1.45 / (R / 8); // lighter plate — bright MeshBasic must read through thin dens

  const root = new THREE.Group();
  root.name = 'NebulaWrapRoot';
  // back-compat handles (older code toggled these)
  const midGroup = new THREE.Group();
  midGroup.name = 'NebulaVolume';
  const nearGroup = new THREE.Group();
  nearGroup.name = 'NebulaNear(unused)';
  root.add(midGroup, nearGroup);

  /* ---------- volume texture (prebaked Data3D or GPU RT) ---------- */
  const rtOpts = {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  };
  let volTarget = null;
  let volTex = null;
  let baked = false;
  if (prebaked) {
    const raw = prebaked.data instanceof ArrayBuffer
      ? new Uint8Array(prebaked.data)
      : prebaked.data;
    const tex = new THREE.Data3DTexture(raw, bakeSize, bakeSize, bakeSize);
    tex.format = THREE.RGBAFormat;
    tex.type = THREE.UnsignedByteType;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = tex.wrapT = tex.wrapR = THREE.ClampToEdgeWrapping;
    tex.flipY = false;
    tex.unpackAlignment = 1;
    tex.needsUpdate = true;
    volTex = tex;
    baked = true;
  } else {
    volTarget = new THREE.WebGL3DRenderTarget(bakeSize, bakeSize, bakeSize, rtOpts);
    volTarget.texture.wrapS = volTarget.texture.wrapT = volTarget.texture.wrapR =
      THREE.ClampToEdgeWrapping;
    volTex = volTarget.texture;
  }

  /* ---------- depth prepass ---------- */
  const depthTarget = new THREE.WebGLRenderTarget(1, 1, {
    depthBuffer: true,
    stencilBuffer: false,
    magFilter: THREE.NearestFilter,
    minFilter: THREE.NearestFilter,
  });
  depthTarget.texture.magFilter = THREE.NearestFilter;
  depthTarget.texture.minFilter = THREE.NearestFilter;
  depthTarget.depthTexture = new THREE.DepthTexture(1, 1);
  depthTarget.depthTexture.type = THREE.UnsignedIntType;
  depthTarget.depthTexture.magFilter = THREE.NearestFilter;
  depthTarget.depthTexture.minFilter = THREE.NearestFilter;
  const depthOnlyMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: true,
    depthTest: true,
    side: THREE.DoubleSide, // thin kitbash panels still write depth from either face
  });
  const hullDepthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); // pc25f
  const NEAR_STAR_LAYER = 5; // pc25f
  let _hullDepthOk = false;
  const _size = new THREE.Vector2();
  const _fwd = new THREE.Vector3();
  const _hidden = [];
  const _clearCol = new THREE.Color();

  /* ---------- runtime material ---------- */
  const uniforms = {
    uVol: { value: volTex },
    uDepth: { value: depthTarget.depthTexture },
    uUseDepth: { value: depthAware ? 1 : 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uCamNear: { value: 0.1 },
    uCamFar: { value: 2000 },
    uCamForward: { value: new THREE.Vector3(0, 0, -1) },
    uCenter: { value: new THREE.Vector3() },
    uBoundR: { value: boundR },
    uHalfSize: { value: halfSize },
    uR: { value: R },
    uStarPos: { value: new THREE.Vector3(0, 0, 0) },
    uStarColor: { value: new THREE.Color(1.0, 0.95, 0.88) },
    uStarPower: { value: 1.0 },
    uExtinction: { value: extinction },
    uEmission: { value: 0.62 },
    uRim: { value: 1.0 },
    uGlow: { value: 0.040 },
    uFilm: { value: 1.0 },
    uRays: { value: 0.0 },
    uSat: { value: 1.42 },
    uIntensity: { value: 1.0 },
    uSteps: { value: QUALITY.cinematic.steps },
    uDetail: { value: QUALITY.cinematic.detail },
    // back-compat (not used by the static shader)
    uTime: { value: 0 },
    uQuality: { value: 1 },
    uBaked: { value: baked ? 1 : 0 },
    uDensScale: { value: 1.0 },
    uHueBias: { value: 0.0 },
    uWrapTight: { value: 1.0 },
    uSigmaRgb: { value: new THREE.Vector3(0.75, 1.0, 1.32) },
    uFilmOpd: { value: 1.85 },
    uHgFwd: { value: 0.78 },
    uHgBack: { value: -0.36 },
    uHgFwdW: { value: 0.72 },
    uDustMul: { value: 1.0 },
    uGasEmit: { value: 1.0 },
    uPhaseBoost: { value: 1.0 },
    // v6 multi-lobe layout + multi-star lighting + seed palette
    uProxyC: { value: new THREE.Vector3() },
    uLobeCount: { value: 1 },
    uLobeC: { value: Array.from({ length: MAX_LOBES }, () => new THREE.Vector3()) },
    uLobeM: { value: Array.from({ length: MAX_LOBES }, () => new THREE.Matrix3()) },
    uLobeW: { value: new Array(MAX_LOBES).fill(1) },
    uLobeHue: { value: new Array(MAX_LOBES).fill(0) },
    uLobeLit: { value: new Array(MAX_LOBES).fill(1) },
    uStarCount: { value: 1 },
    uStarsPos: { value: Array.from({ length: MAX_STARS }, () => new THREE.Vector3()) },
    uStarsPow: { value: new Array(MAX_STARS).fill(1) },
    uStarsScale: { value: new Array(MAX_STARS).fill(1) },
    uStarsCol: { value: Array.from({ length: MAX_STARS }, () => new THREE.Color(1, 0.95, 0.88)) },
    uLite: { value: 0.0 },
    uStructGlow: { value: 1.0 },
    uLaneSeed: { value: new THREE.Vector3(3.7, 11.2, 5.9) },
    uLaneAmt: { value: 1.0 },
    uLaneBright: { value: 1.0 },
    uRadFade: { value: new THREE.Vector3(1.0, 1.85, 0.05) }, // pc15
    uLaneFade: { value: new THREE.Vector4(1.0, 1.65, 1.20, 2.0) }, // pc15
    uLaneOpenEmit: { value: 0.30 }, // pc15
    uLaneMetalEmit: { value: 0.35 }, // pc20e: faint lit-dust veil over decks (wrap cue)
    uPal0: { value: new THREE.Color() },
    uPal1: { value: new THREE.Color() },
    uPal2: { value: new THREE.Color() },
    uPal3: { value: new THREE.Color() },
    uPalAccent: { value: new THREE.Color() },
    uPalDeep: { value: new THREE.Color() },
    uPalSilver: { value: new THREE.Color() },
    uAccentAmt: { value: 0.4 },
    uHueSpread: { value: 0.6 },
    uGreenCap: { value: 0.88 },
    uFilmPhase: { value: new THREE.Vector3(0, 0.55, 0.8) },
    uBlueNoise: { value: getBlueNoiseTex() }, // pc19b
    uBnScramble: { value: 1.0 }, // pc26e
    uEdgeAA: { value: 0.0 }, // pc27b (pc27b2: OFF -- measured +4% px8, flicker is hull MSAA not volume clip)
    uEdgeAASharp: { value: 0.0 }, // pc27b
    uStarVis: { value: 1.0 }, // pc19e
    uPc22Dbg: { value: 0.0 }, // pc22 debug
    uPc22Thick: { value: 0.9 }, // pc22
    uPc22Bury: { value: 1.0 }, // pc22
    uPc22Lo: { value: 0.30 }, // pc22i
    uAdaptSteps: { value: 0.0 }, // pcJwst13
    uJitAmt: { value: 1.0 }, // pcJwst16
    uTaa: { value: 0.0 }, // pcJwst14
    uTaaMode: { value: 0.0 },
    uTaaHist: { value: null },
    uTaaHistD: { value: null },
    uTaaPrevVP: { value: new THREE.Matrix4() },
    uTaaPhase: { value: 0.0 },
    uTaaN: { value: 2.0 },
    uTaaAlpha: { value: 0.5 },
    uTaaClamp: { value: 0.6 },
    uTaaClampAbs: { value: 0.03 },
    uJw12: { value: 1.0 }, // pcJwst12 lossless perf gates (A/B toggle)
    uPc23: { value: 1.0 }, // pc23
    uPc23Lmax: { value: 0.5 }, // pc23c
    uPc23Amb: { value: 0.0 }, // pc23
    uPc23Edge: { value: 0.40 }, // pc23d
    uFilmLook: { value: 1.0 }, // pc24b
    uPc24Iri: { value: 1.0 }, // pc24b
    uPc26Hue: { value: 0.65 }, // pc27d: +-37 deg (pc26c2 was 0.90) density-opposed hue offset
    uPc27Guard: { value: 1.0 }, // pc27d
    uPc27ThinSat: { value: 0.62 }, // pc27d
    uPc27LimeBack: { value: 1.0 }, // pc27d
    uPc27SourD: { value: 0.20 }, // pc27d: 72 deg
    uPc28Steer: { value: 1.0 }, // pc28b
    uPc28GreenAmp: { value: 1.0 }, // pc28b: max shift = 1.0 x A (A = 0.65*gain + pc25 0.40*thinW)
    uPc28Off: { value: 0.5 }, // pc28b
    uPc26Gain: { value: 1.0 }, // pc26c: 1 - palette spread (set in applyPalette)
    uPc26Th: { value: new THREE.Vector4(0.10, 0.50, 0.0, 0.0) }, // pc26c2: thin (dens<0.10) + / thick (dens>0.50) -
    uPc25Hue: { value: 0.40 }, // pc25c/d: +-23 deg thin-film hue drift (0 = off)
    uPc24SatMax: { value: 0.86 }, // pc24b
    uPc23Exp: { value: 0.75 }, // pc23f: closer to pc22 exposure
    uPc23NearL: { value: 1.85 }, // pc23e
  };

  const material = new THREE.ShaderMaterial({
    vertexShader: volVert,
    fragmentShader: volFrag,
    uniforms,
    transparent: true,
    premultipliedAlpha: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor, // pc23b: scene alpha := hull/backdrop visibility (1 - a_vol)
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    depthWrite: false,
    depthTest: false, // pc20: shader clips by uDepth; GPU Z would kill ALL front dens (cardboard hull)
    side: THREE.BackSide, // works with the camera inside the volume too
  });

  const proxyGeo = new THREE.SphereGeometry(1, 48, 32);
  const volumeMesh = new THREE.Mesh(proxyGeo, material);
  volumeMesh.name = 'NebulaRaymarchVolume';
  volumeMesh.scale.setScalar(boundR);
  volumeMesh.frustumCulled = false; // onBeforeRender must always fire
  volumeMesh.renderOrder = 5; // after opaque cage + star sprite
  midGroup.add(volumeMesh);

  /* ---------- v6 stardust (星尘) ---------- */
  let layoutSeed = (opts.layoutSeed ?? 1) >>> 0;
  let dustDirty = true;
  let dustAmount = 0.8;
  const prebakedBytes = prebaked
    ? (prebaked.data instanceof ArrayBuffer ? new Uint8Array(prebaked.data) : prebaked.data)
    : null;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST_MAX * 3);
  const dustSize = new Float32Array(DUST_MAX);
  const dustDens = new Float32Array(DUST_MAX);
  const dustRnd = new Float32Array(DUST_MAX * 4);
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSize, 1));
  dustGeo.setAttribute('aDens', new THREE.BufferAttribute(dustDens, 1));
  dustGeo.setAttribute('aRnd', new THREE.BufferAttribute(dustRnd, 4));
  dustGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), R * 6);
  const dustUniforms = {
    uTime: { value: 0 },
    uPixelScale: { value: 700 },
    uDustBright: { value: DUST_BRIGHT },
    uIntensity: uniforms.uIntensity,
    uStructGlow: uniforms.uStructGlow,
    uDepth: uniforms.uDepth,
    uHasDepth: uniforms.uUseDepth,
    uResolution: uniforms.uResolution,
    uCamNear: uniforms.uCamNear,
    uCamFar: uniforms.uCamFar,
    uR: uniforms.uR,
    uStarCount: uniforms.uStarCount,
    uStarsPos: uniforms.uStarsPos,
    uStarsPow: uniforms.uStarsPow,
    uStarsScale: uniforms.uStarsScale,
    uStarsCol: uniforms.uStarsCol,
    uPal0: uniforms.uPal0,
    uPal1: uniforms.uPal1,
    uPal2: uniforms.uPal2,
    uPalAccent: uniforms.uPalAccent,
    // pc22 LOS
    uVol: uniforms.uVol, uHalfSize: uniforms.uHalfSize, uWrapTight: uniforms.uWrapTight,
    uDensScale: uniforms.uDensScale, uExtinction: uniforms.uExtinction,
    uLobeCount: uniforms.uLobeCount, uLobeC: uniforms.uLobeC, uLobeM: uniforms.uLobeM, uLobeW: uniforms.uLobeW,
    uCenter: uniforms.uCenter, uProxyC: uniforms.uProxyC, uBoundR: uniforms.uBoundR,
    uPc22Thick: uniforms.uPc22Thick,
    uDustLos: { value: 1.0 },
    uDustAA: { value: 0.0 }, // pcDustJwst7: analytic hard discs — no soft Gaussian splat
    uDustSigMin: { value: 0.45 }, // pcDustJwst6
    uDustSparkGain: { value: 1.0 }, // pc24a
    uDustSigK: { value: 0.1147 }, // pc26a
    uDustPeakCap: { value: 0.0 }, // pcDustJwst7: no soft widen
    uDustArea: { value: 0.0 }, // pcDustJwst7: NEVER area/box kernel
    uDustKSig: { value: 0.14 },
    uDustKBox: { value: 0.0 }, // pcDustJwst7: never box kernel
    uDustPeakK: { value: 0.5 }, // pc27a soft per-pixel peak compression x/(1+x/0.5)
    uPsf: { value: null }, // filled after PSF bake (pcDustJwst3c)
  };
  const dustMat = new THREE.ShaderMaterial({
    vertexShader: dustVert,
    fragmentShader: dustFrag,
    uniforms: dustUniforms,
    transparent: true,
    premultipliedAlpha: true,
    // Additive sparkles only — no dens/OD burial (volume owns bleach veil)
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true, // pc20: geo Z hard occlude; shader hard-band kills contact flicker
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.name = 'NebulaStardust';
  dustPoints.frustumCulled = false;
  dustPoints.renderOrder = 7; // AFTER volume (5) + any residual metal glints
  dustPoints.visible = baked;
  midGroup.add(dustPoints);

  /* ---------- pcDustJwst3: procedural transparent starfield billboard (GPU-cheap far pinpoints) ---------- */
  function makeStarfieldDataTexture(seed) {
    const W = STARFIELD_W, H = STARFIELD_H;
    const data = new Uint8Array(W * H * 4); // transparent black
    const rnd = mulberry32((seed ^ 0x51a7f1e1d ^ hashStr('nebula:starfield')) >>> 0);
    const N = STARFIELD_STARS;
    const put = (px, py, rr, gg, bb, aa) => {
      if (px < 0 || py < 0 || px >= W || py >= H) return;
      const p = (py * W + px) * 4;
      data[p] = Math.max(data[p], rr);
      data[p + 1] = Math.max(data[p + 1], gg);
      data[p + 2] = Math.max(data[p + 2], bb);
      data[p + 3] = Math.max(data[p + 3], aa);
    };
    // pcDustJwst7: hard pinpoints ONLY — no low-res dotted spike stamps (spikes are analytic Points)
    for (let i = 0; i < N; i++) {
      const x = (rnd() * W) | 0;
      const y = (rnd() * H) | 0;
      const mag = Math.pow(rnd(), 2.55);
      const b = (14 + mag * 200) | 0;
      const cool = rnd() < 0.26;
      const warm = !cool && rnd() < 0.20;
      const r = cool ? (b * 0.58) | 0 : warm ? Math.min(255, (b * 1.10) | 0) : b;
      const g = cool ? (b * 0.84) | 0 : warm ? (b * 0.78) | 0 : (b * 0.98) | 0;
      const bl = cool ? Math.min(255, (b * 1.20) | 0) : warm ? (b * 0.60) | 0 : b;
      const a = Math.min(255, (40 + mag * 210) | 0);
      put(x, y, r, g, bl, a);
    }
    const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    tex.needsUpdate = true;
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    // pcDustJwst4b: Linear + single-pixel paint = soft pinpoints; Nearest magnified into hard squares
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.name = 'NebulaStarfieldTex';
    return tex;
  }
  // shared JWST PSF impostor for secondary spike stars (same recipe as postfx)
  function makeJwstPsfDataTexture(N = 256) {
    const data = new Uint8Array(N * N * 4);
    const cx = (N - 1) * 0.5, cy = (N - 1) * 0.5;
    const inv = 1 / (N * 0.5);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const px = (x - cx) * inv, py = (y - cy) * inv;
        const r = Math.hypot(px, py);
        // pcDustJwst8: tight edgeWin — no square soft plate
        const edgeWin = r >= 0.80 ? 0 : (r > 0.72 ? 1 - (r - 0.72) / 0.08 : 1);
        // hard peak only — drop large soft halo underlay (exp*6 term removed)
        const core = Math.exp(-r * r * 110) * 1.35 + Math.exp(-r * r * 36) * 0.14;
        let spikes = 0;
        for (let i = 0; i < 6; i++) {
          const a = i * (Math.PI / 3) + Math.PI / 6;
          const c = Math.cos(a), sn = Math.sin(a);
          const along = Math.abs(px * c + py * sn);
          const across = Math.abs(px * sn - py * c);
          // thinner + shorter + softer across (no hard needles)
          const len = Math.exp(-along * 5.2) * 1.05 + Math.exp(-along * 14.0) * 0.22;
          spikes += Math.exp(-(across * across) * 4800) * len;
        }
        const hx = Math.abs(px), hy = Math.abs(py);
        spikes += Math.exp(-(hy * hy) * 6200) * (Math.exp(-hx * 3.2) * 0.18 + Math.exp(-hx * 10.0) * 0.05);
        const v = Math.min(1.8, (core + spikes * 0.88) * edgeWin);
        // near-neutral — kill hard chromatic R/B split on mini-spikes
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
    tex.name = 'NebulaJwstPsf';
    return tex;
  }
  const jwstPsfTex = makeJwstPsfDataTexture(256);

  const starfieldTex = makeStarfieldDataTexture(layoutSeed);
  const starfieldMat = new THREE.MeshBasicMaterial({
    map: starfieldTex,
    transparent: true,
    opacity: 0.60, // pcJwst10b: weaker background starfield (nebula untouched) — was 0.92
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    fog: false,
    toneMapped: false,
  });
  const starfieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), starfieldMat);
  starfieldMesh.name = 'NebulaStarfieldBillboard';
  starfieldMesh.scale.setScalar(Math.max(R * 32, 180));
  starfieldMesh.frustumCulled = false;
  starfieldMesh.renderOrder = 1; // behind volume (5) + stardust (7)
  starfieldMesh.visible = true;
  midGroup.add(starfieldMesh);
  function applyDetectSky() {
    // Shared starfield. Carousel keeps 0.60. Detection is a bit darker.
    starfieldMat.opacity = volQuality === 'perf' ? 0.60 : 0.42;
  }
  dustUniforms.uPsf.value = jwstPsfTex;

  function updateDustRange() {
    // Multi-star: dust almost off — volume is already baked; motes are fill-rate.
    const layoutMul = layoutKind === 'multi' ? (perfOn ? 0.28 : 0.55) : (perfOn ? 0.75 : 1.0);
    const n = Math.round(DUST_MAX * dustAmount * layoutMul);
    dustGeo.setDrawRange(0, Math.max(0, Math.min(DUST_MAX, n)));
  }

  /** CPU density lookup in baked-volume texture space (tc in -0.5..0.5). */
  function bakedDensityAt(tc) {
    if (!prebakedBytes) return null;
    const N = bakeSize;
    const x = Math.floor((tc[0] + 0.5) * N), y = Math.floor((tc[1] + 0.5) * N), z = Math.floor((tc[2] + 0.5) * N);
    if (x < 0 || y < 0 || z < 0 || x >= N || y >= N || z >= N) return [0, 0];
    const o = ((z * N + y) * N + x) * 4;
    return [prebakedBytes[o] / 255, prebakedBytes[o + 3] / 255];
  }

  // pc25b: trilinear density (R channel) for the CPU star-LOS march (nearest voxel made T step with camera motion)
  function bakedDensityLerp(tc) {
    if (!prebakedBytes) return 0;
    const N = bakeSize;
    const fx = (tc[0] + 0.5) * N - 0.5, fy = (tc[1] + 0.5) * N - 0.5, fz = (tc[2] + 0.5) * N - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), z0 = Math.floor(fz);
    const ax = fx - x0, ay = fy - y0, az = fz - z0;
    let acc = 0;
    for (let dz = 0; dz < 2; dz++) for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const x = x0 + dx, y = y0 + dy, z = z0 + dz;
      if (x < 0 || y < 0 || z < 0 || x >= N || y >= N || z >= N) continue;
      const w = (dx ? ax : 1 - ax) * (dy ? ay : 1 - ay) * (dz ? az : 1 - az);
      acc += w * prebakedBytes[((z * N + y) * N + x) * 4] / 255;
    }
    return acc;
  }

  function rebuildDust() {
    dustDirty = false;
    if (!lobes.length) return;
    const rnd = mulberry32((layoutSeed ^ hashStr('nebula:stardust') ^ 0x5bd1e995) >>> 0);
    const tt = uniforms.uWrapTight.value;
    const H2 = 2 * halfSize;
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // lobe pick weights ~ shell area × density weight
    const lw = lobes.map((L) => L.w * Math.max(...L.s) ** 2);
    const lwSum = lw.reduce((a, b) => a + b, 0);
    const pickLobe = () => {
      let r = rnd() * lwSum;
      for (let i = 0; i < lw.length; i++) { r -= lw[i]; if (r <= 0) return i; }
      return 0;
    };
    // pcDustJwst2: stronger clumps + explicit voids → dense vs sparse (not uniform snow)
    const nClump = perfOn || layoutKind === 'multi' ? 8 : 18;
    const clumps = lobes.map(() => Array.from({ length: nClump }, () => {
      const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
      const dir = v.lengthSq() > 1e-4 ? v.normalize() : new THREE.Vector3(0, 1, 0);
      return { dir, w: 0.25 + rnd() * 1.75, tight: 0.22 + rnd() * 0.55 }; // variable clump strength/tightness
    }));
    // void centres (reject nearby motes → clear sparse pockets)
    const voids = Array.from({ length: perfOn ? 4 : 7 }, () => {
      const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
      return {
        dir: v.lengthSq() > 1e-4 ? v.normalize() : new THREE.Vector3(1, 0, 0),
        r: 0.28 + rnd() * 0.55,
      };
    });
    const starLobes = lobes.filter((L) => L.lit > 0.5);
    const tmp = new THREE.Vector3();
    for (let n = 0; n < DUST_MAX; n++) {
      let px = 0, py = 0, pz = 0, hue = 0, densKeep = 0.35;
      const farField = rnd() < 0.22; // pcDustJwst5b: richer surrounding hard pinpoints
      const li = pickLobe();
      const L = lobes[li];
      let d = null;
      let fbDir = null; // pcJwst18: last direction seen (fallback only; consumes no RNG)
      for (let tries = 0; tries < 48; tries++) {
        let dir;
        const clumpList = clumps[li];
        if (!farField && rnd() < 0.78) {
          // weighted clump pick → dense pockets
          let tw = 0; for (const c of clumpList) tw += c.w;
          let r = rnd() * tw; let ci = 0;
          for (; ci < clumpList.length; ci++) { r -= clumpList[ci].w; if (r <= 0) break; }
          const cl = clumpList[Math.min(ci, clumpList.length - 1)];
          const jit = (1.15 - cl.tight) * 0.85;
          dir = new THREE.Vector3(
            cl.dir.x + (rnd() - 0.5) * jit,
            cl.dir.y + (rnd() - 0.5) * jit,
            cl.dir.z + (rnd() - 0.5) * jit,
          ).normalize();
        } else {
          dir = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
          if (dir.lengthSq() < 1e-4) continue;
          dir.normalize();
        }
        // void rejection
        let inVoid = false;
        for (const V of voids) {
          if (dir.dot(V.dir) > 1.0 - V.r * 0.55) { inVoid = true; break; }
        }
        fbDir = dir;
        if (inVoid && rnd() < 0.92) continue;

        const g = (rnd() + rnd() + rnd() - 1.5) * 0.95;
        // pcDustJwst2: wider radial extent (near shell + far surrounding field)
        const rb = farField
          ? Math.min(3.35, Math.max(1.55, 2.25 + g * 0.85)) * R
          : Math.min(2.65, Math.max(0.42, 1.05 + g * 0.85)) * R;
        const cand = [dir.x * rb, dir.y * rb, dir.z * rb];
        const den = bakedDensityAt([cand[0] / H2, cand[1] / H2, cand[2] / H2]);
        let acc;
        if (den) {
          const [dv, fv] = den;
          const mid = sm(0.015, 0.30, dv) * (1 - 0.70 * sm(0.48, 0.95, dv));
          acc = 0.06 + 0.94 * Math.min(1, mid * 1.20 + 0.50 * fv);
          densKeep = dv;
        } else {
          acc = farField ? 0.55 : Math.exp(-((rb / R - 1.05) ** 2) / 0.28);
          densKeep = farField ? 0.08 + 0.2 * rnd() : acc;
        }
        const litBias = L.lit > 0.5 ? 1.10 : 0.50;
        const nearCore = Math.exp(-((rb / R - 0.85) ** 2) / 0.70);
        const farThin = Math.exp(-Math.max(0, rb / R - 1.85) * 0.85); // softer far kill
        acc *= (0.45 + 0.75 * litBias) * (0.50 + 0.55 * nearCore) * (0.70 + 0.30 * farThin);
        if (farField) acc *= 0.85;
        if (rnd() < Math.min(1, acc)) { d = cand; break; }
        d = cand;
      }
      if (!d) {
        // pcJwst18: all 48 tries rejected (void rejection / degenerate dir) -> previously d stayed null and
        // tmp.set(d[0]) threw. Deterministic fallback, NO extra rnd() draws, so the RNG stream for every
        // later point is exactly what the old code would have produced. Success path untouched.
        const v = fbDir || new THREE.Vector3(1, 0, 0);
        const rb = (farField ? 2.25 : 1.05) * R;
        d = [v.x * rb, v.y * rb, v.z * rb];
      }
      tmp.set(d[0] * L.s[0], d[1] * L.s[1], d[2] * L.s[2]).divideScalar(tt).applyMatrix4(L.rot).add(L.c);
      px = tmp.x; py = tmp.y; pz = tmp.z;
      hue = L.hue;
      dustPos[n * 3] = px; dustPos[n * 3 + 1] = py; dustPos[n * 3 + 2] = pz;
      // pcDustJwst8: spikeStars ~1/5–1/3 of jwst7 (~300-500); 5–12% of near-bright only; fewer in dense
      const roll = rnd();
      const brightRoll = rnd();
      let spark = 0;
      if (!farField) {
        // near-bright pool ~22%; of those, ~8–11% get hex spikes → ~1.8–2.4% of near ≈ 330–450
        const densPenalty = densKeep > 0.42 ? 0.45 : (densKeep > 0.28 ? 0.70 : 1.0);
        if (brightRoll < 0.22) {
          const spikeP = 0.095 * densPenalty; // ~5–12% of near-bright after dens
          if (roll < spikeP) spark = 2;
          else if (roll < spikeP + 0.28) spark = 1;
        } else if (roll < 0.035) {
          spark = 1; // sparse mid cores outside bright pool
        }
      } else {
        if (roll < 0.05) spark = 1; // far: hard pinpoints only, never spikes
      }
      const mag = rnd();
      dustSize[n] = spark >= 1
        ? (spark >= 2 ? 0.020 + 0.016 * rnd() : 0.010 + 0.012 * rnd())
        : 0.0020 + 0.010 * Math.pow(mag, 4.0);
      dustDens[n] = spark >= 1 ? 0.03 : Math.min(1, densKeep * 1.35 + 0.08);
      dustRnd[n * 4] = rnd();
      // richer chroma pick: cool / muted mid / warm bands
      const band = rnd();
      dustRnd[n * 4 + 1] = band < 0.34 ? rnd() * 0.36
        : (band < 0.58 ? 0.42 + rnd() * 0.22
          : (band < 0.78 ? 0.70 + rnd() * 0.28 : rnd()));
      // pcJwst9: few spike stars, power-law magnitude encoded as 2+m (hash keeps RNG stream identical)
      let zc = spark;
      if (spark >= 2) {
        const hk = jwst9Hash(n * 3 + 1), hm = jwst9Hash(n * 3 + 2);
        if (hk < JWST9_SPIKE_KEEP) zc = 2 + Math.min(0.999, Math.pow(hm, 4.0)); // few big, more medium, most tiny
        else zc = 1.75; // demoted: bright hard core, NO spikes (keeps jwst8 brightness)
      }
      dustRnd[n * 4 + 2] = zc;
      dustRnd[n * 4 + 3] = hue;
    }
    {
      // pcJwst9: hard cap on spike stars so dense seeds don't turn back into an asterisk field
      const kept = [];
      for (let i = 0; i < DUST_MAX; i++) if (dustRnd[i * 4 + 2] >= 1.95) kept.push(i);
      if (kept.length > JWST9_SPIKE_CAP) {
        kept.sort((a, b) => jwst9Hash(a * 3 + 1) - jwst9Hash(b * 3 + 1));
        for (let j = JWST9_SPIKE_CAP; j < kept.length; j++) dustRnd[kept[j] * 4 + 2] = 1.75;
      }
    }
    dustGeo.attributes.position.needsUpdate = true;
    dustGeo.attributes.aSize.needsUpdate = true;
    dustGeo.attributes.aDens.needsUpdate = true;
    dustGeo.attributes.aRnd.needsUpdate = true;
    updateDustRange();
  }

  const _dbuf = new THREE.Vector2();
  dustPoints.onBeforeRender = (renderer, _scene, camera) => {
    if (dustDirty) {
      try { rebuildDust(); } catch (e) { dustDirty = false; console.warn('[nebula] rebuildDust failed', e); } // pcJwst18: never throw inside render
    }
    const rt = renderer.getRenderTarget();
    const hpx = rt ? rt.height : renderer.getDrawingBufferSize(_dbuf).y;
    if (camera.isPerspectiveCamera) {
      dustUniforms.uPixelScale.value = hpx / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    }
  };

  /* ---------- GPU bake moved next to onBeforeRender (async) ---------- */

  /* ---------- per-frame: depth prepass of opaque scene ---------- */
  let _depthAge = 999;
  let _depthHas = false;
  let _hideRebuild = 0;
  function renderDepth(renderer, scene, camera) {
    const current = renderer.getRenderTarget();
    if (current) _size.set(current.width, current.height);
    else renderer.getDrawingBufferSize(_size);
    // pc16: ALWAYS refresh opaque depth — skip caused rear decks to punch through
    // front dens/metal on multi/binary (and any camera/auto-rotate motion).
    _depthAge++;
    const tw = Math.max(1, _size.x | 0);
    const th = Math.max(1, _size.y | 0);
    if (depthTarget.width !== tw || depthTarget.height !== th) {
      depthTarget.depthTexture.dispose();
      depthTarget.setSize(tw, th);
      depthTarget.depthTexture = new THREE.DepthTexture(tw, th);
      depthTarget.depthTexture.type = THREE.UnsignedIntType;
      depthTarget.depthTexture.magFilter = THREE.NearestFilter;
      depthTarget.depthTexture.minFilter = THREE.NearestFilter;
      uniforms.uDepth.value = depthTarget.depthTexture;
    }
    uniforms.uResolution.value.copy(_size);

    // Rebuild hide list rarely — per-frame traverse was pure CPU waste
    if (_hideRebuild <= 0 || _hidden.length === 0) {
      _hidden.length = 0;
      scene.traverseVisible((o) => {
        if (o === root) return;
        const m = o.material;
        const skip =
          o.isSprite || o.isPoints || o.isLine || o.isLineSegments ||
          (m && !Array.isArray(m) && (m.transparent && !m.depthWrite || m.blending !== THREE.NormalBlending && !m.depthWrite));
        if (skip && o.visible) _hidden.push(o);
      });
      _hideRebuild = layoutKind === 'multi' ? 45 : 90;
    } else {
      _hideRebuild--;
    }
    root.visible = false;
    for (const o of _hidden) o.visible = false;

    const prevOverride = scene.overrideMaterial;
    const prevAutoClear = renderer.autoClear;
    const prevXr = renderer.xr.enabled;
    const prevShadow = renderer.shadowMap.autoUpdate;
    const prevClearColor = renderer.getClearColor(_clearCol);
    const prevClearAlpha = renderer.getClearAlpha();
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = true;
    // pc25f: pass 1 = everything except near-star rings -> depth + packed hull-only depth (colour); pass 2 = rings, depth only
    const prevBg = scene.background;
    scene.background = null;
    const camMask = camera.layers.mask;
    const nsBit = 1 << NEAR_STAR_LAYER;
    renderer.setClearColor(0xffffff, 1); // packed depth 1.0 = nothing
    scene.overrideMaterial = hullDepthMat;
    renderer.setRenderTarget(depthTarget);
    renderer.clear(true, true, true);
    camera.layers.mask = camMask & ~nsBit;
    renderer.render(scene, camera);
    if (camMask & nsBit) {
      camera.layers.mask = nsBit;
      scene.overrideMaterial = depthOnlyMat; // colorWrite false: rings never enter the hull-only depth
      renderer.autoClear = false;
      renderer.render(scene, camera);
    }
    camera.layers.mask = camMask;
    scene.background = prevBg;
    _hullDepthOk = true;
    renderer.setClearColor(prevClearColor, prevClearAlpha);

    scene.overrideMaterial = prevOverride;
    renderer.autoClear = prevAutoClear;
    renderer.xr.enabled = prevXr;
    renderer.shadowMap.autoUpdate = prevShadow;
    renderer.setRenderTarget(current);
    for (const o of _hidden) o.visible = true;
    root.visible = true;
    _depthHas = true;
  }

  // Self-contained: bake + depth prepass happen right before the volume draws
  // (same nested-render pattern as three/examples Reflector).
  let baking = false;
  let bakeProgress = 0; // 0..1
  let onBakeProgress = opts.onBakeProgress || null;
  function bakeAsync(renderer) {
    if (baked || baking || !volTarget) return;
    baking = true;
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const densityMat = new THREE.ShaderMaterial({
      vertexShader: bakeVert,
      fragmentShader: bakeDensityFrag,
      uniforms: {
        uSliceZ: { value: 0 },
        uHalfSize: { value: halfSize },
        uR: { value: R },
        uSeed: { value: seed },
        uCoverage: { value: 1.12 },
      },
      depthTest: false,
      depthWrite: false,
    });
    const tmpTarget = new THREE.WebGL3DRenderTarget(bakeSize, bakeSize, bakeSize, rtOpts);
    const lightMat = new THREE.ShaderMaterial({
      vertexShader: bakeVert,
      fragmentShader: bakeLightFrag,
      uniforms: {
        uSliceZ: { value: 0 },
        uHalfSize: { value: halfSize },
        uDensityTex: { value: tmpTarget.texture },
        uStarLocal: { value: new THREE.Vector3() },
        uExtinction: { value: extinction },
      },
      depthTest: false,
      depthWrite: false,
    });
    const quad = new THREE.Mesh(quadGeo, densityMat);
    quad.frustumCulled = false;
    const bakeScene = new THREE.Scene();
    bakeScene.add(quad);

    const prevXr = renderer.xr.enabled;
    renderer.xr.enabled = false;

    root.updateMatrixWorld(true);
    const centerW = new THREE.Vector3().setFromMatrixPosition(root.matrixWorld);
    lightMat.uniforms.uStarLocal.value.copy(uniforms.uStarPos.value).sub(centerW);

    const passes = [
      [densityMat, tmpTarget],
      [lightMat, volTarget],
    ];
    let pass = 0;
    let z = 0;
    const chunk = Math.max(4, Math.floor(bakeSize / 16));
    const total = bakeSize * 2;

    function tick() {
      const prevTarget = renderer.getRenderTarget();
      const prevAutoClear = renderer.autoClear;
      renderer.autoClear = false;
      const [mat, target] = passes[pass];
      quad.material = mat;
      const end = Math.min(z + chunk, bakeSize);
      for (; z < end; z++) {
        mat.uniforms.uSliceZ.value = (z + 0.5) / bakeSize;
        renderer.setRenderTarget(target, z);
        renderer.render(bakeScene, cam);
      }
      renderer.setRenderTarget(prevTarget);
      renderer.autoClear = prevAutoClear;
      const doneSlices = pass * bakeSize + z;
      bakeProgress = doneSlices / total;
      if (onBakeProgress) onBakeProgress(bakeProgress);

      if (z >= bakeSize) {
        pass += 1;
        z = 0;
      }
      if (pass >= passes.length) {
        renderer.xr.enabled = prevXr;
        tmpTarget.dispose();
        densityMat.dispose();
        lightMat.dispose();
        quadGeo.dispose();
        baked = true;
        baking = false;
        uniforms.uBaked.value = 1;
        dustPoints.visible = true;
        if (onBakeProgress) onBakeProgress(1);
        return;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Keep sync bake for API force-bake, but use async path on first draw
  function bake(renderer) {
    // legacy sync fallback (smaller now) — prefer bakeAsync
    bakeAsync(renderer);
  }

  let _depthFrameId = -1;
  let _depthFresh = false; // pc19f: set by explicit per-frame ensureDepth; consumed by volume draw
  /** Run opaque depth prepass EARLY (before soft-star sprites) so glow can
   *  soft-fade against metal instead of hard half-disk cookie-cuts. Safe to
   *  call again from volume onBeforeRender (same frame = no-op). */
  function ensureDepth(renderer, scene, camera) {
    if (!baked || !depthAware || !camera?.isPerspectiveCamera) {
      uniforms.uUseDepth.value = 0;
      return null;
    }
    uniforms.uCenter.value.setFromMatrixPosition(root.matrixWorld);
    syncStarUniforms();
    uniforms.uCamNear.value = camera.near;
    uniforms.uCamFar.value = camera.far;
    camera.getWorldDirection(_fwd);
    uniforms.uCamForward.value.copy(_fwd);
    const fid = renderer.info?.render?.frame ?? performance.now();
    if (!_depthFresh && fid !== _depthFrameId) {
      renderDepth(renderer, scene, camera);
      _depthFrameId = renderer.info?.render?.frame ?? fid;
    }
    uniforms.uUseDepth.value = 1;
    return uniforms.uDepth.value;
  }

  volumeMesh.onBeforeRender = (renderer, scene, camera) => {
    if (!baked) {
      bakeAsync(renderer);
      // Still update center; fragment discards until uBaked=1
      uniforms.uCenter.value.setFromMatrixPosition(root.matrixWorld);
      uniforms.uUseDepth.value = 0;
      return;
    }
    ensureDepth(renderer, scene, camera);
    _depthFresh = false; // pc19f: next frame must refresh again
  };

  /* ---------- pcJwst11/13 perf quality: reduced-resolution volume raymarch + depth-aware upsample ----------
   * The raymarch is ~90% of GPU frame time. March it into a half-res HDR target (same shader,
   * same step spacing), then composite into the main pass with the original premultiplied blend.
   * Upsample is joint-bilateral on the opaque depth (metal vs open sky) so gas never bleeds
   * over hull edges. globalThis.__volScale = 1 restores the legacy full-res draw (A/B). */
  let volQuality = opts.quality === 'perf' ? 'perf' : 'full'; // pcJwst13: 'full' (default) = jwst12 path, 'perf' = half-res + adaptive steps
  const _volBefore = volumeMesh.onBeforeRender;
  const volLoRT = new THREE.WebGLRenderTarget(2, 2, {
    type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
  });
  volLoRT.texture.name = 'NebulaVolLo';
  const volLoScene = new THREE.Scene();
  const volProxy = new THREE.Mesh(proxyGeo, material);
  volProxy.frustumCulled = false;
  volProxy.matrixAutoUpdate = false;
  volLoScene.add(volProxy);
  const volCompU = {
    tVol: { value: volLoRT.texture },
    uDepth: uniforms.uDepth,
    uLoRes: { value: new THREE.Vector2(2, 2) },
    uFullRes: { value: new THREE.Vector2(2, 2) },
    uOn: { value: 0 },
    uDepthAware: { value: 1 },
  };
  const volCompMat = new THREE.ShaderMaterial({
    uniforms: volCompU,
    vertexShader: /* glsl */ `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
uniform sampler2D tVol;
uniform sampler2D uDepth;
uniform vec2 uLoRes;
uniform vec2 uFullRes;
uniform float uOn;
uniform float uDepthAware;
void main() {
  if (uOn < 0.5) discard;
  vec2 uv = gl_FragCoord.xy / uFullRes;
  vec4 c;
  if (uDepthAware < 0.5) {
    c = texture2D(tVol, uv);
  } else {
    float dF = texture2D(uDepth, uv).x;
    float mF = step(dF, 0.99999);
    vec2 lp = uv * uLoRes - 0.5;
    vec2 b = floor(lp);
    vec2 f = lp - b;
    vec4 acc = vec4(0.0);
    float ws = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 tc = (clamp(b + o, vec2(0.0), uLoRes - 1.0) + 0.5) / uLoRes;
      float dL = texture2D(uDepth, tc).x;
      float mL = step(dL, 0.99999);
      vec2 wv = mix(1.0 - f, f, o);
      float w = wv.x * wv.y + 1e-4;
      w *= mix(0.002, 1.0, 1.0 - abs(mF - mL)) / (1.0 + 4000.0 * abs(dL - dF) * mF * mL);
      acc += texture2D(tVol, tc) * w;
      ws += w;
    }
    c = acc / max(ws, 1e-6);
  }
  if (c.a < 0.0015 && dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)) < 0.0015) discard;
  gl_FragColor = c;
}
`,
    transparent: true,
    premultipliedAlpha: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    depthWrite: false,
    depthTest: false,
  });
  const volComp = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), volCompMat);
  volComp.name = 'NebulaVolumeComposite';
  volComp.frustumCulled = false;
  volComp.renderOrder = 5;
  midGroup.add(volComp);
  const _volCC = new THREE.Color();
  const _volRes = new THREE.Vector2();
  const _volFull = new THREE.Vector2();
  const volLoScale = () => {
    const v = globalThis.__volScale;
    return (typeof v === 'number' && v > 0) ? Math.min(1, v) : (volQuality === 'perf' ? 0.5 : 1);
  };
  /* ---------- pcJwst14: temporal accumulation for FULL quality ----------
   * still camera: frame 0 = exact full march; later frames reuse that exact result per pixel while the
   *   3x3 opaque depth is unchanged (moving metal re-marches exactly) -> image == full mode, near-zero cost.
   * moving camera: 1/N interleaved steps per frame + history reprojected through prev view-proj at the
   *   opacity-weighted ray depth, clamped around the current estimate; jump / uniform change -> no history.
   * opts.taa === false or ?taa=0 or setTaa(false) or globalThis.__taa = 0 -> exact jwst13 full path. */
  let taaEnabled = opts.taa !== false && opts.taa !== 0;
  // pcJwst16: perf-mode temporal stabiliser (?perfstab=0 / setPerfStable(false) / globalThis.__perfStab = 0 disables)
  let perfStab = opts.perfStable === true; // jwst16: default OFF (perf measured as stable as full; opt-in ?perfstab=1)
  const PERF_TAA_ALPHA = 0.25;
  function perfStable() { return perfStab && globalThis.__perfStab !== 0; }
  // pcJwst15: level 1 (default) = still-camera exact cache only: every MOVING frame is a fresh full march (no
  // half-step phases -> no 30 Hz flicker); level 2 = jwst14 half-step accumulation (opt-in, alpha 0.15).
  function taaApplyLevel(lv) { const acc = lv === 2 || lv === 'accum'; uniforms.uTaaN.value = acc ? 2 : 1; uniforms.uTaaAlpha.value = acc ? 0.15 : 1; }
  taaApplyLevel(opts.taa);
  const taaMkRT = () => new THREE.WebGLRenderTarget(2, 2, {
    type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
  });
  const taaH = [taaMkRT(), taaMkRT()];
  let taaIdx = 0;
  const taaD = new THREE.WebGLRenderTarget(2, 2, {
    type: THREE.FloatType, format: THREE.RedFormat, depthBuffer: false, stencilBuffer: false,
    minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false,
  });
  const taaCopyU = { uDepth: uniforms.uDepth, uRes: { value: new THREE.Vector2(2, 2) } };
  const taaCopyScene = new THREE.Scene();
  const taaCopyQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: taaCopyU, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D uDepth; uniform vec2 uRes; void main() { gl_FragColor = vec4(texture2D(uDepth, gl_FragCoord.xy / uRes).x, 0.0, 0.0, 1.0); }',
  }));
  taaCopyQuad.frustumCulled = false;
  taaCopyScene.add(taaCopyQuad);
  const taaCopyCam = new THREE.Camera();
  const _taaVP = new THREE.Matrix4();
  const _taaPrevVP = new THREE.Matrix4();
  const _taaPrevPos = new THREE.Vector3();
  const _taaPrevDir = new THREE.Vector3();
  const _taaDir = new THREE.Vector3();
  let taaPrevValid = false, taaExact = false, taaFrame = 0, taaSig = 0;
  const taaStats = { mode: -1, frames: 0 };
  function taaActive() { return taaEnabled && volQuality === 'full' && globalThis.__taa !== 0; }
  function taaSignature() {
    let h = 2166136261;
    const f = (x) => { h = Math.imul(h ^ (Math.round(x * 1e6) | 0), 16777619); };
    const one = (v) => {
      if (v == null) return;
      if (typeof v === 'number') f(v);
      else if (typeof v === 'boolean') f(v ? 1 : 0);
      else if (Array.isArray(v)) v.forEach(one);
      else if (v.isTexture) { f(v.id); f(v.version); }
      else if (v.elements) v.elements.forEach(f);
      else if (v.isColor) { f(v.r); f(v.g); f(v.b); }
      else if ('x' in v) { f(v.x); f(v.y); if ('z' in v) f(v.z); if ('w' in v) f(v.w); }
    };
    for (const k in uniforms) { if (k.startsWith('uTaa') || k === 'uTime') continue; one(uniforms[k].value); }
    return h >>> 0;
  }
  function taaRender(renderer, scene, camera, sc = 1) {
    _volBefore(renderer, scene, camera);
    if (!baked) return;
    const cur = renderer.getRenderTarget();
    if (cur) _volFull.set(cur.width, cur.height); else renderer.getDrawingBufferSize(_volFull);
    const w = Math.max(1, Math.round(_volFull.x * sc)), h = Math.max(1, Math.round(_volFull.y * sc)); // pcJwst16 lo-res history for perf
    let reset = false;
    if (taaH[0].width !== w || taaH[0].height !== h) { taaH[0].setSize(w, h); taaH[1].setSize(w, h); taaD.setSize(w, h); reset = true; }
    _taaVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const sig = taaSignature();
    let camSame = taaPrevValid && !reset;
    if (camSame) for (let i = 0; i < 16; i++) if (_taaVP.elements[i] !== _taaPrevVP.elements[i]) { camSame = false; break; }
    camera.getWorldDirection(_taaDir);
    let mode, alpha = uniforms.uTaaAlpha.value;
    if (camSame) mode = (taaExact && sig === taaSig) ? 1 : 0;
    else {
      mode = 2;
      const jump = !taaPrevValid || reset || _taaDir.angleTo(_taaPrevDir) > 0.035
        || camera.position.distanceTo(_taaPrevPos) > 0.04 * Math.max(1e-3, camera.position.length());
      if (jump) alpha = 1;
    }
    const rdRT = taaH[taaIdx], wrRT = taaH[taaIdx ^ 1];
    uniforms.uTaa.value = 1;
    uniforms.uTaaMode.value = mode;
    uniforms.uTaaHist.value = rdRT.texture;
    uniforms.uTaaHistD.value = taaD.texture;
    uniforms.uTaaPrevVP.value.copy(_taaPrevVP);
    uniforms.uTaaPhase.value = taaFrame % Math.max(1, Math.round(uniforms.uTaaN.value));
    const alpha0 = uniforms.uTaaAlpha.value;
    uniforms.uTaaAlpha.value = alpha;
    volProxy.matrix.copy(volumeMesh.matrixWorld);
    volProxy.matrixWorldNeedsUpdate = true;
    _volRes.copy(uniforms.uResolution.value);
    uniforms.uResolution.value.set(w, h); // pcJwst16 (== full res when sc = 1)
    const prevBlend = material.blending;
    material.blending = THREE.NoBlending;
    const prevAuto = renderer.autoClear;
    const prevA = renderer.getClearAlpha();
    renderer.getClearColor(_volCC);
    renderer.setRenderTarget(wrRT);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, false, false);
    renderer.autoClear = false;
    renderer.render(volLoScene, camera);
    taaCopyU.uRes.value.set(w, h);
    renderer.setRenderTarget(taaD);
    renderer.render(taaCopyScene, taaCopyCam);
    renderer.autoClear = prevAuto;
    renderer.setClearColor(_volCC, prevA);
    renderer.setRenderTarget(cur);
    material.blending = prevBlend;
    uniforms.uResolution.value.copy(_volRes);
    uniforms.uTaa.value = 0;
    uniforms.uTaaAlpha.value = alpha0;
    volCompU.tVol.value = wrRT.texture;
    volCompU.uFullRes.value.copy(_volFull);
    volCompU.uLoRes.value.set(w, h);
    volCompU.uDepthAware.value = sc < 0.999 ? 1 : 0; // same-res: exact texel fetch; perf: bilateral upsample
    volCompU.uOn.value = 1;
    taaIdx ^= 1;
    _taaPrevVP.copy(_taaVP);
    _taaPrevPos.copy(camera.position);
    _taaPrevDir.copy(_taaDir);
    taaPrevValid = true;
    taaSig = sig;
    taaExact = mode < 2;
    taaFrame++;
    taaStats.mode = mode; taaStats.frames++;
  }
  function applyRenderQuality() {
    applyDetectSky();
    uniforms.uAdaptSteps.value = volQuality === 'perf' ? 1 : 0;
    const lo = volLoScale() < 0.999;
    const taa14 = !lo && taaActive(); // pcJwst14
    volumeMesh.visible = !lo && !taa14; // full w/o taa: the original full-res draw, composite quad not drawn at all
    volComp.visible = lo || taa14;
    if (!taa14) taaPrevValid = false;
  }
  applyRenderQuality();
  volComp.onBeforeRender = (renderer, scene, camera) => {
    const sc = volLoScale();
    const lo = sc < 0.999;
    const taa14 = !lo && taaActive(); // pcJwst14
    volumeMesh.visible = !lo && !taa14; // main-scene full-res draw only on the legacy path (applies next frame)
    volCompU.uOn.value = 0;
    volCompU.uDepthAware.value = 1;
    volCompU.tVol.value = volLoRT.texture;
    if (taa14) { taaRender(renderer, scene, camera); return; }
    if (!lo) { taaPrevValid = false; return; }
    if (perfStable()) { // pcJwst16: perf = half-res march + stable temporal filter (same jitter every frame, reprojected history)
      const n0 = uniforms.uTaaN.value, a0 = uniforms.uTaaAlpha.value;
      uniforms.uTaaN.value = 1;
      uniforms.uTaaAlpha.value = typeof globalThis.__perfAlpha === 'number' ? globalThis.__perfAlpha : PERF_TAA_ALPHA;
      taaRender(renderer, scene, camera, sc);
      uniforms.uTaaN.value = n0; uniforms.uTaaAlpha.value = a0;
      return;
    }
    taaPrevValid = false;
    _volBefore(renderer, scene, camera); // bake kick / ensureDepth at FULL res (same as legacy)
    if (!baked) return;
    const cur = renderer.getRenderTarget();
    if (cur) _volFull.set(cur.width, cur.height); else renderer.getDrawingBufferSize(_volFull);
    const lw = Math.max(1, Math.round(_volFull.x * sc));
    const lh = Math.max(1, Math.round(_volFull.y * sc));
    if (volLoRT.width !== lw || volLoRT.height !== lh) volLoRT.setSize(lw, lh);
    volCompU.uFullRes.value.copy(_volFull);
    volCompU.uLoRes.value.set(lw, lh);
    _volRes.copy(uniforms.uResolution.value);
    uniforms.uResolution.value.set(lw, lh); // depth lookups: gl_FragCoord / loRes = same UV
    volProxy.matrix.copy(volumeMesh.matrixWorld);
    volProxy.matrixWorldNeedsUpdate = true;
    const prevBlend = material.blending;
    material.blending = THREE.NoBlending; // store (premul col, alpha) verbatim; blend at composite
    const prevAuto = renderer.autoClear;
    const prevA = renderer.getClearAlpha();
    renderer.getClearColor(_volCC);
    renderer.setRenderTarget(volLoRT);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, false, false);
    renderer.autoClear = false;
    renderer.render(volLoScene, camera);
    renderer.autoClear = prevAuto;
    renderer.setClearColor(_volCC, prevA);
    renderer.setRenderTarget(cur);
    material.blending = prevBlend;
    uniforms.uResolution.value.copy(_volRes);
    volCompU.uOn.value = 1;
  };
  const baseExtinction = extinction;
  const baseBoundR = boundR;
  let currentLook = 'oil';
  let currentMorph = 'lobed';
  let morphOverride = null; // URL ?morph= or setMorphOverride
  const isPrebaked = !!prebaked;

  function applyWrapTight(t) {
    const tt = Math.max(0.7, Math.min(1.6, t));
    const changed = Math.abs(tt - uniforms.uWrapTight.value) > 1e-4;
    uniforms.uWrapTight.value = tt;
    recomputeProxy();
    if (changed) dustDirty = true;
  }

  /* ---------- v6: multi-lobe layout (spread over multi-star civs) ---------- */
  // lobe: { c: Vector3 (root-local), rot: Matrix4 (local axes→world), s: [sx,sy,sz], w, hue, lit }
  let lobes = [];
  let starsU = [];
  let layoutKind = 'single';
    _hideRebuild = 0;
  let qualitySteps = QUALITY.cinematic.steps;
  let perfOn = !!opts.perfMode;

  function writeLobeUniforms() {
    const n = Math.min(layoutKind === 'multi' ? 3 : MAX_LOBES, lobes.length);
    uniforms.uLobeCount.value = n;
    for (let i = 0; i < n; i++) {
      const L = lobes[i];
      uniforms.uLobeC.value[i].copy(L.c);
      // M = diag(1/s) * rotᵀ   (world offset → baked-volume space)
      const e = L.rot.elements; // column-major 4x4
      const ax = [e[0], e[1], e[2]], ay = [e[4], e[5], e[6]], az = [e[8], e[9], e[10]];
      const [sx, sy, sz] = L.s;
      uniforms.uLobeM.value[i].set(
        ax[0] / sx, ax[1] / sx, ax[2] / sx,
        ay[0] / sy, ay[1] / sy, ay[2] / sy,
        az[0] / sz, az[1] / sz, az[2] / sz,
      );
      uniforms.uLobeW.value[i] = L.w;
      uniforms.uLobeHue.value[i] = L.hue;
      uniforms.uLobeLit.value[i] = L.lit;
    }
    const m = Math.min(MAX_STARS, starsU.length);
    uniforms.uStarCount.value = m;
    for (let k = 0; k < m; k++) {
      uniforms.uStarsPos.value[k].copy(starsU[k].pos);
      uniforms.uStarsScale.value[k] = starsU[k].scale;
    }
    syncStarUniforms();
  }

  /** Star 0 follows uStarPos/uStarColor/uStarPower (main.js); companions scale off it. */
  function syncStarUniforms() {
    const m = uniforms.uStarCount.value;
    for (let k = 0; k < m; k++) {
      uniforms.uStarsCol.value[k].copy(uniforms.uStarColor.value);
      uniforms.uStarsPow.value[k] = uniforms.uStarPower.value * (starsU[k]?.powMul ?? 1);
    }
  }

  function recomputeProxy() {
    const tt = uniforms.uWrapTight.value;
    const reachMul = (1.95 * R) / Math.max(0.85, Math.min(tt, 1.45));
    let center = new THREE.Vector3();
    if (lobes.length > 1) {
      // bounding-sphere centre: midpoint of lobe extents along the dominant spread
      const box = new THREE.Box3();
      for (const L of lobes) {
        const r = reachMul * Math.max(...L.s);
        box.expandByPoint(L.c.clone().addScalar(r));
        box.expandByPoint(L.c.clone().addScalar(-r));
      }
      box.getCenter(center);
    }
    let br = 0;
    for (const L of lobes) br = Math.max(br, L.c.distanceTo(center) + reachMul * Math.max(...L.s));
    if (!lobes.length) br = baseBoundR / Math.max(0.85, Math.min(tt, 1.45));
    br = Math.min(br, R * 5.5);
    uniforms.uProxyC.value.copy(center);
    uniforms.uBoundR.value = br;
    volumeMesh.position.copy(center);
    volumeMesh.scale.setScalar(br);
    // Multi: cheaper than single but KEEP a visibility floor (≥28 cinematic / ≥20 perf).
    // Crushed to 8–18 earlier → prebaked dens never accumulated readable α (invisible nebula).
    const nStars = Math.max(1, starsU.length || uniforms.uStarCount.value || 1);
    const grow = Math.min(1.35, Math.max(1, br / (baseBoundR / Math.max(0.85, Math.min(tt, 1.45)))));
    // Pre-12cd453 high quality: single about 84-88, multi 55. Detection (quality=full)
    // uses 75% of that count. Carousel (quality=perf) keeps the full formula, including
    // half-res and short-ray adapt. No still-camera skip.
    const detectScale = volQuality === 'perf' ? 1 : 0.75;
    const scaleSteps = (base) => volQuality === 'perf' ? base : Math.max(24, Math.round(base * detectScale));
    if (nStars > 1 || layoutKind === 'multi') {
      // Multi freeze: tighter caps especially on 4–5 star + spike scenes.
      const many = nStars >= 4;
      const stepMul = (many ? 0.42 : nStars >= 3 ? 0.50 : 0.58) * (perfOn || volQuality === 'perf' ? 0.65 : 1);
      const lo = (perfOn || volQuality === 'perf') ? (many ? 14 : 18) : 24;
      const hi = (perfOn || volQuality === 'perf') ? (many ? 22 : 26) : 40;
      const base = Math.max(lo, Math.min(hi, Math.round(qualitySteps * stepMul)));
      uniforms.uSteps.value = scaleSteps(base);
    } else {
      const base = Math.max(24, Math.min(96, Math.round(qualitySteps * Math.min(1.05, grow)))); // pc19c
      uniforms.uSteps.value = scaleSteps(base);
    }
  }

  /**
   * Multi-star centres from the kitbash config → lobes + light sources.
   * stars: [{ center:[x,y,z], radius }] (star 0 at origin). seed: civ seed.
   * single: 1 lobe (seed-rotated so the shell differs per seed).
   * multi : 1 loose lobe per star (scale ≫ structure) + one wide anisotropic
   *         envelope lobe spanning all stars (散开), each with its own hue shift.
   */
  function setLayout(stars, seed = layoutSeed) {
    layoutSeed = seed >>> 0;
    {
      const lr = mulberry32((layoutSeed ^ 0x9e3779b9) >>> 0);
      uniforms.uLaneSeed.value.set(lr() * 40.0, lr() * 40.0, lr() * 40.0);
    }
    const rnd = mulberry32((layoutSeed ^ hashStr('nebula:lobes') ^ 0x165667b1) >>> 0);
    const rr = (a, b) => a + (b - a) * rnd();
    const list = (stars && stars.length ? stars : [{ center: [0, 0, 0], radius: R }]).slice(0, MAX_STARS);
    lobes = [];
    starsU = [];
    // P1 morph: pick VDB shape (filament|lobed|clumpy) — density field character, not just hue
    {
      const mid = (morphOverride && NEBULA_MORPHS[morphOverride])
        ? morphOverride
        : pickNebulaMorph(layoutSeed);
      currentMorph = mid;
    }
    const morph = NEBULA_MORPHS[currentMorph] || NEBULA_MORPHS.lobed;

    if (list.length <= 1) {
      layoutKind = 'single';
      starsU.push({ pos: new THREE.Vector3(), scale: 1, powMul: 1 });
      if (morph.id === 'filament') {
        // Soft ribbon volume: mild anisotropy, heavy overlap — coherent cloud, not shred
        const yaw = rr(0, Math.PI * 2);
        const pitch = rr(-0.25, 0.25);
        const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, rr(-0.15, 0.15), 'YXZ'));
        lobes.push({
          c: new THREE.Vector3(rr(-0.06, 0.06) * R, rr(-0.04, 0.04) * R, rr(-0.06, 0.06) * R),
          rot: new THREE.Matrix4().makeRotationFromQuaternion(q1),
          s: [rr(1.45, 1.75), rr(0.72, 0.92), rr(0.78, 0.98)],
          w: 1.0,
          hue: rr(-0.28, 0.28),
          lit: 1,
        });
        const q2 = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(pitch + rr(0.25, 0.55), yaw + Math.PI * 0.42 + rr(-0.2, 0.2), rr(-0.2, 0.2), 'YXZ'),
        );
        lobes.push({
          c: new THREE.Vector3(rr(-0.12, 0.12) * R, rr(-0.08, 0.08) * R, rr(-0.12, 0.12) * R),
          rot: new THREE.Matrix4().makeRotationFromQuaternion(q2),
          s: [rr(0.85, 1.05), rr(1.15, 1.45), rr(0.80, 1.00)],
          w: rr(0.78, 0.95),
          hue: rr(-0.35, 0.35),
          lit: 0,
        });
      } else if (morph.id === 'clumpy') {
        // 2–3 large soft islands that overlap into a blocky mass
        const nClump = 3;
        for (let i = 0; i < nClump; i++) {
          const ang = (i / nClump) * Math.PI * 2 + rr(-0.18, 0.18);
          const elev = rr(-0.35, 0.35);
          const rad = rr(0.18, 0.36) * R;
          const ce = Math.cos(elev);
          lobes.push({
            c: new THREE.Vector3(Math.cos(ang) * ce * rad, Math.sin(elev) * rad * 0.7, Math.sin(ang) * ce * rad),
            rot: randRot(rnd),
            s: [rr(0.78, 1.05), rr(0.72, 0.98), rr(0.78, 1.05)],
            w: rr(0.95, 1.15),
            hue: rr(-0.32, 0.32),
            lit: i === 0 ? 1 : 0,
          });
        }
        // Core fill — keeps star nested in coherent gas
        lobes.push({
          c: new THREE.Vector3(rr(-0.04, 0.04) * R, rr(-0.03, 0.03) * R, rr(-0.04, 0.04) * R),
          rot: randRot(rnd),
          s: [rr(0.85, 1.05), rr(0.80, 1.00), rr(0.85, 1.05)],
          w: rr(0.70, 0.88),
          hue: rr(-0.15, 0.15),
          lit: 1,
        });
      } else {
        // lobed: 3 soft overlapping petals — silhouette varies, body stays one mass
        const nPetal = 3;
        const baseYaw = rr(0, Math.PI * 2);
        for (let i = 0; i < nPetal; i++) {
          const ang = baseYaw + (i / nPetal) * Math.PI * 2 + rr(-0.10, 0.10);
          const rad = rr(0.22, 0.36) * R;
          lobes.push({
            c: new THREE.Vector3(Math.cos(ang) * rad, rr(-0.10, 0.10) * R, Math.sin(ang) * rad),
            rot: randRot(rnd),
            s: [rr(0.95, 1.22), rr(0.88, 1.12), rr(0.95, 1.22)],
            w: rr(0.92, 1.10),
            hue: (i - 1) * rr(0.16, 0.30),
            lit: i === 0 ? 1 : 0,
          });
        }
      }
    } else {
      layoutKind = 'multi';
    _hideRebuild = 0;
      // P0-B: 2 star lobes + 1 wide envelope (≤3, matches writeLobeUniforms multi cap).
      // Star-only lobes left black voids between companions; envelope restores visible gas.
      // All stars still get sprites/lights via starsU.
      // Tighter multi: keep gas visible without wrapping the camera or locking GPU.
      const loose = perfOn ? rr(1.05, 1.28) : rr(1.15, 1.42);
      const hueSign = rnd() < 0.5 ? -1 : 1;
      let lobeIdx = [0];
      if (list.length >= 2) {
        let best = 1, bestD = -1;
        const c0 = new THREE.Vector3().fromArray(list[0].center || [0, 0, 0]);
        for (let i = 1; i < list.length; i++) {
          const ci = new THREE.Vector3().fromArray(list[i].center || [0, 0, 0]);
          const d = ci.distanceTo(c0);
          if (d > bestD) { bestD = d; best = i; }
        }
        lobeIdx.push(best);
      }
      list.forEach((st, i) => {
        const c = new THREE.Vector3().fromArray(st.center || [0, 0, 0]);
        const kr = (st.radius || R * 0.5) / R;
        const sc = Math.max(0.38, Math.min(0.95, kr * loose * (i ? rr(0.95, 1.12) : 1)));
        starsU.push({
          pos: c.clone(),
          scale: i ? Math.max(0.34, sc * 0.62) : Math.max(0.46, sc),
          powMul: i ? rr(0.28, 0.38) : 1,
        });
      });
      lobeIdx.forEach((i, li) => {
        const st = list[i];
        const c = new THREE.Vector3().fromArray(st.center || [0, 0, 0]);
        const kr = (st.radius || R * 0.5) / R;
        const sc = Math.max(0.55, Math.min(1.05, kr * loose * (li ? rr(0.95, 1.12) : 1)));
        const aniso = [rr(0.90, 1.10), rr(0.86, 1.06), rr(0.90, 1.10)].map((v) => v * sc);
        lobes.push({
          c, rot: randRot(rnd), s: aniso,
          w: li ? rr(0.78, 0.94) : 1.0,
          hue: li ? hueSign * rr(0.22, 0.48) : 0,
          lit: 1,
        });
      });
      // Mild bridge envelope — fills voids without smothering stars / wrapping camera.
      {
        const box = new THREE.Box3();
        for (const st of list) box.expandByPoint(new THREE.Vector3().fromArray(st.center || [0, 0, 0]));
        const mid = new THREE.Vector3();
        const size = new THREE.Vector3();
        box.getCenter(mid);
        box.getSize(size);
        const span = Math.max(size.x, size.y, size.z, R * 0.65);
        const env = Math.max(1.05, Math.min(1.65, (span * 0.85 + R * 0.35) / R));
        let es = [env * rr(0.94, 1.08), env * rr(0.78, 0.95), env * rr(0.94, 1.08)];
        if (morph.id === 'filament') es = [es[0] * 1.12, es[1] * 0.82, es[2] * 1.05];
        else if (morph.id === 'clumpy') es = [es[0] * 0.92, es[1] * 0.94, es[2] * 0.92];
        lobes.push({
          c: mid,
          rot: randRot(rnd),
          s: es,
          w: rr(0.22, 0.34),
          hue: rr(-0.12, 0.12),
          lit: 0,
        });
      }
    }
    uniforms.uLite.value = layoutKind === 'multi' ? 1.0 : 0.0;
    _depthHas = false; // force fresh depth after layout/proxy change
    _depthAge = 999;
    if (layoutKind === 'multi') {
      uniforms.uDetail.value = 0;
      uniforms.uQuality.value = 0; // skip rim dens fetch / expensive branches
      // P0-B freeze: multi + full-res raymarch locks kiosk — force half-res path.
      if (volQuality !== 'perf') {
        volQuality = 'perf';
        applyRenderQuality();
      }
    }
    // Default (nebula C): one coherent flattened envelope on the star + small contrast lobe.
    if (layoutKind === 'single') {
      const k = [1.18, 0.9, 1.05];
      lobes = [{ c: new THREE.Vector3(), rot: lobes[0]?.rot || randRot(rnd), s: k, w: 1, hue: 0, lit: 1 }];
      lobes.push({ c: new THREE.Vector3(rr(-0.1, 0.1) * R, 0, rr(-0.1, 0.1) * R), rot: randRot(rnd), s: [0.7, 0.62, 0.7], w: 0.55, hue: rr(0.18, 0.3) * (rnd() < 0.5 ? -1 : 1), lit: 0 });
    }
    writeLobeUniforms();
    recomputeProxy();
    // Re-apply optics AFTER layoutKind flips so multi densScale/intensity boost sticks.
    // (setLayout used to mute film/glow here and leave dens at single-star values → invisible.)
    if (lastOptics) applyOptics(lastOptics, { keepIntensity: false });
    else if (layoutKind === 'multi') {
      uniforms.uRays.value = 0.0;
      uniforms.uDensScale.value = Math.max(uniforms.uDensScale.value, 1.12);
      uniforms.uIntensity.value = Math.min(1.22, Math.max(0.92, uniforms.uIntensity.value * 1.04));
    }
    dustDirty = true;
    updateDustRange();
  }

  let lastOptics = null;

  function applyOptics(optics, { keepIntensity = false } = {}) {
    if (!optics) return null;
    lastOptics = optics;
    // Multi lite path: densScale MUST stay high or veil vanishes (P0-B black voids).
    const lite = layoutKind === 'multi';
    const densMul = lite ? 1.28 : 1.05;
    const morph = NEBULA_MORPHS[currentMorph] || NEBULA_MORPHS.lobed;
    const morphDens = lite ? (0.94 + 0.06 * (morph.densBias ?? 1)) : (morph.densBias ?? 1);
    uniforms.uDensScale.value = Math.max(lite ? 1.05 : 0.0, (optics.densScale ?? 1) * densMul * morphDens);
    uniforms.uHueBias.value = optics.hueBias;
    // Multi: cheap film/shafts, but keep glow/rim readable (not crushed to ~0).
    uniforms.uFilm.value = lite ? Math.min(optics.film ?? 1, 0.18) : Math.min(optics.film ?? 1, 0.28); // pc12c
  uniforms.uFilmLook.value = lite ? Math.min(optics.film ?? 1, 0.62) : (optics.film ?? 1); // pc24b (10-05 values)
    uniforms.uFilmOpd.value = optics.filmOpd ?? 1.85;
    uniforms.uSat.value = Math.min(optics.sat ?? 1.2, 1.38); // nebula C default (was pc19 1.12)
    const emScale = isPrebaked ? 1.0 : (0.62 / 0.85);
    uniforms.uEmission.value = optics.emission * emScale * (lite ? 1.55 : 1.32); // pc11
    uniforms.uRim.value = lite ? Math.min(0.40, (optics.rim ?? 1) * 0.48) : Math.min(0.45, (optics.rim ?? 1) * 0.48); // pc13b no metal lining
    // Compact glow only — kill yellow soft sphere residual
    uniforms.uGlow.value = lite ? Math.max(0.014, (optics.glow ?? 0.12) * 0.22) : Math.max(0.010, (optics.glow ?? 0.14) * 0.18); // pc11b
    uniforms.uRays.value = 0.0; // Tyndall OFF — clear-gas emission path only
    uniforms.uExtinction.value = baseExtinction * Math.min(optics.extinctionMul ?? 1, 1.0);
    uniforms.uHgFwd.value = optics.hgFwd ?? 0.78;
    uniforms.uHgBack.value = optics.hgBack ?? -0.36;
    uniforms.uHgFwdW.value = optics.hgFwdW ?? 0.72;
    const sig = optics.sigmaRgb || [0.75, 1.0, 1.32];
    uniforms.uSigmaRgb.value.set(sig[0], sig[1], sig[2]);
    uniforms.uDustMul.value = Math.min(optics.dustMul ?? 1.0, 0.6); // nebula C
    uniforms.uGasEmit.value = Math.min(1.95, Math.max(1.1, optics.gasEmit ?? 1.0) * (lite ? 1.55 : 1.38)); // nebula C + pc11
    uniforms.uPhaseBoost.value = Math.min(1.85, (optics.phaseBoost ?? 1.0) * 1.28);
    // Multi: cap wrapTight so dens shells are not crushed into invisible beads around stars.
    // Morph wrapBias reshapes dens sampling (filament looser / clumpy tighter).
    const wrapBase = (optics.wrapTight ?? 1) * (lite ? (0.94 + 0.04 * (morph.wrapBias ?? 1)) : (morph.wrapBias ?? 1));
    applyWrapTight(lite ? Math.min(wrapBase, 1.05) : Math.min(wrapBase, 1.18));
    if (!keepIntensity) {
      // Do NOT Math.min(0.95) crush — α = (1-T)*uIntensity; keep cinematic readable.
      const iScale = isPrebaked ? 1.0 : (1.0 / 1.25);
      const baseI = (optics.intensity ?? 1.15) * iScale * (lite ? 1.22 : 1.08);
      // Keep cinematic readable — do NOT crush to ≤0.95
      uniforms.uIntensity.value = Math.min(1.55, Math.max(1.00, baseI * 1.15)); // pc11b
    }
    return optics;
  }

  /**
   * Apply a named look preset (oil|cool|warm|thin|dense). Shared density tex.
   * Intensity slider in the HUD still overrides uIntensity after this.
   * For seed diversity prefer setLookFromSeed(seed, starLook).
   */
  function setLook(id, { keepIntensity = false, seed = null, starLook = null } = {}) {
    const look = NEBULA_LOOKS[id] || NEBULA_LOOKS.oil;
    currentLook = look.id;
    let optics;
    if (seed != null) {
      optics = seedOpticsJitter(seed, look.id);
      if (starLook) optics = coupleOpticsToStar(optics, starLook);
    } else {
      optics = {
        densScale: look.densScale, hueBias: look.hueBias, wrapTight: look.wrapTight,
        film: look.film, filmOpd: look.filmOpd, sat: look.sat,
        emission: look.emission, rim: look.rim, glow: look.glow, rays: look.rays,
        extinctionMul: look.extinctionMul, intensity: look.intensity,
        hgFwd: look.hgFwd, hgBack: look.hgBack, hgFwdW: look.hgFwdW,
        sigmaRgb: [...look.sigmaRgb], dustMul: look.dustMul, gasEmit: look.gasEmit,
        phaseBoost: look.phaseBoost, flareMul: look.flareMul, grainMul: look.grainMul,
      };
      if (starLook) optics = coupleOpticsToStar(optics, starLook);
    }
    applyOptics(optics, { keepIntensity });
    return { look, optics };
  }

  /** Full seed path: pick look (unless forced) + jitter + star coupling + palette family. */
  function setLookFromSeed(seed, { forceLook = null, forcePalette = null, forceMorph = null, starLook = null, keepIntensity = false } = {}) {
    if (forceMorph && NEBULA_MORPHS[forceMorph]) {
      morphOverride = forceMorph;
      currentMorph = forceMorph;
    } else if (morphOverride && NEBULA_MORPHS[morphOverride]) {
      currentMorph = morphOverride;
    } else {
      currentMorph = pickNebulaMorph(seed);
    }
    const id = forceLook && NEBULA_LOOKS[forceLook] ? forceLook : pickNebulaLook(seed);
    const res = setLook(id, { keepIntensity, seed, starLook });
    const palId = forcePalette && NEBULA_PALETTES[forcePalette] ? forcePalette : pickNebulaPalette(seed, starLook);
    const palette = setPalette(palId, seed);
    // seed-driven stardust amount (thin veils carry more motes)
    const drnd = mulberry32((seed ^ hashStr('nebula:dust')) >>> 0);
    const lookDust = { thin: 1.15, dense: 0.75 }[id] ?? 1.0;
    dustAmount = Math.min(1.0, (0.96 + 0.08 * drnd()) * lookDust); // pcDustJwst5 denser near-nebula Points
    dustUniforms.uDustBright.value = DUST_BRIGHT * (0.8 + 0.4 * drnd()) * (res.optics?.gasEmit ?? 1) ** 0.3;
    updateDustRange();
    return { ...res, palette, morph: NEBULA_MORPHS[currentMorph] || NEBULA_MORPHS.lobed };
  }

  function setQuality(perfMode) {
    const q = perfMode ? QUALITY.perf : QUALITY.cinematic;
    perfOn = !!perfMode;
    qualitySteps = q.steps;
    uniforms.uSteps.value = q.steps;
    // Multi never pays for procedural detail noise — prebaked dens is enough
    uniforms.uDetail.value = (layoutKind === 'multi') ? 0 : q.detail;
    uniforms.uQuality.value = (perfMode || layoutKind === 'multi') ? 0 : 1;
    recomputeProxy();
    updateDustRange();
  }

  function setIntensity(v) {
    uniforms.uIntensity.value = v;
  }

  /** Static nebula volume; only the stardust twinkles faintly. */
  function update(t /* , camera */) {
    uniforms.uTime.value = t % 1000; // pcJwst16: wrap (float32 precision on long runs)
    // Multi: freeze dust twinkle — less fragment variance, tiny save + calmer image
    dustUniforms.uTime.value = 0.0; // pc20: never animate mote brightness
  }

  /**
   * CPU optical depth camera → star k through the multi-lobe nebula (prebaked
   * density, nearest voxel, 40 samples). Drives star sprite / bloom / flare
   * attenuation so dust in front of the core silhouettes instead of blowing out.
   */
  /* ---------- Cheap low-res dens/α proxy (volume→glow occlusion) ----------
   * NOT full-res volume OD. Tiny 64×36 RT, 3 dens taps/ray, every 4–6 frames.
   * Primary gate = CPU starTransmittance scalar. This mask softens screen falloff.
   */
  const _volOccSize = new THREE.Vector2();
  let _volOccAge = 999;
  let _volOccScalar = 1;
  const volOccTarget = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    magFilter: THREE.LinearFilter,
    minFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  });
  volOccTarget.texture.name = 'NebulaVolOccMask';
  const volOccUniforms = {
    uVol: uniforms.uVol,
    uHalfSize: uniforms.uHalfSize,
    uWrapTight: uniforms.uWrapTight,
    uDensScale: uniforms.uDensScale,
    uExtinction: uniforms.uExtinction,
    uIntensity: uniforms.uIntensity,
    uSigmaRgb: uniforms.uSigmaRgb,
    uLobeCount: uniforms.uLobeCount,
    uLobeC: uniforms.uLobeC,
    uLobeM: uniforms.uLobeM,
    uLobeW: uniforms.uLobeW,
    uCenter: uniforms.uCenter,
    uStarsPos: uniforms.uStarsPos,
    uCamPos: { value: new THREE.Vector3() },
    uInvProjView: { value: new THREE.Matrix4() },
    uPc23Edge25: { value: 0.495 }, // pc25e-fix: uniform was declared in GLSL but missing here -> TypeError
  };
  const volOccMat = new THREE.ShaderMaterial({
    uniforms: volOccUniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,
    fragmentShader: /* glsl */ `
precision highp float;
precision highp sampler3D;
uniform sampler3D uVol;
uniform float uHalfSize;
uniform float uWrapTight;
uniform float uDensScale;
uniform float uExtinction;
uniform float uIntensity;
uniform vec3 uSigmaRgb;
uniform int uLobeCount;
uniform vec3 uLobeC[5];
uniform mat3 uLobeM[5];
uniform float uLobeW[5];
uniform vec3 uCenter;
uniform vec3 uStarsPos[4];
uniform vec3 uCamPos;
uniform mat4 uInvProjView;
uniform float uPc23Edge25;
varying vec2 vUv;

float densAt(vec3 pl) {
  float keep = 1.0;
  float inv2H = uWrapTight / (2.0 * uHalfSize);
  for (int i = 0; i < 5; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * inv2H;
    float ma25 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma25 > 0.495) continue;
    float d = texture(uVol, tc + 0.5).r * uLobeW[i] * (1.0 - smoothstep(uPc23Edge25, 0.495, ma25)); // pc25e edge fade parity
    keep *= 1.0 - clamp(d, 0.0, 1.0);
  }
  return 1.0 - keep;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 nearW = uInvProjView * vec4(ndc, -1.0, 1.0);
  vec4 farW  = uInvProjView * vec4(ndc,  1.0, 1.0);
  vec3 ro = nearW.xyz / max(nearW.w, 1e-6);
  vec3 rd = normalize(farW.xyz / max(farW.w, 1e-6) - ro);
  vec3 starW = uCenter + uStarsPos[0];
  float tStar = dot(starW - ro, rd);
  if (tStar < 0.05) { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); return; }
  const int N = 72; // pc25e: was 6 (one dense voxel decided the flare); pc25e2: 72 = CPU starTransmittance parity
  float dt = tStar / float(N);
  float tau = 0.0;
  for (int i = 0; i < N - 1; i++) { // pc25e2: same sample positions / core stop as CPU
    float t = dt * (float(i) + 0.5);
    vec3 pl = ro + rd * t - uCenter;
    tau += densAt(pl) * uDensScale * dt;
  }
  float sig = (uSigmaRgb.x + uSigmaRgb.y + uSigmaRgb.z) * 0.333;
  float T = exp(-tau * uExtinction * sig * 2.45 * min(1.15, uIntensity)); // pc25e2: CPU parity (was 2.35*clamp(I,.5,1.35))
  T = clamp(T, 0.0, 1.0);
  gl_FragColor = vec4(T, 1.0 - T, 0.0, 1.0);
}
`,
  });
  const volOccScene = new THREE.Scene();
  const volOccCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const volOccQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), volOccMat);
  volOccQuad.frustumCulled = false;
  volOccScene.add(volOccQuad);
  const _invPV = new THREE.Matrix4();
  const _projView = new THREE.Matrix4();

  function ensureVolOccMask(renderer, camera, force = false) {
    if (!baked || !renderer || !camera) return volOccTarget.texture;
    _volOccAge++;
    // Cheap: tiny RT, rare updates — scalar starTransmittance does the heavy gate
    const skip = layoutKind === 'multi' ? 6 : 1; // pc25e: single refreshes every frame (was 4 -> stepped flare gate)
    if (!force && _volOccAge < skip) return volOccTarget.texture;
    volOccUniforms.uPc23Edge25.value = (uniforms.uPc23 && uniforms.uPc23.value > 0.5 && uniforms.uPc23Edge) ? uniforms.uPc23Edge.value : 0.495;
    _volOccAge = 0;
    const cur = renderer.getRenderTarget();
    // Fixed tiny proxy (not half-res) — low precision OK, must not tank FPS
    const tw = 64, th = 36;
    if (volOccTarget.width !== tw || volOccTarget.height !== th) volOccTarget.setSize(tw, th);
    volOccUniforms.uCamPos.value.copy(camera.position);
    _projView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    _invPV.copy(_projView).invert();
    volOccUniforms.uInvProjView.value.copy(_invPV);
    const prevAuto = renderer.autoClear;
    renderer.autoClear = true;
    renderer.setRenderTarget(volOccTarget);
    renderer.render(volOccScene, volOccCam);
    renderer.setRenderTarget(cur);
    renderer.autoClear = prevAuto;
    return volOccTarget.texture;
  }
  function getVolOccMask() { return volOccTarget.texture; }
  function getVolOccTarget() { return volOccTarget; } // pc25e QA probe
  function getVolOccScalar() { return _volOccScalar; }

  const _tv = new THREE.Vector3(), _ts = new THREE.Vector3(), _tp = new THREE.Vector3(), _tq = new THREE.Vector3();
  const _tauCache = { key: '', val: 1 };
  function starTransmittance(camPos, k = 0) {
    if (!prebakedBytes || !baked || !lobes.length) return 1;
    // Cache by quantized camera pos + star index (animate / flare may re-ask same view)
    const q = (layoutKind === 'multi') ? 20 : 400; // pc25a: was 1.5 / 4 -> 0.25-unit cells made T step with camera motion
    const cx = (camPos.x * q).toFixed(0), cy = (camPos.y * q).toFixed(0), cz = (camPos.z * q).toFixed(0);
    const cacheKey = k + ':' + cx + ',' + cy + ',' + cz;
    if (_tauCache.key === cacheKey) return _tauCache.val;
    const rootW = uniforms.uCenter.value;
    _ts.copy(uniforms.uStarsPos.value[k]).add(rootW);
    _tv.copy(_ts).sub(camPos);
    const len = _tv.length();
    if (len < 1e-3) return 1;
    const nStars = Math.max(1, uniforms.uStarCount.value || 1);
    // Multi: very few CPU samples — sprite atten is soft-smoothed in main anyway
    const N = (nStars > 1) ? (perfOn ? 16 : 24) : (perfOn ? 48 : 72); // pc25b: 2x samples (was 12/18, 24/36)
    const dt = len / N;
    const tt = uniforms.uWrapTight.value;
    const inv2H = tt / (2 * halfSize);
    const n = uniforms.uLobeCount.value;
    let tau = 0;
    for (let i = 0; i < N - 1; i++) { // stop short of the cleared core
      _tp.copy(camPos).addScaledVector(_tv, (i + 0.5) / N).sub(rootW);
      let keep = 1;
      for (let l = 0; l < n; l++) {
        _tq.copy(_tp).sub(uniforms.uLobeC.value[l]).applyMatrix3(uniforms.uLobeM.value[l]).multiplyScalar(inv2H);
        const ma25 = Math.max(Math.abs(_tq.x), Math.abs(_tq.y), Math.abs(_tq.z));
        if (ma25 > 0.495) continue;
        const d0 = bakedDensityLerp([_tq.x, _tq.y, _tq.z]); // pc25b trilinear
        let ef25 = 1; // pc25d: same pc23d box-edge fade as GPU sampleDens
        if (uniforms.uPc23 && uniforms.uPc23.value > 0.5 && uniforms.uPc23Edge) { const e0 = uniforms.uPc23Edge.value; const x = Math.min(1, Math.max(0, (ma25 - e0) / Math.max(0.495 - e0, 1e-4))); ef25 = 1 - x * x * (3 - 2 * x); }
        keep *= 1 - Math.min(1, d0 * uniforms.uLobeW.value[l] * ef25);
      }
      tau += (1 - keep) * uniforms.uDensScale.value * dt;
    }
    const sg = uniforms.uSigmaRgb.value;
    const sigma = (sg.x + sg.y + sg.z) / 3;
    const out = Math.exp(-tau * uniforms.uExtinction.value * sigma * 2.45 * Math.min(1.15, uniforms.uIntensity.value));
    _tauCache.key = cacheKey; _tauCache.val = out;
    if (k === 0) _volOccScalar = out;
    return out;
  }

  /** Apply a seeded palette family (colour range) — runtime uniforms only. */
  let currentPalette = null;
  function applyPalette(pal) {
    if (!pal) return null;
    currentPalette = pal;
    uniforms.uPal0.value.setRGB(...pal.p0);
    uniforms.uPal1.value.setRGB(...pal.p1);
    uniforms.uPal2.value.setRGB(...pal.p2);
    uniforms.uPal3.value.setRGB(...pal.p3);
    uniforms.uPalAccent.value.setRGB(...pal.acc);
    uniforms.uPalDeep.value.setRGB(...pal.deep);
    uniforms.uPalSilver.value.setRGB(...pal.silver);
    uniforms.uAccentAmt.value = pal.accentAmt;
    uniforms.uHueSpread.value = pal.hueSpread;
    uniforms.uGreenCap.value = pal.greenCap;
    uniforms.uFilmPhase.value.set(...pal.filmPhase);
    // pc26c: palette hue spread (saturation*value weighted circular variance of p0,p1,p2 + accent*accentAmt)
    {
      let C = 0, S = 0, W = 0;
      const add = (c, wt) => { const [r, g, b] = c; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx <= 0 || mx - mn < 1e-4) return; const d = mx - mn; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= Math.PI / 3; const w = wt * (d / mx) * mx; C += w * Math.cos(h); S += w * Math.sin(h); W += w; };
      add(pal.p0, 1); add(pal.p1, 1); add(pal.p2, 1); add(pal.acc, Math.min(1, pal.accentAmt ?? 0.5));
      const cv = W > 0 ? 1 - Math.hypot(C, S) / W : 0;
      pal.pc26Spread = cv;
      uniforms.uPc26Gain.value = 1 - Math.min(1, Math.max(0, (cv - PC26_SPREAD_LO) / (PC26_SPREAD_HI - PC26_SPREAD_LO)));
    }
    return pal;
  }
  function setPalette(id, seed = layoutSeed) {
    return applyPalette(seedPalette(seed, id));
  }

  function dispose() {
    root.removeFromParent();
    dustGeo.dispose();
    dustMat.dispose();
    proxyGeo.dispose();
    material.dispose();
    depthOnlyMat.dispose();
    hullDepthMat.dispose();
    depthTarget.depthTexture?.dispose();
    depthTarget.dispose();
    volOccTarget.dispose();
    volOccMat.dispose();
    volOccQuad.geometry.dispose();
    volTarget?.dispose();
    if (volTex && volTex.isData3DTexture) volTex.dispose();
    baked = false;
  }

  setLayout(opts.stars || null, layoutSeed);
  applyPalette(seedPalette(layoutSeed, 'oil'));
  setQuality(!!opts.perfMode);
  // Apply look last so presets win over the prebaked brightness tweak.
  setLook(opts.look || 'oil');

  return {
    root,
    mesh: volumeMesh, // back-compat (was sky mesh)
    material,
    midGroup,
    nearGroup,
    setQuality,
    setIntensity,
    setLook,
    setLookFromSeed,
    applyOptics,
    setMorphOverride: (id) => {
      morphOverride = (id && NEBULA_MORPHS[id]) ? id : null;
      if (morphOverride) currentMorph = morphOverride;
    },
    getLook: () => currentLook,
    getMorph: () => currentMorph,
    getOptics: () => lastOptics,
    getPalette: () => currentPalette,
    starTransmittance,
    ensureVolOccMask,
    getVolOccMask,
    getVolOccTarget,
    getHullDepthTexture: () => (_hullDepthOk ? depthTarget.texture : null), // pc25f
    getVolOccScalar,
    /** Opaque-structure depth prepass (same RT size as the composer) — null when inactive. */
    getDepthTexture: () => (uniforms.uUseDepth.value > 0.5 ? uniforms.uDepth.value : null),
    /** Call once per frame BEFORE drawing soft-star sprites / flare. */
    ensureDepth: (renderer, scene, camera) => {
      _depthFresh = false;
      const r = ensureDepth(renderer, scene, camera);
      _depthFresh = true; // pc19f: volume onBeforeRender reuses this frame's prepass (no nested render)
      return r;
    },
    setPalette,
    setLayout,
    /** pcJwst13: 'full' (jwst12, default) | 'perf' (half-res raymarch + adaptive steps) */
    setRenderQuality: (q) => { volQuality = q === 'perf' ? 'perf' : 'full'; applyRenderQuality(); recomputeProxy(); },
    getRenderQuality: () => volQuality,
    /** pcJwst14: temporal accumulation (full quality only); default on, ?taa=0 disables */
    setTaa: (on) => { taaEnabled = !!on; if (on) taaApplyLevel(on); /* pcJwst15: true|1 = still cache, 2 = accumulation */ taaPrevValid = false; applyRenderQuality(); },
    getTaa: () => taaActive(),
    setPerfStable: (on) => { perfStab = !!on; taaPrevValid = false; },
    getPerfStable: () => perfStable(),
    taaStats,
    taaUniforms: uniforms,
    getLayout: () => ({ kind: layoutKind, lobes: lobes.length, stars: starsU.length, boundR: uniforms.uBoundR.value, steps: uniforms.uSteps.value }),
    dust: dustPoints,
    starfield: starfieldMesh,
    applyWrapTight,
    update,
    dispose,
    /** Force the one-time bake now (otherwise happens on first draw). */
    bake,
    get uniforms() {
      return uniforms;
    },
  };
}

/** Raw shader sources (debug / offline validation only). */
export const __NEBULA_SHADERS = {
  bakeVert,
  bakeDensityFrag,
  bakeLightFrag,
  volVert,
  volFrag,
};
