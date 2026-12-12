// @ts-nocheck — extracted verbatim from 猪's pc29q-jwst16 src/main.js lines 181-332 (STAR_LOOKS … pickStarFx).
import * as THREE from 'three';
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

export { STAR_LOOKS, STAR_LOOK_IDS, pickStarLook, pickStarFx, mulberry32, hashStr, STAR_POS };
