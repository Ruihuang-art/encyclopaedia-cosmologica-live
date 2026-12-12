/**
 * Nebula · Megastructure web performance demo
 * 星云缠绕 mode: seed-driven free-gesture megastructures (single or multi-star) + wrapping nebula
 * Vite + vanilla Three.js (r170+) — no React
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SavePass } from 'three/addons/postprocessing/SavePass.js';
import { createNebula, NEBULA_LOOKS, NEBULA_LOOK_IDS, NEBULA_PALETTES, NEBULA_MORPH_IDS, pickNebulaLook, pickNebulaMorph } from './nebula.js';
import { createProceduralMegastructure, GESTURES, GENRES, LAYOUTS, LANGUAGES } from './megastructure.js';
import { loadGlyphSegments, setGlyphSegments, getGlyphSegmentsInfo, setGlyphSegBudget, loadKitModulesAsync } from './kitbash.js'; // GLYPHSEG
import { installPerfHud } from './perf-hud.js'; // studio-claim perf probe (?perf=1)
import { computeHeroView } from './hero-view.js'; // pc25h2
import { createLensFlarePass, createGrainPass, createBloomMetalKillPass, updateBloomMetalKill, updateLensFlare } from './postfx.js';

/* ---------- DOM ---------- */
const canvas = document.getElementById('c');
const statusEl = document.getElementById('status');
const dropZone = document.getElementById('drop-zone');
const fpsEl = document.getElementById('fps');
const trisEl = document.getElementById('tris');
const drawsEl = document.getElementById('draws');
const heapEl = document.getElementById('heap');
const avgFpsEl = document.getElementById('avg-fps');

function setStatus(msg, ready = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle('ready', ready);
}

/* ---------- Renderer ---------- */
const MAX_PIXEL_RATIO = 1;
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 1); // pure black — no sky backdrop
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35; // pc11c
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.info.autoReset = false;

const scene = new THREE.Scene();
// 背景hdri也关掉 — pure black product backdrop; no env map / IBL from HDRI
scene.background = null;
scene.environment = null;

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  2000,
);
camera.position.set(2.8, 1.6, 20.5); // pc12b: face XY ring aperture (+Z)
camera.layers.enable(5); // pc25f: near-star rings layer (visible; skipped by flare hull-depth)

/* ---------- Controls ---------- */
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.18; // pc25h2: was 0.45 (user: slower; 40%)
controls.minDistance = 6;
controls.maxDistance = 60; // pc25h: was 80
controls.target.set(0, 0, 0);

/* ---------- Nebula wrap (prefer prebaked high-res volume) ---------- */
const TARGET_RADIUS = 8;
let nebula = null;

async function fetchVolumeBytes(url, onProgress) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`volume ${res.status}`);
  const total = Number(res.headers.get('content-length')) || 0;
  if (!res.body || !total || !onProgress) return new Uint8Array(await res.arrayBuffer());
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.byteLength;
    onProgress(Math.min(0.95, received / total));
  }
  const out = new Uint8Array(received);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.byteLength;
  }
  return out;
}

/* studio-claim perf: the volume meta is fetched ONCE and shared — showProcedural needs it up front (perf mode = no prebaked
 * volume) so the civ is built once with the final settings; loadNebula waits for that first build (stars → lobes). */
let _volMetaP = null;
const volumeMeta = () => (_volMetaP ||= fetch('/volumes/nebula.meta.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null));
let _firstBuildDone = null;
const firstBuild = new Promise((r) => { _firstBuildDone = r; });
async function loadNebula() {
  let prebaked = null;
  let meta = null;
  try {
    const metaJson = await volumeMeta();
    if (metaJson) {
      meta = metaJson;
      const base = meta.url || `/volumes/nebula-${meta.size}.bin`;
      const url = `${base}${base.includes('?') ? '&' : '?'}v=${encodeURIComponent(meta.bakedAt || meta.bytes || Date.now())}`;
      setStatus(`加载星云 ${meta.size}³… 0%`);
      const data = await fetchVolumeBytes(url, (p) => {
        setStatus(`加载星云 ${meta.size}³… ${Math.round(p * 100)}%`);
      });
      setStatus(`上传星云到 GPU…`);
      // yield so the cage can paint before the big texture upload
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      prebaked = { data, size: meta.size };
    }
  } catch (err) {
    console.warn('prebaked volume missing, runtime bake', err);
  }

  await Promise.race([firstBuild, new Promise((r) => setTimeout(r, 20000))]); // perf: stars/lobes come from the (single) first build
  const usePerf = !prebaked;
  const perfToggle = document.getElementById('perf-mode');
  if (perfToggle) perfToggle.checked = usePerf;

  // pcJwst13: ?quality=perf|full (default full). Site: profile/detection = full, carousel viewer = perf.
  const renderQuality = new URLSearchParams(window.location.search).get('quality') === 'perf' ? 'perf' : 'full';
  nebula = createNebula(500, {
    quality: renderQuality,
    perfStable: new URLSearchParams(window.location.search).get('perfstab') === '1', // pcJwst16 opt-in temporal stabiliser for perf
    taa: (() => { const v = new URLSearchParams(window.location.search).get('taa'); return v === '0' ? false : v === '2' ? 2 : 1; })(), // pcJwst15: 0 off, 1 still-cache (default), 2 half-step accumulation // pcJwst14: ?taa=0 disables full-mode temporal accumulation
    structureRadius: meta?.structureRadius ?? TARGET_RADIUS,
    seed: meta?.seed ?? 3.1,
    bakeSize: prebaked?.size,
    prebaked,
    perfMode: usePerf,
    look: 'oil', // placeholder; applyCivLooks sets seed optics immediately after
    layoutSeed: uiSeed,
    stars: useProcedural ? (lastKitCfg?.stars || null) : null, // multi-star centres → lobes
    onBakeProgress: (p) => {
      if (p < 1) setStatus(`烘焙星云… ${Math.round(p * 100)}%`);
      else statusLine();
    },
  });
  scene.add(nebula.root);
  precompileScene('nebula');
  syncNebulaLayout();
  applyCivLooks(uiSeed);
  if (prebaked) {
    setStatus(
      `星云缠绕 · ${meta.size}³ prebaked · ${uiStarLookId} · ${uiNebulaLook}/${uiNebulaMorph}/${uiNebulaPalette}`,
      true,
    );
  }
  return nebula;
}

/* ---------- Lighting + central star (seed-driven looks) ---------- */
// Kitbash is FULL-BLACK MeshStandard (metalness0/roughness1, albedo #000).
// Silhouette only — nebula absorption veil owns color over metal. Tyndall stays off.
// Tempered star intensity kept (non-black GLTF fallback / companions).
const ambient = new THREE.AmbientLight(0x1a2030, 0.28); // pc12: darker fill — rim owns readability
scene.add(ambient);

const rimLight = new THREE.DirectionalLight(0xffe8c8, 0.28); // pc13: soft fill, no edge glow
rimLight.position.set(-8, 6, -4);
scene.add(rimLight);

const keyLight = new THREE.DirectionalLight(0xffd9a0, 0.22); // pc13 tempered
keyLight.position.set(6, 3, 12);
scene.add(keyLight);

const starLight = new THREE.PointLight(0xfff0c8, 8, 120, 1.75); // pc13b: very soft fill only
starLight.position.set(0, 0, 0);
scene.add(starLight);
const MESH_STAR_LIGHT_SCALE = 0.28; // pc13b
const COMPANION_LIGHTS_ENABLED = false; // never spawn companion PointLights

const STAR_POS = new THREE.Vector3(0, 0, 0);

/**
 * Seeded star visual characters — colour / size / emissive / flare response.
 * Diversity path: pickStarLook(seed) on 随机组合. No sliders.
 * warmth 0..1 couples into nebula optics (cool neutron vs warm giant).
 */
const STAR_LOOKS = {
  neutron: {
    id: 'neutron', label: 'neutron',
    warmth: 0.08, sizeBias: 0.72, flareBias: 0.75,
    coreScale: 0.72, haloScale: 1.12, hdrCore: 2.15, hdrHalo: 0.72, haloOpacity: 0.34,
    lightColor: 0xa8e8ff, lightIntensity: 68, lightDecay: 1.75,
    nebulaColor: [0.72, 0.92, 1.0], starPower: 1.05,
    coreStops: [
      [0, 'rgba(255,255,255,1)'], [0.22, 'rgba(200,240,255,0.92)'],
      [0.5, 'rgba(140,210,255,0.35)'], [0.78, 'rgba(160,220,255,0.06)'], [1, 'rgba(180,230,255,0)'],
    ],
    haloStops: [
      [0, 'rgba(230,250,255,0.75)'], [0.18, 'rgba(160,225,255,0.38)'],
      [0.45, 'rgba(120,190,255,0.12)'], [0.75, 'rgba(150,200,255,0.03)'], [1, 'rgba(180,220,255,0)'],
    ],
  },
  quasar: {
    id: 'quasar', label: 'quasar',
    warmth: 0.22, sizeBias: 1.35, flareBias: 0.85,
    coreScale: 0.85, haloScale: 1.38, hdrCore: 2.25, hdrHalo: 0.78, haloOpacity: 0.38,
    lightColor: 0xf2f7ff, lightIntensity: 72, lightDecay: 1.5,
    nebulaColor: [0.95, 0.97, 1.0], starPower: 1.20,
    coreStops: [
      [0, 'rgba(255,255,255,1)'], [0.25, 'rgba(248,252,255,0.94)'],
      [0.52, 'rgba(210,235,255,0.36)'], [0.8, 'rgba(200,225,255,0.06)'], [1, 'rgba(220,235,255,0)'],
    ],
    haloStops: [
      [0, 'rgba(255,255,255,0.85)'], [0.15, 'rgba(235,245,255,0.48)'],
      [0.4, 'rgba(190,225,255,0.14)'], [0.7, 'rgba(180,210,255,0.04)'], [1, 'rgba(200,220,255,0)'],
    ],
  },
  giant: {
    id: 'giant', label: 'giant',
    warmth: 0.92, sizeBias: 1.55, flareBias: 0.55,
    coreScale: 0.95, haloScale: 1.42, hdrCore: 2.10, hdrHalo: 0.72, haloOpacity: 0.34,
    lightColor: 0xffc878, lightIntensity: 58, lightDecay: 1.4,
    nebulaColor: [1.0, 0.78, 0.52], starPower: 1.05,
    coreStops: [
      [0, 'rgba(255,252,240,1)'], [0.22, 'rgba(255,230,180,0.94)'],
      [0.5, 'rgba(255,180,100,0.38)'], [0.78, 'rgba(255,160,90,0.07)'], [1, 'rgba(255,180,120,0)'],
    ],
    haloStops: [
      [0, 'rgba(255,245,210,0.82)'], [0.18, 'rgba(255,210,140,0.42)'],
      [0.45, 'rgba(255,160,80,0.12)'], [0.75, 'rgba(255,140,90,0.03)'], [1, 'rgba(255,160,100,0)'],
    ],
  },
  dwarf: {
    id: 'dwarf', label: 'dwarf',
    warmth: 0.28, sizeBias: 0.55, flareBias: 0.45,
    coreScale: 0.65, haloScale: 1.02, hdrCore: 1.90, hdrHalo: 0.52, haloOpacity: 0.22,
    lightColor: 0xc8d8ff, lightIntensity: 48, lightDecay: 1.9,
    nebulaColor: [0.78, 0.85, 1.0], starPower: 1.00,
    coreStops: [
      [0, 'rgba(245,248,255,1)'], [0.24, 'rgba(200,220,255,0.9)'],
      [0.52, 'rgba(150,185,255,0.32)'], [0.8, 'rgba(160,190,255,0.06)'], [1, 'rgba(180,200,255,0)'],
    ],
    haloStops: [
      [0, 'rgba(220,230,255,0.75)'], [0.2, 'rgba(160,190,255,0.36)'],
      [0.48, 'rgba(120,155,255,0.1)'], [0.78, 'rgba(140,170,255,0.03)'], [1, 'rgba(160,180,255,0)'],
    ],
  },
  pulsar: {
    id: 'pulsar', label: 'pulsar',
    warmth: 0.18, sizeBias: 0.85, flareBias: 0.8,
    coreScale: 0.88, haloScale: 1.22, hdrCore: 2.15, hdrHalo: 0.58, haloOpacity: 0.26,
    lightColor: 0xd0a8ff, lightIntensity: 62, lightDecay: 1.65,
    nebulaColor: [0.82, 0.7, 1.0], starPower: 1.10,
    coreStops: [
      [0, 'rgba(255,255,255,1)'], [0.22, 'rgba(235,220,255,0.94)'],
      [0.5, 'rgba(200,150,255,0.36)'], [0.78, 'rgba(190,140,255,0.06)'], [1, 'rgba(200,160,255,0)'],
    ],
    haloStops: [
      [0, 'rgba(255,236,230,0.82)'], [0.18, 'rgba(255,200,210,0.42)'],
      [0.45, 'rgba(210,150,220,0.12)'], [0.75, 'rgba(180,140,220,0.03)'], [1, 'rgba(180,150,255,0)'], // pcDustJwst
    ],
  },
  sun: {
    id: 'sun', label: 'sun',
    warmth: 0.7, sizeBias: 1.0, flareBias: 0.65,
    coreScale: 0.80, haloScale: 1.15, hdrCore: 2.15, hdrHalo: 0.58, haloOpacity: 0.28,
    lightColor: 0xfff0c8, lightIntensity: 64, lightDecay: 1.6,
    nebulaColor: [1.0, 0.95, 0.88], starPower: 1.08,
    coreStops: [
      [0, 'rgba(255,255,255,1)'], [0.22, 'rgba(255,252,245,0.94)'],
      [0.5, 'rgba(230,240,255,0.36)'], [0.78, 'rgba(200,230,255,0.06)'], [1, 'rgba(210,235,255,0)'],
    ],
    haloStops: [
      [0, 'rgba(255,246,236,0.84)'], [0.15, 'rgba(255,228,210,0.46)'],
      [0.4, 'rgba(255,200,180,0.12)'], [0.7, 'rgba(230,190,170,0.03)'], [1, 'rgba(220,200,190,0)'], // pcDustJwst
    ],
  },
};

const STAR_LOOK_IDS = Object.keys(STAR_LOOKS);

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

function pickStarLook(seed) {
  const rnd = mulberry32((seed ^ hashStr('star:look') ^ 0x27d4eb2f) >>> 0);
  const ids = STAR_LOOK_IDS;
  return ids[Math.floor(rnd() * ids.length) % ids.length];
}

/**
 * Seed-picked star FX: sun flare and/or relativistic bipolar jets.
 * Couples to star look — jets favoured for quasar/pulsar/neutron;
 * flare favoured for sun/giant. Tasteful star-lit beams (no neon sticks).
 */
function pickStarFx(seed, starLook) {
  const rnd = mulberry32((seed ^ hashStr('star:fx') ^ 0x85ebca77) >>> 0);
  const id = starLook?.id || 'sun';
  const jetP = ({ quasar: 0.88, pulsar: 0.82, neutron: 0.55, dwarf: 0.22, sun: 0.14, giant: 0.1 })[id] ?? 0.35;
  const flareP = ({ sun: 0.92, giant: 0.85, dwarf: 0.55, quasar: 0.55, pulsar: 0.45, neutron: 0.4 })[id] ?? 0.6;
  // 取消 jets: relativistic jets disabled entirely (user request) — flare only.
  rnd(); // consume the old jet draw so the rest of the RNG stream stays stable
  void jetP;
  const jets = false;
  rnd(); // keep the RNG stream stable (flareP draw) so jet axes don't reshuffle
  // flare is ALWAYS on — users couldn't find it when seeds rolled it off.
  // flareP now only nudges strength via star.flareBias.
  const flare = true;
  void flareP;
  // jet axis: seeded tilt (not locked to world Y) — spin axis feel
  const tilt = (rnd() - 0.5) * 0.7;
  const yaw = rnd() * Math.PI * 2;
  const axis = new THREE.Vector3(Math.sin(yaw) * Math.sin(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt)).normalize();
  return { jets, flare, axis, jetLen: 18 + rnd() * 14, jetWidth: 1.6 + rnd() * 1.0, jetTwist: (rnd() - 0.5) * 1.2, jetAsym: 0.15 + rnd() * 0.25 };
}

/** Canvas radial for star core/halo — PREMULTIPLIED alpha (additive-safe). */
const _starMapCache = new Map(); // perf: same stops → same pixels (applyStarLook runs at boot and again in applyCivLooks)
function makeStarMap(stops) {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ck = JSON.stringify(stops);
  const ctx = c.getContext('2d', { colorSpace: 'srgb', willReadFrequently: true }); // perf: CPU canvas → getImageData without a GPU readback
  const hit = _starMapCache.get(ck);
  if (hit) {
    ctx.putImageData(new ImageData(new Uint8ClampedArray(hit), size, size, { colorSpace: 'srgb' }), 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.premultiplyAlpha = true; return t;
  }
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) g.addColorStop(o, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // Premultiply: straight-alpha canvas fringes go dark under Additive/Custom
  // and read as an inverted / subtractive ring around the core.
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  // pcDustJwst8: CLEAR square soft plates — α=0 outside r=0.80, falloff 0.72–0.80
  const cx = (size - 1) * 0.5, cy = (size - 1) * 0.5, invR = 1 / (size * 0.5);
  for (let i = 0; i < d.length; i += 4) {
    const px = (i / 4) % size;
    const py = ((i / 4) / size) | 0;
    const rr = Math.hypot(px - cx, py - cy) * invR;
    let a = d[i + 3] / 255;
    if (rr > 0.80) a = 0;
    else if (rr > 0.72) a *= 1 - (rr - 0.72) / 0.08;
    // pc19: half-desaturate (no lavender/magenta halo plate)
    const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    const k = 0.5;
    d[i] = Math.round((l + (d[i] - l) * k) * a);
    d[i + 1] = Math.round((l + (d[i + 1] - l) * k) * a);
    d[i + 2] = Math.round((l + (d[i + 2] - l) * k) * a);
    d[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  _starMapCache.set(ck, new Uint8ClampedArray(d));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.premultiplyAlpha = true;
  return tex;
}

/**
 * SpriteMaterial with soft megastructure depth fade (onBeforeCompile).
 * Keeps Sprite billboarding; NEVER hard depthTest (that cookie-cuts a half-disk).
 * Per-pixel gate samples the opaque depth prepass and smoothsteps — glow fully
 * hides behind metal or soft-fades with the silhouette.
 */
function attachSoftStarDepth(mat) {
  mat.depthTest = false;
  mat.depthWrite = false;
  // Premul additive: One/One — clean glow, no dark fringe from α·(1-α) mistakes
  mat.blending = THREE.AdditiveBlending;
  mat.premultipliedAlpha = true;
  mat.transparent = true;
  mat.toneMapped = false; // HDR into composer; OutputPass tonemaps once
  mat.userData.softDepth = {
    uDepth: { value: null },
    uHasDepth: { value: 0 },
    uHullDepth: { value: null }, // pc26d: RGBA-packed hull-only depth (no near-star rings)
    uHasHullDepth: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uCamNear: { value: 0.1 },
    uCamFar: { value: 2000 },
    uSoft: { value: 0.85 },
    // Cheap half-res dens/α proxy — volume occludes sprite glow/halo
    uVolOcc: { value: null },
    uHasVolOcc: { value: 0 },
    uVolOccScalar: { value: 1 },
  };
  mat.onBeforeCompile = (shader) => {
    const u = mat.userData.softDepth;
    Object.assign(shader.uniforms, u);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'uniform float opacity;',
        `uniform float opacity;
#include <packing>
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform sampler2D uHullDepth;
uniform float uHasHullDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uSoft;
uniform sampler2D uVolOcc;
uniform float uHasVolOcc;
uniform float uVolOccScalar;
float starViewZ(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}
`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
float starGate = 1.0;
float metalInFront = 0.0;
if (uHasDepth > 0.5) {
  vec2 fc = gl_FragCoord.xy;
  float d0 = uHasHullDepth > 0.5 ? unpackRGBAToDepth(texture2D(uHullDepth, fc / uResolution)) : texture2D(uDepth, fc / uResolution).x; // pc26d
  if (d0 >= 0.99999) {
    starGate = 1.0;
  } else {
    float myView = starViewZ(gl_FragCoord.z);
    float sceneView = starViewZ(d0);
    float softBand = max(uSoft * 1.45, 1.25);
    float delta = sceneView - myView;
    // pc17: metal clearly in front of sprite → HARD bury (no soft leak through hulls)
    // pc20: harder bury + shorter soft shoulder (less temporal shimmer at hull contact)
    if (delta < -softBand * 0.10) {
      starGate = 0.0;
      metalInFront = 1.0;
    } else {
      starGate = smoothstep(-softBand * 0.10, softBand * 0.55, delta);
      metalInFront = 1.0 - starGate;
    }
  }
}
// Disc-core protect ONLY on open / star-in-front LOS — NEVER punch luminous pin through metal.
#ifdef USE_UV
{
  float radial = length(vUv - vec2(0.5)) * 2.0;
  float coreProtect = 1.0 - smoothstep(0.12, 0.62, radial);
  float allowPin = (1.0 - metalInFront) * step(0.20, starGate);
  starGate = max(starGate, coreProtect * 0.96 * allowPin);
}
#endif
// Volume dens/α proxy — soft LOS attenuation (pc8 densHi hard-kill removed; no fake floors)
float volGate = uVolOccScalar;
if (uHasVolOcc > 0.5) {
  float tOcc = texture2D(uVolOcc, gl_FragCoord.xy / uResolution).r;
  volGate = min(tOcc, uVolOccScalar);
}
volGate = max(pow(clamp(volGate, 0.0, 1.0), 0.55), smoothstep(0.04, 0.12, volGate)); // pc25a: sprite dense-only (thin/medium full)
starGate *= volGate;
diffuseColor.rgb *= starGate;
diffuseColor.a *= starGate;
`,
      );
    mat.userData.shader = shader;
  };
  mat.customProgramCacheKey = () => 'softStarDepth:v26d';
  mat.isSoftStarMaterial = true;
  mat.needsUpdate = true;
  return mat;
}

function makeStarSprite(stops, hdr = 1) {
  const tex = makeStarMap(stops);
  const mat = attachSoftStarDepth(new THREE.SpriteMaterial({
    map: tex,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    toneMapped: false,
  }));
  mat.color.setScalar(hdr);
  return new THREE.Sprite(mat);
}

function rebuildSpriteMaterial(sprite, stops, hdr, opacity = 1) {
  const tex = makeStarMap(stops);
  const old = sprite.material;
  const mat = attachSoftStarDepth(new THREE.SpriteMaterial({
    map: tex,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    toneMapped: false,
    opacity,
  }));
  mat.color.setScalar(hdr);
  sprite.material = mat;
  if (old?.map) old.map.dispose();
  old?.dispose?.();
}

/** Push megastructure depth + half-res dens/α vol-occ into soft-star materials. */
function syncStarSoftDepth() {
  const depthTex = nebula?.getDepthTexture?.() || null;
  const has = depthTex ? 1 : 0;
  const hullTex = nebula?.getHullDepthTexture?.() || null; // pc26d
  const volTex = nebula?.getVolOccMask?.() || null;
  const hasVol = volTex ? 1 : 0;
  const volScalar = globalThis.__pc25LosT ?? nebula?.getVolOccScalar?.() ?? 1; // pc25a smoothed
  renderer.getDrawingBufferSize(_buf);
  const near = camera.near, far = camera.far;
  const soft = Math.max(1.0, STAR_CORE_SCALE * 1.1);
  const apply = (mat, hullOnly = false) => { // pc27c: hull-only depth for halos only
    if (!mat?.isSoftStarMaterial || !mat.userData?.softDepth) return;
    const u = mat.userData.softDepth;
    u.uDepth.value = depthTex;
    u.uHasDepth.value = has;
    if (u.uHullDepth) { u.uHullDepth.value = hullTex; u.uHasHullDepth.value = hullOnly && has && hullTex ? 1 : 0; } // pc26d / pc27c
    u.uResolution.value.copy(_buf);
    u.uCamNear.value = near;
    u.uCamFar.value = far;
    u.uSoft.value = soft;
    if (u.uVolOcc) {
      u.uVolOcc.value = volTex;
      u.uHasVolOcc.value = hasVol;
      u.uVolOccScalar.value = volScalar;
    }
  };
  apply(starCore.material, false); // pc27c: core disc = full depth (ring in front occludes it)
  apply(starHalo.material, true);
  apply(companionMats.core, false);
  apply(companionMats.halo, true);
}


// Placeholders — textures swapped by applyStarLook
const starHalo = makeStarSprite(STAR_LOOKS.sun.haloStops, STAR_LOOKS.sun.hdrHalo);
starHalo.material.opacity = STAR_LOOKS.sun.haloOpacity;
starHalo.scale.setScalar(STAR_LOOKS.sun.haloScale);
starHalo.position.copy(STAR_POS);
starHalo.renderOrder = 10; // AFTER volume (5) — volume burial was eating the sprite glow
scene.add(starHalo);

const starCore = makeStarSprite(STAR_LOOKS.sun.coreStops, STAR_LOOKS.sun.hdrCore);
starCore.scale.setScalar(STAR_LOOKS.sun.coreScale);
starCore.position.copy(STAR_POS);
starCore.renderOrder = 11; // AFTER volume — must sit above dens burial

scene.add(starCore);

/* ---------- Relativistic jets (soft crossed-plane volumes, not neon rods) ---------- */
const JETS_ENABLED = false; // 取消jets — flare-only star FX
const jetGroup = new THREE.Group();
jetGroup.name = 'StarJets';
jetGroup.visible = false;
scene.add(jetGroup);
let starFxState = { jets: false, flare: true, axis: new THREE.Vector3(0, 1, 0), jetLen: 22, jetWidth: 1.6 };

/** Soft beam albedo: axial taper + radial Gaussian — reads volumetric on crossed planes. */
function makeJetBeamTex() {
  const W = 64, H = 256;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1);
    // soft root → gentle flare → long soft tip (no hard rod edge)
    const axial = Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, t * 1.05), 0.75)), 1.15)
      * (1 - Math.pow(t, 1.35) * 0.7);
    const twist = 0.5 + 0.5 * Math.sin(t * 7.0);
    for (let x = 0; x < W; x++) {
      const nx = (x / (W - 1)) * 2 - 1;
      // wide soft sheath + narrow core — most pixels near-transparent
      const sheath = Math.exp(-(nx * nx) * (1.6 + 2.2 * t));
      const core = Math.exp(-(nx * nx) * (7.0 + 4.0 * t));
      const a = Math.min(0.85, axial * (0.35 * sheath + 0.55 * core) * (0.8 + 0.2 * twist));
      const i = (y * W + x) * 4;
      img.data[i] = 180 + core * 50;
      img.data[i + 1] = 200 + core * 40;
      img.data[i + 2] = 255;
      img.data[i + 3] = Math.min(255, a * 220);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function rebuildJets(fx, look) {
  while (jetGroup.children.length) {
    const ch = jetGroup.children.pop();
    ch.geometry?.dispose?.();
    if (ch.material) {
      ch.material.map?.dispose?.();
      ch.material.dispose();
    }
  }
  starFxState = fx;
  jetGroup.visible = false;
  if (!JETS_ENABLED || !fx.jets) return; // jets disabled (user: 取消jets)
  const len = fx.jetLen;
  const w0 = fx.jetWidth;
  const col = look?.nebulaColor || [0.9, 0.94, 1];
  const baseTex = makeJetBeamTex();
  const tint = new THREE.Color(col[0], col[1], col[2]);
  const intensity = Math.min(0.65, 0.38 + (look?.hdrHalo || 0.7) * 0.2);

  for (const sgn of [-1, 1]) {
    const pole = new THREE.Group();
    const asym = 1 + (sgn > 0 ? 0 : (fx.jetAsym || 0.18));
    const twist = (fx.jetTwist || 0.3) * sgn;
    const poleLen = len * (sgn > 0 ? 1 : 0.92 + (fx.jetAsym || 0.1) * 0.3);
    const poleW = w0 * asym;
    // 3 crossed soft planes ≈ volumetric shaft (not a cylinder surface ribbon)
    const nPlanes = 3;
    for (let p = 0; p < nPlanes; p++) {
      const mat = new THREE.MeshBasicMaterial({
        map: p === 0 ? baseTex : baseTex.clone(),
        color: tint.clone().multiplyScalar(intensity * (p === 0 ? 1.0 : 0.55)),
        transparent: true, depthWrite: false, depthTest: true,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
        opacity: 0.55,
      });
      if (p > 0) mat.map.offset.set(0, (p * 0.07) % 1);
      const geo = new THREE.PlaneGeometry(poleW * (1.1 - p * 0.18), poleLen, 1, 24);
      // slight helical vertex warp for twist / asymmetry
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const t = (y / poleLen) + 0.5;
        const ang = twist * t * 1.8;
        const x = pos.getX(i);
        pos.setX(i, x * Math.cos(ang) + 0.08 * poleW * Math.sin(t * Math.PI * 2 + twist) * (p - 1));
        pos.setZ(i, x * Math.sin(ang) * 0.15);
      }
      pos.needsUpdate = true;
      geo.translate(0, sgn * (poleLen * 0.5 + 1.1), 0);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = (p / nPlanes) * Math.PI + twist * 0.2;
      mesh.renderOrder = 2 + p;
      pole.add(mesh);
    }
    // soft hot core plane (narrower, brighter)
    const coreMat = new THREE.MeshBasicMaterial({
      map: baseTex.clone(),
      color: tint.clone().lerp(new THREE.Color(1, 0.98, 0.95), 0.35).multiplyScalar(intensity * 1.25),
      transparent: true, depthWrite: false, depthTest: true,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, opacity: 0.5,
    });
    const core = new THREE.Mesh(
      new THREE.PlaneGeometry(poleW * 0.35, poleLen * 0.88, 1, 16),
      coreMat,
    );
    core.geometry.translate(0, sgn * (poleLen * 0.44 + 1.1), 0);
    core.rotation.y = twist * 0.35;
    core.renderOrder = 5;
    pole.add(core);
    // slight pole lean (asymmetry between +/−)
    pole.rotation.z = twist * 0.08;
    pole.rotation.x = (fx.jetAsym || 0.15) * 0.1 * sgn;
    jetGroup.add(pole);
  }
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), fx.axis.clone().normalize());
  jetGroup.setRotationFromQuaternion(q);
  jetGroup.position.copy(STAR_POS);
  jetGroup.visible = true;
}

const starSprite = starCore; // back-compat

let currentStarLook = STAR_LOOKS.sun;
let STAR_HALO_SCALE = currentStarLook.haloScale;
let STAR_CORE_SCALE = currentStarLook.coreScale;
let STAR_LIGHT_BASE = currentStarLook.lightIntensity;


/* ---------- Post-processing: bloom + lens flare + film grain (default on) ---------- */
// Chain: Render -> Bloom (HDR) -> LensFlare + god rays (HDR) -> Output (tone map
// + sRGB) -> Grain (display space). Each toggles in the HUD; with all three off
// we render straight to the canvas (cheapest path).
let bloomEnabled = true;
// pc19f: 4x MSAA scene target — thin struts vs bright gas no longer alias into speckle / jagged blocks
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(
  Math.max(1, window.innerWidth), Math.max(1, window.innerHeight),
  { type: THREE.HalfFloatType, samples: 8 }, // pc27b2: 8x MSAA (clamped to GPU max) -- hull silhouette shimmer
));
composer.addPass(new RenderPass(scene, camera));
// pc19: keep the pre-bloom HDR scene so hull pixels get the star-lit hull back (no teal bloom paint)
const preBloomSave = new SavePass(new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }));
composer.addPass(preBloomSave);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.070, // pcDustJwst8c strength — primary only
  0.014, // pcDustJwst8c radius — kill soft square mip plates
  0.97,  // pcDustJwst8c threshold — field Points stay out
);
if (bloomPass.bloomTintColors) { // pcDustJwst3c near-neutral mips
  const t2 = bloomPass.bloomTintColors[2], t3 = bloomPass.bloomTintColors[3], t4 = bloomPass.bloomTintColors[4];
  if (t2) { t2.r = 0.18; t2.g = 0.16; t2.b = 0.15; }
  if (t3) { t3.r = 0.02; t3.g = 0.015; t3.b = 0.015; }
  if (t4?.setScalar) t4.setScalar(0.0);
}
composer.addPass(bloomPass);
const bloomMetalKillPass = createBloomMetalKillPass();
composer.addPass(bloomMetalKillPass);
const flarePass = createLensFlarePass();
composer.addPass(flarePass);
composer.addPass(new OutputPass());
const grainPass = createGrainPass();
composer.addPass(grainPass);

/* ---------- Megastructure: procedural by default; GLB optional ---------- */
const loader = new GLTFLoader();
let megastructureRoot = null;
let procedural = null;
let useProcedural = true;

/* Kitbash UI state — seed drives structure + star look + nebula optics */
// UI shows geometric ids only (no poetic names) — "几何形状才是他们的语言"
const LAYOUT_LABELS = Object.fromEntries(LAYOUTS.map((id) => [id, id]));
const params0 = new URLSearchParams(window.location.search);
let uiGenre = GENRES[params0.get('genre')] ? params0.get('genre') : 'free';
let uiLayout = LAYOUTS.includes(params0.get('layout')) ? params0.get('layout') : null; // null = seed decides
let uiSeed = params0.get('seed') != null ? (Number(params0.get('seed')) >>> 0) : (Math.random() * 0xffffffff) >>> 0;
let partMode = (params0.get('parts') === 'tripo' || params0.get('tripo') === '1') ? 'tripo' : 'greybox';
const tripoBase = params0.get('tripoBase') || '/tripo/';
let tripoManifest = null;
let tripoManifestTried = false;
// Optional nebula override: ?nebula=oil|cool|warm|thin|dense — default is seed-driven (auto)
const nebulaParamRaw = (params0.get('nebula') || '').toLowerCase();
let uiNebulaOverride = NEBULA_LOOK_IDS.includes(nebulaParamRaw) ? nebulaParamRaw : null;
let uiNebulaLook = uiNebulaOverride || pickNebulaLook(uiSeed);
// Optional morph override: ?morph=filament|lobed|clumpy — default seed-driven VDB shape
const morphParamRaw = (params0.get('morph') || '').toLowerCase();
let uiMorphOverride = NEBULA_MORPH_IDS.includes(morphParamRaw) ? morphParamRaw : null;
let uiNebulaMorph = uiMorphOverride || pickNebulaMorph(uiSeed);
let uiStarLookId = pickStarLook(uiSeed);
let lastOpticsMeta = null;
let lastLayoutKind = null;
let lastKitCfg = null;
// Optional debug override ?palette=<id>; default seed-driven colour family
const paletteParamRaw = (params0.get('palette') || '').toLowerCase();
const uiPaletteOverride = NEBULA_PALETTES[paletteParamRaw] ? paletteParamRaw : null;
let uiNebulaPalette = uiPaletteOverride || 'oil';

/** Push multi-star centres (kitbash config) into the nebula → lobes + lights + dust. */
function syncNebulaLayout() {
  if (!nebula?.setLayout) return;
  nebula.setMorphOverride?.(uiMorphOverride);
  const stars = useProcedural ? (lastKitCfg?.stars || null) : null;
  nebula.setLayout(stars, uiSeed);
  uiNebulaMorph = nebula.getMorph?.() || uiNebulaMorph;
}

/** HUD baseline strengths — seed optics multiply these (no new sliders). */
let flareHudStrength = 0.6; // was 0.32 — flare was too faint to find
/**
 * Seed optics × star bias, floored: the raw product (≈0.2–0.75) was stacking
 * with a low HUD default and made the flare practically invisible.
 */
function flareMulEff(optics = lastOpticsMeta, look = currentStarLook) {
  const raw = (optics?.flareMul ?? 1) * (look?.flareBias ?? 1);
  return Math.min(1.15, Math.max(0.8, 0.7 + 0.5 * raw));
}
let grainHudStrength = 0.045;

/** Geometric gesture ids only, e.g. "mobiusBand + dropletVeil". */
function gestureSummary(cfg) {
  if (!cfg?.stars?.length) return '—';
  return cfg.stars.map((s) => s.gesture || '?').join(' + ');
}

function updateKitbashHint() {
  const hint = document.getElementById('model-hint');
  const readout = document.getElementById('gesture-readout');
  const cfg = procedural?.getConfig?.();
  const star = STAR_LOOKS[uiStarLookId] || currentStarLook;
  const nebLabel = `${uiNebulaLook}/${uiNebulaMorph}/${uiNebulaPalette}`;
  const lay = cfg ? (LAYOUT_LABELS[cfg.layout] || cfg.layout) : '—';
  if (readout) {
    const gest = cfg ? gestureSummary(cfg) : '—';
    const lang = cfg?.language || '';
    // e.g. "mobiusBand + dropletVeil · sun · oil/aurora · scatter · ribbon"
    readout.textContent = `${gest} · ${star.id} · ${nebLabel} · ${lay}${lang ? ' · ' + lang : ''}`;
  }
  if (!hint) return;
  if (!cfg) {
    hint.textContent = `seed ${uiSeed} · ${star.id} · ${nebLabel}${uiNebulaOverride ? ' (override)' : ''}`;
    return;
  }
  const parts = cfg.parts?.filter((p) => p.role !== 'primary').map((p) => p.id).filter((v, i, a) => a.indexOf(v) === i).join(', ') || '—';
  const br = cfg.bridges?.length ? ` · bridge ${[...new Set(cfg.bridges.map((b) => b.style))].join('/')}` : '';
  const mix = cfg.mix || '';
  const fx = window.__starFx;
  const fxTag = fx ? ' · fx flare' : '';
  const opt = lastOpticsMeta
    ? ` · HG${lastOpticsMeta.hgFwd?.toFixed?.(2) ?? ''} film${lastOpticsMeta.film?.toFixed?.(2) ?? ''}`
    : '';
  const slots = procedural?.getPartSlots?.() || [];
  const tripoTag = slots.length
    ? ` · parts: ${partMode} ${slots.filter((s) => s.loaded).length}/${slots.length} loaded`
    : (tripoManifest ? ` · parts: ${partMode}` : '');
  hint.textContent = `seed ${uiSeed} · ${uiGenre}${mix ? ' · ' + mix : ''}${br} · parts: ${parts}${tripoTag}${fxTag}${opt}`;
}

function statusLine() {
  const cfg = procedural?.getConfig?.();
  setStatus(`星云缠绕 · ${gestureSummary(cfg)} · ${uiStarLookId} · ${uiNebulaLook}/${uiNebulaMorph}/${uiNebulaPalette} · seed ${uiSeed}`, true);
}

function pushSeedUrl() {
  try {
    const u = new URL(window.location.href);
    u.searchParams.set('seed', String(uiSeed));
    if (uiNebulaOverride) u.searchParams.set('nebula', uiNebulaOverride);
    else u.searchParams.delete('nebula');
    if (partMode === 'tripo') u.searchParams.set('parts', 'tripo');
    else u.searchParams.delete('parts');
    history.replaceState(null, '', u);
  } catch (_) { /* ignore */ }
}

/* Companion stars (multi-star layouts): sprite copies at each extra star centre. */
const companions = [];
let companionMats = {
  halo: attachSoftStarDepth(new THREE.SpriteMaterial({
    map: starHalo.material.map, blending: THREE.AdditiveBlending, premultipliedAlpha: true, toneMapped: false,
    depthTest: false, depthWrite: false, transparent: true, opacity: 0.22,
  })),
  core: attachSoftStarDepth(new THREE.SpriteMaterial({
    map: starCore.material.map, blending: THREE.AdditiveBlending, premultipliedAlpha: true, toneMapped: false,
    depthTest: false, depthWrite: false, transparent: true, opacity: 1,
  })),
};
companionMats.halo.color.setScalar(0.8);
companionMats.core.color.setScalar(1.6);

function refreshCompanionMats() {
  const oldH = companionMats.halo;
  const oldC = companionMats.core;
  const hMap = starHalo.material?.map;
  const cMap = starCore.material?.map;
  companionMats = {
    halo: attachSoftStarDepth(new THREE.SpriteMaterial({
      map: hMap, blending: THREE.AdditiveBlending, premultipliedAlpha: true, toneMapped: false,
      depthTest: false, depthWrite: false, transparent: true,
      opacity: Math.min(0.35, (currentStarLook.haloOpacity || 0.5) * 0.45),
    })),
    core: attachSoftStarDepth(new THREE.SpriteMaterial({
      map: cMap, blending: THREE.AdditiveBlending, premultipliedAlpha: true, toneMapped: false,
      depthTest: false, depthWrite: false, transparent: true, opacity: 1,
    })),
  };
  companionMats.halo.color.setScalar(0.75);
  companionMats.core.color.setScalar(Math.min(1.35, Math.max(0.85, (currentStarLook.hdrCore || 2.2) * 0.42)));
  for (const c of companions) {
    c.halo.material = companionMats.halo;
    c.core.material = companionMats.core;
  }
  oldH?.dispose?.();
  oldC?.dispose?.();
}

function syncCompanions(cfg) {
  for (const c of companions) { scene.remove(c.halo); scene.remove(c.core); }
  companions.length = 0;
  if (!useProcedural || !cfg?.stars) return;
  const r0 = cfg.stars[0]?.radius || TARGET_RADIUS;
  cfg.stars.slice(1).forEach((st) => {
    const k = Math.max(0.22, (st.radius / r0) * 0.9);
    const halo = new THREE.Sprite(companionMats.halo);
    const core = new THREE.Sprite(companionMats.core);
    halo.position.fromArray(st.center); core.position.fromArray(st.center);
    core.renderOrder = 11; halo.renderOrder = 10;
    scene.add(halo); scene.add(core);
    companions.push({ halo, core, k });
  });
}

/* Companion flare: same six-spike as the primary, smaller and weaker.
   Primary JW10_LEN / JW10_AMP and updateLensFlare() are not touched.
   COMP_FLARE_LEN 0.42 = arm length vs primary. COMP_FLARE_AMP 0.30 = spike brightness vs primary. */
const COMP_FLARE_LEN = 0.42;
const COMP_FLARE_AMP = 0.30;
const _compNdc = new THREE.Vector3();
const _compCamDir = new THREE.Vector3();
const _compTo = new THREE.Vector3();
function syncCompanionFlares(camera, width, height) {
  const u = flarePass?.uniforms;
  if (!u?.uCompN) return;
  const stars = procedural?.getConfig?.()?.stars || [];
  // Multi freeze: 4–5 stars + full spike set locks kiosk — cap companion flares.
  const maxComp = stars.length >= 4 ? 1 : stars.length >= 3 ? 2 : 4;
  const ampScale = stars.length >= 4 ? 0.55 : stars.length >= 3 ? 0.75 : 1.0;
  let n = 0;
  camera.getWorldDirection(_compCamDir);
  for (let i = 1; i < stars.length && n < maxComp; i++) {
    const c = stars[i].center;
    _compTo.set(c[0], c[1], c[2]).sub(camera.position);
    const inFront = _compTo.dot(_compCamDir) > 0;
    _compNdc.set(c[0], c[1], c[2]).project(camera);
    const sx = _compNdc.x * 0.5 + 0.5;
    const sy = _compNdc.y * 0.5 + 0.5;
    u.uCompUv.value[n].set(sx, sy);
    const out = Math.max(Math.abs(_compNdc.x), Math.abs(_compNdc.y));
    u.uCompOn.value[n] = inFront ? THREE.MathUtils.clamp((1.05 - out) / 0.15, 0, 1) : 0;
    u.uCompLen.value[n] = COMP_FLARE_LEN * (stars.length >= 4 ? 0.75 : 1.0);
    u.uCompAmp.value[n] = COMP_FLARE_AMP * ampScale;
    u.uCompDepth.value[n] = THREE.MathUtils.clamp(_compNdc.z * 0.5 + 0.5, 0, 1);
    // Skip expensive LOS for capped companions on crowded scenes
    const cOcc = (stars.length >= 4) ? 1
      : (nebula?.starTransmittance ? nebula.starTransmittance(camera.position, i) : 1);
    u.uCompOcc.value[n] = cOcc;
    n++;
  }
  for (let i = n; i < 4; i++) u.uCompOn.value[i] = 0;
  u.uCompN.value = n;
  void width; void height;
}

/** Apply seeded star body look (sprites + point light + nebula star colour). */
function applyStarLook(id) {
  const look = STAR_LOOKS[id] || STAR_LOOKS.sun;
  uiStarLookId = look.id;
  currentStarLook = look;
  STAR_HALO_SCALE = look.haloScale;
  STAR_CORE_SCALE = look.coreScale;
  STAR_LIGHT_BASE = look.lightIntensity;
  rebuildSpriteMaterial(starHalo, look.haloStops, look.hdrHalo, look.haloOpacity);
  rebuildSpriteMaterial(starCore, look.coreStops, look.hdrCore, 1);
  starHalo.scale.setScalar(STAR_HALO_SCALE);
  starCore.scale.setScalar(STAR_CORE_SCALE);
  starLight.color.setHex(look.lightColor);
  starLight.intensity = STAR_LIGHT_BASE * MESH_STAR_LIGHT_SCALE;
  starLight.decay = look.lightDecay;
  const warmth = look.warmth;
  keyLight.color.setRGB(1.0, 0.88 - 0.25 * (1 - warmth), 0.62 + 0.3 * (1 - warmth));
  keyLight.intensity = 1.45;
  rimLight.color.setRGB(0.35 + 0.25 * (1 - warmth), 0.7, 0.85 + 0.15 * (1 - warmth));
  rimLight.intensity = 1.65; // pc11
  ambient.intensity = 0.55; // pc11b base
  if (nebula?.uniforms) {
    const [r, g, b] = look.nebulaColor;
    nebula.uniforms.uStarColor.value.setRGB(r, g, b);
    nebula.uniforms.uStarPower.value = look.starPower;
  }
  // flare tint follows star
  if (flarePass?.uniforms?.uTint) {
    // pcDustJwst3c: soft peach/white cast — keep bright, less chroma
    const pr = look.nebulaColor[0] * 0.22 + 0.78;
    const pg = look.nebulaColor[1] * 0.18 + 0.72;
    const pb = look.nebulaColor[2] * 0.16 + 0.68;
    flarePass.uniforms.uTint.value.setRGB(pr, pg, pb);
  }
  refreshCompanionMats();
  return look;
}

/**
 * Seed master: star look + nebula look/optics (+ postfx response).
 * forceNebula: optional override id; null → pickNebulaLook(seed).
 */
function applyCivLooks(seed = uiSeed, { forceNebula = uiNebulaOverride } = {}) {
  const star = applyStarLook(pickStarLook(seed));
  uiStarLookId = star.id;
  // seed FX: flare on/off + optional bipolar jets (coupled to star look)
  const fx = pickStarFx(seed, star);
  rebuildJets(fx, star);
  if (flarePass) {
    flarePass.enabled = flareEnabled; // flare always available; HUD toggle decides
  }
  window.__starFx = { jets: fx.jets, flare: fx.flare, axis: fx.axis.toArray() };
  let result = null;
  if (nebula?.setLookFromSeed) {
    nebula.setMorphOverride?.(uiMorphOverride);
    result = nebula.setLookFromSeed(seed, {
      forceLook: forceNebula,
      forcePalette: uiPaletteOverride,
      forceMorph: uiMorphOverride,
      starLook: star,
    });
    uiNebulaLook = result?.look?.id || forceNebula || pickNebulaLook(seed);
    uiNebulaMorph = result?.morph?.id || nebula.getMorph?.() || pickNebulaMorph(seed);
    uiNebulaPalette = result?.palette?.id || uiNebulaPalette;
    lastOpticsMeta = result?.optics || null;
  } else if (nebula?.setLook) {
    uiNebulaLook = forceNebula || pickNebulaLook(seed);
    result = nebula.setLook(uiNebulaLook, { seed, starLook: star });
    lastOpticsMeta = result?.optics || null;
  } else {
    uiNebulaLook = forceNebula || pickNebulaLook(seed);
  }
  // Postfx optical response (multiplies HUD sliders — no new UI)
  const optics = lastOpticsMeta || NEBULA_LOOKS[uiNebulaLook] || {};
  const flareMul = flareMulEff(optics, star);
  const grainMul = optics.grainMul ?? 1;
  if (flarePass?.uniforms) {
    flarePass.uniforms.uFlare.value = flareHudStrength * flareMul;
    if (!isPerf()) {
      flarePass.uniforms.uRays.value = 0; // Tyndall off
    }
  }
  if (grainPass?.uniforms) {
    grainPass.uniforms.uGrain.value = grainHudStrength * grainMul;
  }
  // Keep intensity HUD in sync with look default
  if (nebula && nebulaSlider && nebulaVal) {
    const v = nebula.uniforms.uIntensity.value;
    nebulaSlider.value = String(v);
    nebulaVal.textContent = Number(v).toFixed(2);
  }
  syncNebulaLookUi();
  updateKitbashHint();
  return { star, nebulaLook: uiNebulaLook, optics: lastOpticsMeta };
}

/* ---------- pc25h2: hero view (first view + archive telescope render) ---------- */
const heroState = { view: null, distance: 21.84, pendingT: false, userMoved: false, wait: 0 };
controls.addEventListener('start', () => { heroState.userMoved = true; });
function heroPrimaryStar() {
  const u = nebula?.uniforms;
  if (u?.uStarsPos?.value?.[0] && u?.uCenter?.value) return u.uStarsPos.value[0].clone().add(u.uCenter.value);
  return STAR_POS.clone();
}
function heroOccluders() {
  const out = [];
  const root = procedural?.group;
  if (root) root.traverse((o) => { if (o.isMesh && o.visible) out.push(o); });
  return out; // main hull + near-star rings (layer 5): nothing may cover the star in the hero view
}
function heroHullSamples(max = 1500) {
  const pts = []; const root = procedural?.group; if (!root) return pts;
  const meshes = []; root.traverse((o) => { if (o.isMesh && o.visible && !String(o.name).startsWith('orbit_')) meshes.push(o); });
  const M = new THREE.Matrix4(); const v = new THREE.Vector3();
  for (const o of meshes) {
    const pos = o.geometry?.attributes?.position; if (!pos) continue;
    const ni = o.isInstancedMesh ? o.count : 1;
    const per = Math.max(1, Math.floor(max / meshes.length / ni));
    const step = Math.max(1, Math.floor(pos.count / per));
    for (let j = 0; j < ni; j++) {
      if (o.isInstancedMesh) { o.getMatrixAt(j, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld);
      for (let i = 0; i < pos.count; i += step) pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(M).clone());
    }
  }
  return pts;
}
/** pc25h2: deterministic hero view for the current civ. Same seed + same build -> same view. Pure: reads the scene only. */
function getHeroView(opts = {}) {
  procedural?.updateOrbit?.(0); // canonical near-star ring pose (t=0): rings animate, the hero view must not
  procedural?.group?.updateMatrixWorld?.(true);
  const seed = (opts.seed ?? procedural?.getConfig?.()?.seed ?? uiSeed) >>> 0;
  const baked = nebula?.uniforms?.uBaked?.value > 0.5;
  const hullS = heroHullSamples();
  const hv = computeHeroView({
    THREE, seed,
    target: (opts.target || controls.target).clone(),
    star: opts.star || heroPrimaryStar(),
    distance: opts.distance ?? heroState.distance,
    fov: opts.fov ?? camera.fov,
    aspect: camera.aspect,
    occluders: heroOccluders(),
    transmittance: baked && nebula?.starTransmittance ? (p) => nebula.starTransmittance(p, 0) : null,
    starRadius: Math.max(0.2, (typeof STAR_CORE_SCALE === 'number' ? STAR_CORE_SCALE : 0.7) * 0.5),
    hullSamples: hullS,
    fit: (opts.fit ?? heroState.multiStar) ? { cov: 0.78, minDist: controls.minDistance + 4, clearance: 2.5 } : null, // pc26b
    contentPoints: heroContentPoints(hullS),
  });
  procedural?.updateOrbit?.(heroState.lastT || 0); // restore live ring pose
  procedural?.group?.updateMatrixWorld?.(true);
  return hv;
}
/** pc26b: content points for coverage fit: hull samples + every star sphere (6 points at its radius) */
function heroContentPoints(hull) {
  const pts = hull.slice(); const u = nebula?.uniforms; const n = u?.uStarCount?.value || 0;
  for (let k = 0; k < n; k++) {
    const c = u.uStarsPos.value[k].clone().add(u.uCenter.value); const r = Math.max(0.8, (u.uR?.value || 8) * (u.uStarsScale?.value?.[k] || 0.1) * 0.25);
    for (const d of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) pts.push(c.clone().add(new THREE.Vector3(...d).multiplyScalar(r)));
  }
  if (!n) pts.push(heroPrimaryStar());
  return pts;
}
/* pc26c2: measured base hue spread -> iridescence gain (once per build, after bake) */
const hueMeas = { pending: false, wait: 0, cv: null, gain: null, rt: null };
function measureBaseHueSpread() {
  const u = nebula?.uniforms; if (!u?.uPc26Gain) return null;
  const W = 192, H = 108;
  if (!hueMeas.rt) hueMeas.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: true });
  const keep = { h25: u.uPc25Hue.value, h26: u.uPc26Hue.value }; u.uPc25Hue.value = 0; u.uPc26Hue.value = 0;
  const prev = renderer.getRenderTarget(); const cc = new THREE.Color(); renderer.getClearColor(cc); const ca = renderer.getClearAlpha();
  renderer.setRenderTarget(hueMeas.rt); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true);
  renderer.render(scene, camera);
  const buf = new Float32Array(W * H * 4);
  // perf (studio-claim): own PBO + fence readback while the target is still bound — three's readRenderTargetPixels(Async)
  // first queries gl IMPLEMENTATION_COLOR_READ_TYPE (a synchronous GPU round trip that waits for the queued frame)
  const pending = window.__hueSync ? null : readFloatPixelsAsync(W, H, buf);
  renderer.setRenderTarget(prev); renderer.setClearColor(cc, ca);
  u.uPc25Hue.value = keep.h25; u.uPc26Hue.value = keep.h26;
  const ex = renderer.toneMappingExposure;
  // perf (studio-claim): non-blocking readback (fence + PBO); the gain lands a few frames later — sync path as fallback
  if (pending) {
    hueMeas.busy = true;
    pending.then(() => finishHueSpread(buf, W, H, ex)).catch(() => { renderer.readRenderTargetPixels(hueMeas.rt, 0, 0, W, H, buf); finishHueSpread(buf, W, H, ex); }).finally(() => { hueMeas.busy = false; });
    return null;
  }
  renderer.readRenderTargetPixels(hueMeas.rt, 0, 0, W, H, buf);
  return finishHueSpread(buf, W, H, ex);
}
/** RGBA/FLOAT readPixels of the bound float target into a PIXEL_PACK buffer; resolves once the GPU fence passed (no stall) */
function readFloatPixelsAsync(W, H, buf) {
  const gl = renderer.getContext();
  if (!gl.fenceSync) return null;
  const pbo = gl.createBuffer();
  gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pbo); gl.bufferData(gl.PIXEL_PACK_BUFFER, buf.byteLength, gl.STREAM_READ);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.FLOAT, 0);
  gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  return new Promise((resolve, reject) => {
    const done = (ok) => { gl.deleteSync(sync); if (ok) { gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, buf); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); } gl.deleteBuffer(pbo); ok ? resolve(buf) : reject(new Error('fence')); };
    const poll = () => { const s = gl.clientWaitSync(sync, 0, 0); if (s === gl.WAIT_FAILED) done(false); else if (s === gl.TIMEOUT_EXPIRED) setTimeout(poll, 8); else done(true); };
    setTimeout(poll, 8);
  });
}
function finishHueSpread(buf, W, H, ex) {
  const u = nebula?.uniforms; if (!u?.uPc26Gain) return null;
  let C = 0, S = 0, Wt = 0;
  for (let i = 0; i < W * H; i++) {
    const enc = (x) => Math.pow(Math.min(1, Math.max(0, x * ex)), 1 / 2.2);
    const r = enc(buf[i * 4]), g = enc(buf[i * 4 + 1]), b = enc(buf[i * 4 + 2]);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const sat = mx > 0 ? (mx - mn) / mx : 0;
    if (mx < 0.08 || sat < 0.15) continue; const d = mx - mn;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= Math.PI / 3;
    const w = sat * mx; C += w * Math.cos(h); S += w * Math.sin(h); Wt += w;
  }
  const cv = Wt > 0 ? 1 - Math.hypot(C, S) / Wt : 0;
  const gain = 1 - Math.min(1, Math.max(0, (cv - 0.05) / 0.25));
  u.uPc26Gain.value = gain; hueMeas.cv = cv; hueMeas.gain = gain;
  return { cv, gain };
}
function hueMeasTick() {
  if (!hueMeas.pending) return;
  if (!(nebula?.uniforms?.uBaked?.value > 0.5)) return;
  if (heroState.pendingT && !heroState.userMoved) return; // measure from the hero view when it is the live view
  if (hueMeas.wait-- > 0) return;
  hueMeas.pending = false;
  measureBaseHueSpread();
}
function heroTick() {
  if (!heroState.pendingT || heroState.userMoved) return;
  if (!(nebula?.uniforms?.uBaked?.value > 0.5)) return;
  if (heroState.wait-- > 0) return;
  heroState.pendingT = false;
  const hv = getHeroView();
  heroState.view = hv;
  camera.position.copy(hv.position);
  camera.lookAt(controls.target);
  controls.update?.();
}

/** Frame the whole civilization when the layout kind changes. */
function frameLayout(cfg, force = false) {
  if (!cfg) return;
  if (!force && cfg.layout === lastLayoutKind) return;
  lastLayoutKind = cfg.layout;
  let ext = TARGET_RADIUS * 1.4;
  for (const st of cfg.stars || []) {
    const c = st.center || [0, 0, 0];
    ext = Math.max(ext, Math.hypot(c[0] || 0, c[1] || 0, c[2] || 0) + (st.radius || 0) * 1.35);
  }
  const multiStar = (cfg.stars || []).length > 1;
  const dist = multiStar ? Math.max(22, ext * 1.9) : Math.max(20, ext * 1.95); // pc26b: multi was ext*2.35 (pc25h), max(32, ext*3.0) before
  // pc25h2: deterministic hero view (seed-driven candidates scored by star LOS: hull + near-star rings + gas T, and framing)
  heroState.distance = dist;
  heroState.multiStar = multiStar; // pc26b
  heroState.userMoved = false;
  const hv = getHeroView({ distance: dist });
  camera.position.copy(hv.position);
  camera.lookAt(controls.target);
  heroState.view = hv;
  hueMeas.pending = true; hueMeas.wait = 12; // pc26c2
  heroState.pendingT = true; heroState.wait = 8; // always re-score once the volume is baked + layout settled (deterministic final view)
  controls.update?.();
}

function onKitRebuild(cfg) {
  lastKitCfg = cfg || null;
  if (procedural) procedural._specMatsDirty = true;
  syncCompanions(cfg);
  syncNebulaLayout();
  frameLayout(cfg, true);
  updateKitbashHint();
}

function fitAndCenter(object, targetRadius = TARGET_RADIUS) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = (targetRadius * 2) / maxDim;
  object.position.sub(center);
  object.scale.setScalar(scale);
  const wrapper = new THREE.Group();
  wrapper.name = 'MegastructureRoot';
  wrapper.add(object);
  const box2 = new THREE.Box3().setFromObject(wrapper);
  const c2 = box2.getCenter(new THREE.Vector3());
  wrapper.position.sub(c2);
  return wrapper;
}

function disposeObject(obj) {
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        for (const key of Object.keys(m)) {
          const v = m[key];
          if (v && v.isTexture) v.dispose();
        }
        m.dispose();
      }
    }
  });
}

function clearMegastructure() {
  if (megastructureRoot) {
    scene.remove(megastructureRoot);
    disposeObject(megastructureRoot);
    megastructureRoot = null;
  }
  if (procedural) {
    scene.remove(procedural.group);
    procedural.dispose();
    procedural = null;
  }
}

async function ensureTripoManifest() {
  if (tripoManifestTried) return tripoManifest;
  tripoManifestTried = true;
  try {
    const base = tripoBase.endsWith('/') ? tripoBase : `${tripoBase}/`;
    const url = `${base}manifest.json`;
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) {
      console.warn('[tripo] manifest missing', url, res.status);
      const hint = document.getElementById('model-hint');
      if (hint && !tripoManifest) hint.dataset.tripoHint = 'Tripo manifest 404 — toggle disabled';
      return null;
    }
    tripoManifest = await res.json();
    return tripoManifest;
  } catch (err) {
    console.warn('[tripo] manifest fetch failed', err);
    return null;
  }
}

function syncTripoPartsUi() {
  const el = document.getElementById('tripo-parts');
  if (el) el.checked = partMode === 'tripo';
}

async function showProcedural() {
  clearMegastructure();
  useProcedural = true;
  if (partMode === 'tripo') await ensureTripoManifest(); // pcJwst18: greybox (default) never requests /tripo/manifest.json
  // perf (studio-claim): kit modules + volume meta in parallel with the glyph units, so the civ is built ONCE with its final
  // inputs (was: build without the kit in perf mode, then a full second build after the nebula load)
  const kitP = loadKitModulesAsync(); const metaP = volumeMeta();
  // GLYPHSEG: ?glyphseg=1 → glyph / companion paths tiled with segment units (loft fallback if they fail to load)
  if (params0.get('glyphseg') === '1' || params0.get('glyphseg') === 'lo') { if (params0.get('glyphsegbudget') || params0.get('glyphsegfull')) setGlyphSegBudget(+params0.get('glyphsegbudget'), +params0.get('glyphsegfull')); await loadGlyphSegments(); setGlyphSegments(true, { preferLo: params0.get('glyphseg') === 'lo', cheap: params0.get('quality') === 'perf' }); window.__glyphSegInfo = getGlyphSegmentsInfo; }
  const [, volMeta] = await Promise.all([kitP, metaP]);
  const perfEl = document.getElementById('perf-mode');
  if (perfEl && !nebula) perfEl.checked = !volMeta; // = loadNebula's usePerf (prebaked volume present → full)
  const perf = perfEl?.checked ?? false;
  procedural = createProceduralMegastructure({
    radius: TARGET_RADIUS,
    perfMode: perf,
    genre: uiGenre,
    layout: uiLayout,
    seed: uiSeed,
    style: params0.get('style') === 'hard' ? 'hard' : 'organic', // v5 organic flow by default; ?style=hard = v4 hard-surface
    partMode,
    tripo: { manifest: tripoManifest, base: tripoBase },
  });
  scene.add(procedural.group);
  precompileScene('procedural');
  procedural.onRebuild(onKitRebuild);
  procedural.onPartsLoaded?.(() => updateKitbashHint());
  onKitRebuild(procedural.getConfig());
  _firstBuildDone?.();
  syncTripoPartsUi();
  statusLine();
  syncChips();
  updateKitbashHint();
}

function syncChips() {
  document.querySelectorAll('[data-genre]').forEach((b) => b.classList.toggle('active', b.dataset.genre === uiGenre));
  document.querySelectorAll('[data-layout]').forEach((b) => b.classList.toggle('active', (b.dataset.layout || null) === (uiLayout || '')
    || (!uiLayout && b.dataset.layout === 'auto')));
}

async function loadModel(url) {
  _firstBuildDone?.(); // no procedural build on this path
  setStatus(`加载模型… ${url.split('/').pop()}`);
  clearMegastructure();
  useProcedural = false;
  syncCompanions(null);
  syncNebulaLayout();
  lastLayoutKind = null;
  try {
    const gltf = await loader.loadAsync(url);
    const model = gltf.scene;
    model.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = false;
      child.receiveShadow = false;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const out = mats.map((m) => {
        if (!m) return m;
        if (m.isMeshStandardMaterial) {
          m.color?.setHex?.(0x000000);
          m.metalness = 0.0; m.roughness = 1.0; m.emissive?.setHex?.(0);
          m.map = null; m.envMap = null; m.envMapIntensity = 0;
          m.side = THREE.FrontSide; m.toneMapped = false; return m;
        }
        const std = new THREE.MeshStandardMaterial({
          color: 0x000000,
          map: null,
          metalness: 0.0, roughness: 1.0, emissive: 0x000000,
          envMap: null, envMapIntensity: 0,
          side: THREE.FrontSide,
          depthWrite: true, depthTest: true,
          transparent: !!m.transparent, opacity: m.opacity ?? 1,
          toneMapped: false,
        });
        m.dispose?.();
        return std;
      });
      child.material = Array.isArray(child.material) ? out : out[0];
    });
    megastructureRoot = fitAndCenter(model, TARGET_RADIUS);
    scene.add(megastructureRoot);
    setStatus(`已加载: ${url.split('/').pop()}`, true);
    document.getElementById('model-hint').textContent =
      `当前: ${url.length > 60 ? url.slice(0, 57) + '…' : url}`;
  } catch (err) {
    console.error(err);
    setStatus(`加载失败，回退程序化: ${err.message || err}`);
    showProcedural();
  }
}

function resolveInitialModelUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('model');
}

/* ---------- HUD wiring ---------- */
document.getElementById('auto-rotate').addEventListener('change', (e) => {
  controls.autoRotate = e.target.checked;
});

const exposureSlider = document.getElementById('exposure');
const exposureVal = document.getElementById('exposure-val');
exposureSlider.addEventListener('input', () => {
  const v = parseFloat(exposureSlider.value);
  renderer.toneMappingExposure = v;
  exposureVal.textContent = v.toFixed(2);
});

const bloomToggle = document.getElementById('bloom-enabled');
const bloomSlider = document.getElementById('bloom');
const bloomVal = document.getElementById('bloom-val');

function syncBloomUi() {
  bloomEnabled = bloomToggle.checked;
  bloomPass.enabled = bloomEnabled;
  bloomPass.strength = parseFloat(bloomSlider.value);
  bloomVal.textContent = bloomPass.strength.toFixed(2);
  bloomSlider.disabled = !bloomEnabled;
}

bloomToggle.addEventListener('change', syncBloomUi);
bloomSlider.addEventListener('input', () => {
  bloomPass.strength = parseFloat(bloomSlider.value);
  bloomVal.textContent = bloomPass.strength.toFixed(2);
});
syncBloomUi();

// generic toggle + strength slider binding (optional HUD elements)
function bindFx(toggleId, sliderId, valId, onChange) {
  const tog = document.getElementById(toggleId);
  const sl = document.getElementById(sliderId);
  const val = document.getElementById(valId);
  const sync = () => {
    const on = tog ? tog.checked : true;
    const v = sl ? parseFloat(sl.value) : 1;
    if (sl) sl.disabled = !on;
    if (val) val.textContent = v.toFixed(2);
    onChange(on, v);
  };
  tog?.addEventListener('change', sync);
  sl?.addEventListener('input', sync);
  sync();
}
let flareEnabled = true;
let grainEnabled = true;
let flareStrength = 1.0;
const isPerf = () => document.getElementById('perf-mode')?.checked ?? false;
// screen-space god rays are the costly part of the flare pass -> off in Perf
const syncRays = () => {
  const mul = flareMulEff();
  flarePass.uniforms.uRays.value = 0; // Tyndall off
};
bindFx('flare-enabled', 'flare', 'flare-val', (on, v) => {
  flareEnabled = on;
  flarePass.enabled = on;
  flareStrength = v;
  flareHudStrength = v;
  const mul = flareMulEff();
  flarePass.uniforms.uFlare.value = v * mul;
  syncRays();
});
bindFx('grain-enabled', 'grain', 'grain-val', (on, v) => {
  grainEnabled = on;
  grainPass.enabled = on;
  grainHudStrength = v;
  const mul = lastOpticsMeta?.grainMul ?? 1;
  grainPass.uniforms.uGrain.value = v * mul;
});

const nebulaSlider = document.getElementById('nebula');
const nebulaVal = document.getElementById('nebula-val');
nebulaSlider.addEventListener('input', () => {
  const v = parseFloat(nebulaSlider.value);
  nebula?.setIntensity(v);
  nebulaVal.textContent = v.toFixed(2);
});

function syncNebulaLookUi() {
  document.querySelectorAll('#nebula-look-row [data-nebula]').forEach((b) => {
    const id = b.dataset.nebula;
    const active = id === 'auto'
      ? !uiNebulaOverride
      : (uiNebulaOverride === id);
    b.classList.toggle('active', active);
  });
  if (!nebula || !nebulaSlider || !nebulaVal) return;
  const v = nebula.uniforms.uIntensity.value;
  nebulaSlider.value = String(v);
  nebulaVal.textContent = Number(v).toFixed(2);
}

/** Manual chip override (thin). 'auto' clears override → seed-driven. */
function applyNebulaLook(id, { pushUrl = true } = {}) {
  if (id === 'auto') {
    uiNebulaOverride = null;
  } else if (NEBULA_LOOK_IDS.includes(id)) {
    uiNebulaOverride = id;
  } else {
    uiNebulaOverride = null;
  }
  applyCivLooks(uiSeed, { forceNebula: uiNebulaOverride });
  if (pushUrl) pushSeedUrl();
  statusLine();
}
document.getElementById('nebula-look-row')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-nebula]');
  if (!btn) return;
  applyNebulaLook(btn.dataset.nebula);
});

const perfModeToggle = document.getElementById('perf-mode');
/** pc28a: scene MSAA 8x (pc27b2), 4x in perf mode (three.js clamps to the GPU max). */
function syncComposerMsaa() {
  const want = perfModeToggle?.checked ? 2 : 4; // pcJwst11 perf: 8x->4x (8x HalfFloat cost ~5-9ms/frame @1080p)
  for (const rt of [composer.renderTarget1, composer.renderTarget2]) {
    if (rt && rt.samples !== want) { rt.samples = want; rt.dispose(); }
  }
}
syncComposerMsaa();
function applyPerfMode() {
  syncComposerMsaa(); // pc28a
  if (!nebula) return;
  const on = perfModeToggle.checked;
  nebula.setQuality(on);
  if (procedural) procedural.setPerfMode(on);
  syncRays();
}
perfModeToggle.addEventListener('change', applyPerfMode);

const tripoPartsToggle = document.getElementById('tripo-parts');
function applyTripoPartsMode() {
  partMode = tripoPartsToggle?.checked ? 'tripo' : 'greybox';
  if (partMode === 'tripo' && !tripoManifestTried && useProcedural) showProcedural(); // pcJwst18: first Tripo use -> fetch manifest + rebuild
  else if (procedural?.setPartMode) procedural.setPartMode(partMode);
  else if (useProcedural) showProcedural();
  pushSeedUrl();
  updateKitbashHint();
}
if (tripoPartsToggle) {
  tripoPartsToggle.checked = partMode === 'tripo';
  tripoPartsToggle.addEventListener('change', applyTripoPartsMode);
}
window.addEventListener('keydown', (e) => {
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
  if (e.key === 't' || e.key === 'T') {
    if (!tripoPartsToggle) return;
    tripoPartsToggle.checked = !tripoPartsToggle.checked;
    applyTripoPartsMode();
  }
});

document.getElementById('use-procedural')?.addEventListener('click', () => {
  showProcedural();
});

// Optional genre bias (demoted, collapsed by default) — never locks the shape.
document.getElementById('genre-row')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-genre]');
  if (!btn) return;
  uiGenre = btn.dataset.genre;
  syncChips();
  if (useProcedural && procedural?.setGenre) { procedural.setGenre(uiGenre); statusLine(); } else showProcedural();
});

// Optional layout force: auto (seed decides single vs multi-star) or a graph kind.
document.getElementById('layout-row')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-layout]');
  if (!btn) return;
  uiLayout = btn.dataset.layout === 'auto' ? null : btn.dataset.layout;
  syncChips();
  if (useProcedural && procedural?.setLayout) { procedural.setLayout(uiLayout); statusLine(); } else showProcedural();
});

document.getElementById('reroll-kitbash')?.addEventListener('click', () => {
  uiSeed = (Math.random() * 0xffffffff) >>> 0;
  uiNebulaOverride = null; // diversity path: seed rolls nebula+optics too
  if (useProcedural && procedural?.reroll) {
    procedural.reroll(uiSeed);
  } else {
    showProcedural();
  }
  applyCivLooks(uiSeed, { forceNebula: null });
  pushSeedUrl();
  statusLine();
});

const fileInput = document.getElementById('model-file');
document.getElementById('pick-model').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  loadModel(url);
});

let dragDepth = 0;
window.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragDepth++;
  dropZone.classList.remove('hidden');
});
window.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) dropZone.classList.add('hidden');
});
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  dropZone.classList.add('hidden');
  const file = e.dataTransfer?.files?.[0];
  if (!file) return;
  if (!/\.(glb|gltf)$/i.test(file.name) && !file.type.includes('gltf')) {
    setStatus('请拖入 .glb / .gltf 文件');
    return;
  }
  const url = URL.createObjectURL(file);
  loadModel(url);
});

/* ---------- Resize ---------- */
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
  renderer.getDrawingBufferSize(_buf);
  grainPass.uniforms.uRes.value.copy(_buf);
}
const _buf = new THREE.Vector2();
window.addEventListener('resize', onResize);
onResize();

/* ---------- Performance HUD ---------- */
let frames = 0;
let lastPerf = performance.now();
let fpsSamples = [];
let avgLogged = false;
let lastTris = 0;
let lastDraws = 0;
const clock = new THREE.Clock();

function updatePerfHud(now) {
  frames++;
  const elapsed = now - lastPerf;
  if (elapsed >= 500) {
    const fps = (frames * 1000) / elapsed;
    frames = 0;
    lastPerf = now;
    fpsEl.textContent = fps.toFixed(1);
    trisEl.textContent = lastTris.toLocaleString();
    drawsEl.textContent = String(lastDraws);
    if (performance.memory) {
      heapEl.textContent = `${(performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1)} MB`;
    } else {
      heapEl.textContent = 'n/a';
    }
    if (!avgLogged) {
      fpsSamples.push(fps);
      if (now >= 5000) {
        const avg = fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length;
        avgFpsEl.textContent = avg.toFixed(1);
        console.log(
          `[nebula-tripo-demo] Average FPS after 5s idle orbit: ${avg.toFixed(2)} ` +
            `(${fpsSamples.length} samples, tris=${lastTris}, draws=${lastDraws}, ` +
            `bloom=${bloomEnabled}, flare=${flareEnabled}, grain=${grainEnabled}, perfMode=${perfModeToggle.checked}, procedural=${useProcedural})`,
        );
        avgLogged = true;
      } else {
        avgFpsEl.textContent = '…';
      }
    }
  }
}

/* ---------- pc19: star-lit hull uniforms ---------- */
let _hullRimMats = [];
let _hullRimAge = 999;
const _rimTint = new THREE.Color();
function syncHullStarLight() {
  if (++_hullRimAge > 30) {
    _hullRimAge = 0;
    const set = new Set();
    (procedural?.group || megastructureRoot)?.traverse?.((o) => {
      const sr = o.material?.userData?.starRim;
      if (sr) set.add(sr);
    });
    _hullRimMats = [...set];
  }
  // star colour, half-desaturated → grey hull that still reads warm/cool per star
  _rimTint.copy(starLight.color).lerp(new THREE.Color(1, 1, 1), 0.55);
  const dust = Math.max(0.35, Math.min(1, (typeof starOcc === 'number' ? starOcc : 1)));
  for (const sr of _hullRimMats) {
    sr.uStarPos.value.copy(STAR_POS);
    sr.uRimCol.value.copy(_rimTint);
    sr.uRimStr.value = dust; // dens in front of the star dims the hull light (never to 0)
  }
}

/* ---------- Render loop ---------- */
let starOcc = 1;
let _losRaw = 1; // pc25a raw CPU star-LOS T
let _losPrevNow = 0;
let structOcc = 1; // HUD/debug only — metal gate is depth soft-fade (sprites + flare)
let _animFrame = 0;
// CPU multi-ray structureStarOcclusion REMOVED (intersectObject was the FPS killer).
// Soft-depth sprites + LensFlare depth disc already occlude per-pixel.

const perfHud = params0.get('perf') === '1' ? installPerfHud({ getInfo: () => ({ calls: lastDraws, triangles: lastTris }), getExtra: () => ({ hidden: !!window.__civHidden, skipped: _hiddenSkips }) }) : null;
// studio-claim perf: a kiosk page that is loaded but NOT on screen (warm preload / held behind a map flight; the studio sets
// window.__civHidden) keeps its loop alive (bake, hero view, hue measure, readiness) but draws only 1 frame in HIDDEN_EVERY
// plus every frame where something changed (build, bake done, hero view) — so programs are compiled before it is shown.
const HIDDEN_EVERY = 15;
let _hiddenSkips = 0; let _hidN = 0; let _hidSig = '';
// studio-claim perf: shader compile off the main thread. Where the GPU driver exposes KHR_parallel_shader_compile (Chrome/ANGLE
// on Windows), new scene materials are compiled with renderer.compileAsync and the scene is not drawn until they are linked —
// the first draw then never blocks the (shared studio) main thread on a compile. No extension (SwiftShader) → no gate.
let _compileGate = 0; let _compileGateUntil = 0; window.__precompile = [];
function precompileScene(tag) {
  if (params0.get('precompile') === '0' || !renderer.extensions.has('KHR_parallel_shader_compile')) return;
  _compileGate++; _compileGateUntil = performance.now() + 4000; const t0 = performance.now();
  renderer.compileAsync(scene, camera).catch(() => {}).finally(() => { _compileGate = Math.max(0, _compileGate - 1); window.__precompile.push([tag, Math.round(performance.now() - t0)]); });
}
function hiddenSkipFrame() {
  if (_compileGate > 0 && performance.now() < _compileGateUntil) { _hiddenSkips++; return true; }
  if (!window.__civHidden) { _hidN = 0; return false; }
  const sig = `${procedural?.group?.children?.length ?? 0}|${nebula?.uniforms?.uBaked?.value ?? -1}|${heroState.pendingT}|${camera.position.x.toFixed(3)}`;
  if (sig !== _hidSig) { _hidSig = sig; _hidN = 0; }
  if (_hidN++ % HIDDEN_EVERY === 0) return false;
  _hiddenSkips++; return true;
}
function animate() {
  requestAnimationFrame(animate);
  perfHud?.frameStart();
  const t = clock.getElapsedTime();
  const now = performance.now();
  if (hiddenSkipFrame()) {
    procedural?.updateOrbit?.(t, camera); heroState.lastT = t;
    heroTick(); hueMeasTick(); // timers keep counting while hidden (deterministic hero view after the bake)
    controls.update();
    perfHud?.frameEnd();
    return;
  }
  renderer.info.reset();

  nebula?.update(t, camera);
  procedural?.updateOrbit?.(t, camera);
  heroState.lastT = t;
  heroTick(); // pc25h2
  hueMeasTick(); // pc26c2

  _animFrame++;
  const multi = (procedural?.getConfig?.()?.stars?.length || 1) > 1;
  const pulse = 1.0 + 0.036 * Math.sin(t * 1.7); // pc23g: star sprite pulse amp -55% (was 0.08)
  // Cheap dens OD (CPU taps + half-res mask). Metal = depth soft-fade.
  if (!multi || (_animFrame % 4) === 0) {
    _losRaw = nebula?.starTransmittance ? nebula.starTransmittance(camera.position, 0) : 1;
  }
  {
    // pc25a: frame-rate independent exp smoothing of star-LOS T (crossing a dens edge eases, never steps)
    let dtS = (now - _losPrevNow) / 1000; _losPrevNow = now;
    if (!(dtS > 0)) dtS = 1 / 60; // frozen clock (QA) / first frame
    dtS = Math.min(dtS, 0.1);
    const tau = (typeof window.__pc25LosTau === 'number') ? window.__pc25LosTau : 0.32;
    const a = tau > 0 ? 1 - Math.exp(-dtS / tau) : 1;
    starOcc += (_losRaw - starOcc) * a;
    globalThis.__pc25LosT = starOcc;
  }
  structOcc = 1;
  const occ = starOcc;
  const hdrCore = 2.4 * (1 - Math.exp(-(currentStarLook.hdrCore || 2.0) / 2.0));
  const hdrHalo = 1.15 * (1 - Math.exp(-(currentStarLook.hdrHalo || 0.95) / 1.0));
  // LOS-aware dens gate — NEVER densHi global kill (pc8 densForce=0.04 made glow 全没了).
  // Attenuate only when CPU OD / volOcc says dens sits in front of the star disc.
  const densScale = nebula?.uniforms?.uDensScale?.value || 1;
  const densHi = densScale > 1.6;
  const losT = starOcc; // pc25a: smoothed T (getVolOccScalar is the same raw CPU T, already merged)
  const dustGate = Math.max(0, Math.min(1, losT));
  // Soft gamma: densHi steeper only along true LOS OD — open cavity keeps core+halo.
  // pc11b: gentler dens crush — keep soft pin/halo; densHi still attenuates but not to void
  const glowGate = Math.pow(Math.max(dustGate, densHi ? 0.14 : 0.20), densHi ? 0.62 : 0.34); // pc12c dens pin
  if (nebula?.uniforms?.uStructGlow) nebula.uniforms.uStructGlow.value = glowGate;
  if (nebula?.uniforms?.uStarVis) nebula.uniforms.uStarVis.value = dustGate; // pc19e
  // pc24d: only the densest gas (front fully hides the megastructure) occludes flare / sprite / bloom.
  // Thin + medium gas leaves them at full strength. Volume uniforms above keep the old gate.
  const fLo = flarePass?.uniforms?.uFlareTLo?.value ?? 0.04;
  const fHi = flarePass?.uniforms?.uFlareTHi?.value ?? 0.12;
  const fx = Math.min(1, Math.max(0, (losT - fLo) / Math.max(fHi - fLo, 1e-4)));
  const denseGate = fx * fx * (3 - 2 * fx);
  const gMin = Math.pow(densHi ? 0.14 : 0.20, densHi ? 0.62 : 0.34); // old dens floor (pin never vanishes)
  const glowGateF = gMin + (1 - gMin) * denseGate;
  const spriteMul = glowGateF;
  const metalGate = 1;
  starCore.material.color.setScalar(hdrCore * Math.max(0.18, spriteMul)); // pc11b pin floor
  starHalo.material.color.setScalar(hdrHalo * Math.max(0.22, spriteMul) * 1.35); // pc12 wide soft halo
  // pc10b open-LOS: stronger halo when dustGate≈1; dens still crushes (anti 雷霆大光球)
  const openBoost = 1.28 + 1.05 * glowGateF; // pc12 / pc24d
  starHalo.material.opacity = Math.min(0.95, (currentStarLook.haloOpacity || 0.28) * openBoost * Math.max(0.28, spriteMul));
  starCore.visible = spriteMul > 0.004;
  starHalo.visible = spriteMul > 0.012 && starHalo.material.opacity > 0.006;
  if (flarePass?.uniforms?.uOcclusion) {
    flarePass.uniforms.uOcclusion.value = losT; // pc24d: raw star-LOS T; shader applies dense-only gate
    flarePass.uniforms.uStructOcc.value = 1.0;
  }
  // Tyndall / god-rays OFF (user try-without). Keep flare discs; no shafts.
  if (flarePass?.uniforms) {
    flarePass.uniforms.uRays.value = 0;
    if (isPerf() && flarePass.uniforms.uDirt) flarePass.uniforms.uDirt.value = 0;
    if (multi) {
      if (flarePass.uniforms.uDirt) flarePass.uniforms.uDirt.value = Math.min(flarePass.uniforms.uDirt.value, 0.25);
      if (flarePass.uniforms.uFlare) {
        flarePass.uniforms.uFlare.value = Math.min(flarePass.uniforms.uFlare.value, flareHudStrength * 0.75);
      }
    }
  }
  if (bloomEnabled) {
    const bMul = multi ? 0.28 : 1.0;
    // pc10: open-LOS bloom presence up; dens-gated crush retained (no densHi hard kill).
    bloomPass.strength = parseFloat(bloomSlider.value) * (0.12 + 0.40 * glowGate) * bMul; // pcDustJwst8c
    if (bloomPass.threshold != null) bloomPass.threshold = 0.992 - 0.010 * glowGate; // pcDustJwst8c: only primary HDR
    if (bloomPass.radius != null) bloomPass.radius = (multi ? 0.003 : 0.005) + 0.002 * glowGate; // pcDustJwst8c
  }
  // Multi: grain off every other frame? cheaper: just lower grain
  if (grainPass?.uniforms && multi) {
    grainPass.uniforms.uGrain.value = Math.min(grainPass.uniforms.uGrain.value, grainHudStrength * 0.35);
  }
  starCore.scale.setScalar(STAR_CORE_SCALE * pulse);
  // pc10b Anti-雷霆大光球: open-LOS halo ~0.78–1.32; dens still shrinks. No giant thunder plate.
  const haloS = Math.min(Math.max(STAR_HALO_SCALE * (0.42 + 0.16 * glowGateF), 0.42), 0.75); // pcDustJwst4 compact halo
  starHalo.scale.setScalar(haloS * 0.78 * (1.0 + 0.004 * Math.sin(t * 1.7))); // pcJwst10: tighter halo so spikes read
  // pc10d: LOS light gate + mild densHi dim only (no global densLightMul crush)
  const densHiMul = densHi ? 0.97 : 1.0; // pc12
  // pc13: dens gates mesh light again — dens in front darkens metal
  const lightGate = Math.max(0.08, (0.20 + 0.50 * Math.max(dustGate, 0.05)) * densHiMul); // pc13b
  starLight.intensity = STAR_LIGHT_BASE * MESH_STAR_LIGHT_SCALE * pulse * lightGate;
  ambient.intensity = (0.18 + 0.22 * Math.max(dustGate, 0.15)) * densHiMul; // pc12 dark fill
  if (!multi || (_animFrame % 2) === 0) {
    for (const c of companions) {
      c.core.scale.setScalar(STAR_CORE_SCALE * c.k * pulse);
      c.halo.scale.setScalar(STAR_HALO_SCALE * c.k * (1.0 + 0.03 * Math.sin(t * 1.7 + 1)));
      // companions share soft primary gate; softDepth handles silhouette
      if (c.core.material) c.core.material.opacity = spriteMul;
      if (c.halo.material) {
        c.halo.material.opacity = Math.min(0.40, (currentStarLook.haloOpacity || 0.5) * 0.52) * Math.max(0.06, spriteMul);
      }
      c.core.visible = spriteMul > 0.015;
      c.halo.visible = spriteMul > 0.06;
    }
  }
  if (!JETS_ENABLED) jetGroup.visible = false;
  if (jetGroup.visible) {
    const jPulse = 0.88 + 0.12 * Math.sin(t * 2.1);
    const op = jPulse * (0.5 + 0.45 * occ);
    for (const mat of jetGroup.userData.mats || []) {
      mat.opacity = (mat._baseOpacity ?? 0.85) * op;
    }
  }

  controls.update();

  // Half-res dens/α proxy + depth prepass BEFORE soft-star sprites / flare.
  nebula?.ensureVolOccMask?.(renderer, camera);
  nebula?.ensureDepth?.(renderer, scene, camera);
  syncStarSoftDepth();
  if (bloomEnabled || flareEnabled || grainEnabled) {
    renderer.getDrawingBufferSize(_buf);
    const depthTexFrame = nebula?.getDepthTexture?.() || null;
    updateBloomMetalKill(bloomMetalKillPass, depthTexFrame, preBloomSave.renderTarget.texture);
    bloomMetalKillPass.enabled = bloomEnabled;
    preBloomSave.enabled = bloomEnabled;
    syncHullStarLight();
    updateLensFlare(flarePass, camera, STAR_POS, _buf.x, _buf.y, {
      depthTex: depthTexFrame,
      volOccTex: nebula?.getVolOccMask?.() || null,
      hullDepthTex: nebula?.getHullDepthTexture?.() || null, // pc25f
      volOccScalar: starOcc, // pc25a smoothed
      coreRadius: STAR_CORE_SCALE * 0.5,
    });
    syncCompanionFlares(camera, _buf.x, _buf.y);
    grainPass.uniforms.uTime.value = t % 1000; // pcJwst16: wrap (float32 hash precision on long runs)
    composer.render();
  } else {
    renderer.render(scene, camera);
  }

  lastTris = renderer.info.render.triangles;
  lastDraws = renderer.info.render.calls;
  updatePerfHud(now);
  perfHud?.frameEnd();
}

/* ---------- Boot ---------- */
setStatus('初始化…');
applyStarLook(uiStarLookId); // star visible before volume loads
pushSeedUrl();
const modelParam = resolveInitialModelUrl();
try {
  if (modelParam) {
    loadModel(modelParam).catch((err) => {
      console.error(err);
      try { showProcedural(); } catch (e2) { console.error(e2); }
    });
  } else {
    showProcedural();
  }
} catch (err) {
  console.error(err);
  setStatus(`巨构创建失败: ${err.message || err}`);
}
animate();
// Debug hook for screenshot scripts (read-only use: camera framing)
// pcJwst16: WebGL context loss -> allow restore, then reload the page (same URL) to rebuild every GPU resource
renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); console.warn('[nebula] WebGL context lost'); window.__ctxLost = (window.__ctxLost || 0) + 1; }, false);
renderer.domElement.addEventListener('webglcontextrestored', () => { console.warn('[nebula] WebGL context restored -> reload'); window.location.reload(); }, false);
window.__nebulaDemo = { camera, controls, scene, starHalo, starCore, jetGroup, bloomPass, bloomMetalKillPass, flarePass, renderer, composer, starPos: STAR_POS, getStarOcc: () => starOcc, getStructOcc: () => structOcc, getConfig: () => procedural?.getConfig?.(), getHeroView: (o) => getHeroView(o), getHeroMeta: () => heroState.view?.meta || null, getHueMeas: () => ({ cv: hueMeas.cv, gain: hueMeas.gain }), measureBaseHueSpread: () => measureBaseHueSpread(), getNebula: () => nebula, getStarFx: () => window.__starFx, getPartSlots: () => procedural?.getPartSlots?.() || [], getPartMode: () => procedural?.getPartMode?.() || partMode, setPartMode: (m) => { partMode = m === 'tripo' ? 'tripo' : 'greybox'; if (partMode === 'tripo' && !tripoManifestTried && useProcedural) showProcedural(); else procedural?.setPartMode?.(partMode); syncTripoPartsUi(); pushSeedUrl(); updateKitbashHint(); return partMode; }, getProcedural: () => procedural };
// Defer volume load to next frames so the cage paints immediately
requestAnimationFrame(() => {
  setTimeout(() => {
    loadNebula()
      .then(() => {
        if (nebula) nebula.uniforms.uStarPos.value.copy(STAR_POS);
        /* pc13 starRim sync */
        if (procedural?.group) {
          procedural.group.traverse((o) => {
            const sr = o.material?.userData?.starRim;
            if (sr?.uStarPos) sr.uStarPos.value.copy(STAR_POS);
          });
        }
        applyPerfMode();
        statusLine();
      })
      .catch((err) => {
        console.error(err);
        setStatus(`星云加载失败: ${err.message || err}`);
      });
  }, 0);
});
