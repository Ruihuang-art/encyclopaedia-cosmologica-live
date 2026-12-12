/**
 * Stellar-civilization megastructure kitbash  (v6 · "form temper + cross-domain")
 * ---------------------------------------------------------------------------
 * Design brief: Syd Mead streamlines × Ma Yansong / MAD flowing architecture
 * (+ Hadid, Calatrava, Neri Oxman) PLUS cross-domain form grammars:
 * biology (radiolaria / coral / nautilus / trabeculae), aerospace (Berkey,
 * ISS truss, heat-shield tiles), geology (hoodoos / basalt / canyon ridges),
 * ship-hull loft sections, origami crease bands, PCB-trace line density.
 * Form > wallpaper: each seed carries a quiet FORM TEMPER (internal —
 * no UI role tags) + one ASYMMETRIC DOMINANT STATEMENT (one side/mass
 * owns the silhouette). Emotion emerges from mass / openness / asymmetry,
 * never from bolted-on narrative labels. Suppress tiled patterns and
 * near-duplicate sibling parts. Quality of silhouette > part count.
 * Megastructures read GROWN, not bolted. NOT props / HUD / reticles / hats /
 * greeble / lightning-bamboo / brick slabs / skirt-ribbon fabric / neon.
 *
 * Grammar (in order of authority):
 *  1. PRIMARY GESTURE — one per star, picked BY SEED from a free pool
 *     (GESTURES). v5 pool: layered shells (lotusShell id), coral delta, droplet veil, nautilus
 *     shell, ridge canyon (ex-drape; geology/MAD ridges — NO fabric skirt), nested shells + saddle band,
 *     mountain shell, accretion ribbon, broken ribbon, crossed bands, spiral
 *     well-arm, cleft lantern (ex-hyperboloid — open arcs, NOT coaxial barrel),
 *     Möbius band, eccentric orbit. HARD BAN: coaxial parallel twin rings +
 *     vertical panel walls enclosing a glowing tube (sleeve / barrel silhouette).
 *     Prefer open arcs, broken rings, offset / asymmetric shells, lateral sprawl.
 *  2. SECONDARY STRUCTURE (PARTS) — TWO accessory languages that CAN combine
 *     in one civ when coordinated (shared φ thickness, shared Fibonacci
 *     rhythm, shared scale ladder, complementary roles — soft primary + hard
 *     modular armor, or hard frame + soft skin). Never random clash.
 *       soft  Organic sweep (Ma Yansong / Zaha) as BASE + John Berkey layered
 *             hierarchy + ridge shells / UV rib-panels / origami creases /
 *             PCB traces. Dense non-tiled detail; asymmetric dominant lobe.
 *             Silhouette + story first (quality > quantity). 点线面: surfaces
 *             carry mass, lines sparse accent, points (pods) only at hubs.
 *       hard  Halo / Tron / Star Wars — angular armor, hard bevels,
 *             Forerunner panels, light-cycle rails, destroyer plate language
 *             (hard-surface kit / style=hard path). No lights-as-props, no
 *             neon sticks, no bamboo spines, no reticles-as-props.
 *  3. CIVILIZATION LAYOUT (layout-FIRST) — seed → constellation GRAPH
 *     (nodes: center/radius/role; edges: span type) THEN per-star gestures
 *     THEN bridge MEMBERS built along edges from sockets. Layouts: single /
 *     binary / triangle / hub / kite / chain / arc / cross / scatter / vee /
 *     ladder / twinHub. Bridges = smooth fused arches / twisted bands /
 *     truss webs / soft skins (never thin bolted sticks; continuous sweeps
 *     into sockets). Soft+hard modular rules unchanged.
 *  4. ONE MODULE LANGUAGE PER CIVILIZATION (ribbon / deck / blade) × mix mode
 *     — one section family, one φ thickness ladder, one Fibonacci rhythm.
 *     Mix modes coordinate soft+hard PARTS (complementary roles). Gestures
 *     vary; language + φ ladder never do → coordinated random.
 *  5. ARCHITECTURE — GesturePath × section × Fibonacci rhythm. Hard PARTS
 *     (and mix modes that harden the primary) use hard-surface sweep.
 *  6. CROP-CIRCLE MATH AS LAYOUT — per-seed {motif, fold, az0}: petal / gore /
 *     root counts = fold, φ scale progression for tiers / generations / nests.
 *  7. EMISSION — DISABLED (EMISSION_ENABLED = false): shape language first.
 *  8. FORM TEMPER — quiet per-civ mass / openness / asymmetry tilt
 *     (internal ids only; no Chinese/mood labels in UI). Mild gesture
 *     preference; silhouette carries the emotion.
 *  9. TRIPO CLAY CATALOG — deformable base components (hullPlate / ribPanel /
 *     softShell / bridgeMember) in src/tripo-components.js; warp along layout
 *     edges via deformCatalogComponent. Does not replace buildBridge.
 */

import * as THREE from 'three';
import { planGlyphLayout, planRitualBridge, pickGlyphKind, isGlyphGesture, GLYPH_KINDS, planCompanionForm, COMPANION_FORMS } from './sacred-glyph.js'; // pc29d
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js'; // pcJwst14: Draco-compressed Tripo GLBs
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
let _gltfLoader14 = null;
/** pcJwst14: shared GLTFLoader with Draco (decoder files in /draco/) + meshopt support */
function makeGltfLoader() {
  if (_gltfLoader14) return _gltfLoader14;
  const draco = new DRACOLoader();
  draco.setDecoderPath((typeof globalThis !== 'undefined' && globalThis.__dracoPath) || '/draco/');
  _gltfLoader14 = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);
  return _gltfLoader14;
}
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  COMPONENT_CATALOG,
  COMPONENT_IDS,
  buildClayComponent,
  componentForSpan,
  componentForArmor,
  catalogMeta,
} from './tripo-components.js';
import { glowAssets, perimV, GLOW_VS, GLOW_VS_BODY, GLOW_FS, GLOW_FS_FAR } from './emissive-v5.js';

/** v01 span of the lit face (|perim| within the existing 1.35·hw gate). Hubs fit inside this, not the whole section. */
function faceSpan(aSec, aTile, n) {
  let fv0 = 1e9, fv1 = -1e9, c = 0;
  for (let i = 0; i < n; i++) {
    const per = aSec[i * 4];
    const hw = aSec[i * 4 + 2];
    const v01 = aTile[i * 2 + 1];
    if (hw > 1e-6 && Math.abs(per) <= hw * 1.35 + 1e-5) {
      c++; if (v01 < fv0) fv0 = v01; if (v01 > fv1) fv1 = v01;
    }
  }
  if (c < 3 || !(fv1 > fv0)) return [0, 0];
  return [fv0, fv1];
}

/** v5 city emissive (studio-claim preview). ?glow=0 turns it off for the frame-time A/B. Do not enable on master. */
const _glowOff = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('glow') === '0';
export const EMISSION_ENABLED = !_glowOff;

const PHI = (1 + Math.sqrt(5)) / 2;
const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // 137.5°
const V3 = THREE.Vector3;

/* ===================== RNG ===================== */

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const rr = (rnd, a, b) => a + (b - a) * rnd();
const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Blade taper: 1 in the middle, eases to `tip` over `len` of each end. */
function taper(t, len = 0.12, tip = 0.06) {
  const e = Math.min(t, 1 - t) / len;
  if (e >= 1) return 1;
  const k = e * e * (3 - 2 * e);
  return tip + (1 - tip) * Math.sqrt(k);
}

/** One-sided taper (root → tip), used by cantilevered ribs / spines. */
function rootTaper(t, tip = 0.12) {
  return tip + (1 - tip) * Math.pow(1 - t, 0.85);
}

/* ===================== Frames ===================== */

function tangentBasis(n) {
  const ref = Math.abs(n.y) > 0.92 ? new V3(1, 0, 0) : new V3(0, 1, 0);
  const t1 = new V3().crossVectors(ref, n).normalize();
  const t2 = new V3().crossVectors(t1, n).normalize();
  return { t1, t2 };
}

function frameFrom(tiltX, yaw, rollZ = 0) {
  return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tiltX, yaw, rollZ, 'YXZ'));
}

function anyPerp(d) {
  const a = Math.abs(d.x) < 0.6 ? new V3(1, 0, 0) : Math.abs(d.y) < 0.6 ? new V3(0, 1, 0) : new V3(0, 0, 1);
  return a.sub(d.clone().multiplyScalar(a.dot(d))).normalize();
}

/* ===================== Geometry kernel ===================== */

function mergeGeometries(geos) {
  if (!geos.length) return new THREE.BufferGeometry();
  let totalVerts = 0; let totalIdx = 0;
  for (const g of geos) { totalVerts += g.attributes.position.count; totalIdx += g.index ? g.index.count : g.attributes.position.count; }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  // perf (studio-claim): typed index (was a JS array + push: ~1.5M pushes per civ); same values, same Uint16/Uint32 choice as setIndex(array)
  const indices = new Uint32Array(totalIdx); let k = 0; let maxI = 0;
  let vOffset = 0;
  for (const g of geos) {
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    positions.set(pos.array.subarray(0, pos.count * 3), vOffset * 3);
    if (nor) normals.set(nor.array.subarray(0, pos.count * 3), vOffset * 3);
    if (g.index) {
      const ia = g.index.array; const n = g.index.count;
      for (let i = 0; i < n; i++) { const v = ia[i] + vOffset; indices[k++] = v; if (v > maxI) maxI = v; }
    } else {
      for (let i = 0; i < pos.count; i++) indices[k++] = vOffset + i;
      if (pos.count && vOffset + pos.count - 1 > maxI) maxI = vOffset + pos.count - 1;
    }
    vOffset += pos.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  if (geos.some((g) => g.attributes.aPath)) {
    const aPath = new Float32Array(totalVerts); const aSec = new Float32Array(totalVerts * 4); const aTile = new Float32Array(totalVerts * 2); const aFace = new Float32Array(totalVerts * 2); let o = 0;
    for (const g of geos) {
      const n = g.attributes.position.count; const ap = g.attributes.aPath; const as = g.attributes.aSec; const at = g.attributes.aTile; const af = g.attributes.aFace;
      if (ap) aPath.set(ap.array.subarray(0, n), o);
      if (as) aSec.set(as.array.subarray(0, n * 4), o * 4);
      if (at) aTile.set(at.array.subarray(0, n * 2), o * 2);
      if (af) aFace.set(af.array.subarray(0, n * 2), o * 2);
      o += n;
    }
    out.setAttribute('aPath', new THREE.BufferAttribute(aPath, 1));
    out.setAttribute('aSec', new THREE.BufferAttribute(aSec, 4));
    out.setAttribute('aTile', new THREE.BufferAttribute(aTile, 2));
    out.setAttribute('aFace', new THREE.BufferAttribute(aFace, 2));
  }
  out.setIndex(maxI >= 65535 ? new THREE.Uint32BufferAttribute(indices, 1) : new THREE.Uint16BufferAttribute(Uint16Array.from(indices), 1));
  return out;
}

/**
 * perf (studio-claim): exact, allocation-light equivalent of mergeVertices(mergeGeometries(geos), 1e-4) for
 * position+normal geometries — same quantised keys (Math.trunc(v * 10^4 + 0.5) per component), same first-occurrence
 * vertex order and index values, so the welded mesh is bit-identical. three's version builds one string key per index
 * entry (~1.5M strings on a 500k-tri civ = the biggest single build cost after assemble).
 */
function mergeWeld(geos, tolerance = 1e-4) {
  tolerance = Math.max(tolerance, Number.EPSILON);
  const halfTolerance = tolerance * 0.5;
  const exponent = Math.log10(1 / tolerance);
  const hashMultiplier = Math.pow(10, exponent);
  const hashAdditive = halfTolerance * hashMultiplier;
  let nIdx = 0; let nV = 0;
  for (const g of geos) { nIdx += g.index ? g.index.count : g.attributes.position.count; nV += g.attributes.position.count; }
  const outP = new Float32Array(nV * 3); const outN = new Float32Array(nV * 3); const outI = new Uint32Array(nIdx);
  const outS = new Float32Array(nV); const outA = new Float32Array(nV * 4); const outT = new Float32Array(nV * 2); const outF = new Float32Array(nV * 2);
  const keys = new Float64Array(nV * 8); // pos+normal + aPath + aSec.x so a closed-ring seam (same point, different arc length) does not weld
  let cap = 1; while (cap < nV * 2) cap <<= 1; const table = new Int32Array(cap).fill(-1); const mask = cap - 1;
  const q = new Float64Array(8); let next = 0; let k = 0;
  for (const g of geos) {
    const P = g.attributes.position; const N = g.attributes.normal; const ia = g.index ? g.index.array : null; const cnt = ia ? g.index.count : P.count;
    for (let t = 0; t < cnt; t++) {
      const i = ia ? ia[t] : t;
      q[0] = Math.trunc(P.getX(i) * hashMultiplier + hashAdditive); q[1] = Math.trunc(P.getY(i) * hashMultiplier + hashAdditive); q[2] = Math.trunc(P.getZ(i) * hashMultiplier + hashAdditive);
      if (N) { q[3] = Math.trunc(N.getX(i) * hashMultiplier + hashAdditive); q[4] = Math.trunc(N.getY(i) * hashMultiplier + hashAdditive); q[5] = Math.trunc(N.getZ(i) * hashMultiplier + hashAdditive); } else { q[3] = 0; q[4] = 0; q[5] = 0; }
      const ap = g.attributes.aPath; const as = g.attributes.aSec;
      q[6] = ap ? Math.trunc(ap.getX(i) * hashMultiplier + hashAdditive) : 0;
      q[7] = as ? Math.trunc(as.getX(i) * hashMultiplier + hashAdditive) : 0;
      let h = 0x811c9dc5 | 0; for (let c = 0; c < 8; c++) { const v = q[c]; h = Math.imul(h ^ (v | 0), 0x01000193); h = Math.imul(h ^ ((v / 4294967296) | 0), 0x01000193); }
      let slot = (h ^ (h >>> 15)) & mask; let found = -1;
      while (true) { const e = table[slot]; if (e < 0) break; const o = e * 8; if (keys[o] === q[0] && keys[o + 1] === q[1] && keys[o + 2] === q[2] && keys[o + 3] === q[3] && keys[o + 4] === q[4] && keys[o + 5] === q[5] && keys[o + 6] === q[6] && keys[o + 7] === q[7]) { found = e; break; } slot = (slot + 1) & mask; }
      if (found < 0) {
        found = next++; table[slot] = found; keys.set(q, found * 8);
        outP[found * 3] = P.getX(i); outP[found * 3 + 1] = P.getY(i); outP[found * 3 + 2] = P.getZ(i);
        if (N) { outN[found * 3] = N.getX(i); outN[found * 3 + 1] = N.getY(i); outN[found * 3 + 2] = N.getZ(i); }
        if (ap) outS[found] = ap.getX(i);
        if (as) { outA[found * 4] = as.getX(i); outA[found * 4 + 1] = as.getY(i); outA[found * 4 + 2] = as.getZ(i); outA[found * 4 + 3] = as.getW(i); }
        const at = g.attributes.aTile; if (at) { outT[found * 2] = at.getX(i); outT[found * 2 + 1] = at.getY(i); }
        const af = g.attributes.aFace; if (af) { outF[found * 2] = af.getX(i); outF[found * 2 + 1] = af.getY(i); }
      }
      outI[k++] = found;
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(outP.slice(0, next * 3), 3));
  out.setAttribute('normal', new THREE.BufferAttribute(outN.slice(0, next * 3), 3));
  if (geos.some((g) => g.attributes.aPath)) {
    out.setAttribute('aPath', new THREE.BufferAttribute(outS.slice(0, next), 1));
    out.setAttribute('aSec', new THREE.BufferAttribute(outA.slice(0, next * 4), 4));
    out.setAttribute('aTile', new THREE.BufferAttribute(outT.slice(0, next * 2), 2));
    out.setAttribute('aFace', new THREE.BufferAttribute(outF.slice(0, next * 2), 2));
  }
  out.setIndex(next - 1 >= 65535 ? new THREE.Uint32BufferAttribute(outI, 1) : new THREE.Uint16BufferAttribute(Uint16Array.from(outI), 1));
  return out;
}

/** Build-time tessellation scale: multi/perf cut segs hard; single cinematic milder. */
function tessMul(ctx) {
  // Build-time tess only (no SimplifyModifier — froze 随机). Multi stays lean.
  if (!ctx) return 0.28;
  if (ctx.perf && ctx.multi) return 0.12;
  if (ctx.perf) return 0.18;
  if (ctx.multi) return 0.16;
  return 0.28;
}
function tessSegs(ctx, segs, floor = 8) {
  return Math.max(floor, Math.round(segs * tessMul(ctx)));
}

/** Merge + weld + optional simplify — cut kitbash tris at build time (not runtime). */
function mergeGeosClean(geos) {
  if (!geos.length) return new THREE.BufferGeometry();
  // perf: mergeWeld = mergeVertices(mergeGeometries(geos), 1e-4) bit-identical, without per-vertex string keys
  let merged;
  try { merged = mergeWeld(geos, 1e-4); } catch (_) { merged = mergeGeometries(geos); try { merged = mergeVertices(merged, 1e-4); } catch (_e) {} }
  // NEVER call SimplifyModifier — O(n²) freezes the main thread on 随机组合.
  // Tessellation scale (tessMul) already keeps polycount reasonable.
  if (!merged.attributes.normal) merged.computeVertexNormals();
  return merged;
}

/**
 * Loft a superellipse section along a smooth path — the one primitive every
 * member is made of (so all members share one visual DNA).
 *  section(t) → [a, b]: a = semi-axis along `up` (or Frenet normal),
 *                       b = semi-axis sideways.
 *  power: 2 = ellipse/lens, 3–4 = softened rectangle (band).
 */
function sweep(points, {
  closed = false, segs = 56, sides = 10, section = () => [0.1, 0.1],
  power = 2, roll = null, up = null, caps = true, profile = null,
} = {}) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
  const rings = closed ? segs : segs + 1;
  const frames = up ? null : curve.computeFrenetFrames(segs, closed);
  const withCaps = !closed && caps;
  // Hard-surface mode: polygon profile, every edge gets its own vertex pair
  // so chamfers / channels shade as crisp creases (no smoothing across).
  const prof = profile ? profile.flatMap((p, e) => [p, profile[(e + 1) % profile.length]]) : null;
  if (prof) sides = prof.length;
  const capN = prof ? profile.length : 0;
  const vCount = rings * sides + (withCaps ? (prof ? 2 * (capN + 1) : 2) : 0);
  const pos = new Float32Array(vCount * 3);
  const P = new V3(); const T = new V3(); const N = new V3(); const B = new V3(); const U = new V3();
  const ex = 2 / power;
  for (let i = 0; i < rings; i++) {
    const t = i / segs;
    curve.getPointAt(t, P);
    if (up) {
      curve.getTangentAt(t, T);
      U.copy(typeof up === 'function' ? up(t, P) : up);
      B.crossVectors(T, U);
      if (B.lengthSq() < 1e-10) B.copy(anyPerp(T));
      B.normalize();
      N.crossVectors(B, T).normalize();
    } else {
      N.copy(frames.normals[i]);
      B.copy(frames.binormals[i]);
    }
    const [a, b] = section(t);
    const r0 = roll ? roll(t) : 0;
    for (let j = 0; j < sides; j++) {
      let x; let y;
      if (prof) {
        x = a * prof[j][0]; y = b * prof[j][1];
      } else {
        const th = (j / sides) * TAU + r0;
        const c = Math.cos(th); const s = Math.sin(th);
        x = a * Math.sign(c) * Math.pow(Math.abs(c), ex);
        y = b * Math.sign(s) * Math.pow(Math.abs(s), ex);
      }
      const k = (i * sides + j) * 3;
      pos[k] = P.x + N.x * x + B.x * y;
      pos[k + 1] = P.y + N.y * x + B.y * y;
      pos[k + 2] = P.z + N.z * x + B.z * y;
    }
  }
  const idx = [];
  for (let i = 0; i < segs; i++) {
    const i1 = closed ? (i + 1) % rings : i + 1;
    for (let j = 0; j < sides; j += prof ? 2 : 1) {
      const j1 = (j + 1) % sides;
      const a = i * sides + j; const b = i1 * sides + j;
      const c = i1 * sides + j1; const d = i * sides + j1;
      idx.push(a, d, b, b, d, c);
    }
  }
  if (withCaps && prof) {
    // flat caps on their own vertices (machined ends, crisp normals)
    let base = rings * sides;
    for (const [ringStart, tEnd, flip] of [[0, 0, true], [(rings - 1) * sides, 1, false]]) {
      curve.getPointAt(tEnd, P);
      pos.set([P.x, P.y, P.z], base * 3);
      for (let e = 0; e < capN; e++) {
        const src = (ringStart + 2 * e) * 3;
        pos[(base + 1 + e) * 3] = pos[src]; pos[(base + 1 + e) * 3 + 1] = pos[src + 1]; pos[(base + 1 + e) * 3 + 2] = pos[src + 2];
      }
      for (let e = 0; e < capN; e++) {
        const v0 = base + 1 + e; const v1 = base + 1 + ((e + 1) % capN);
        if (flip) idx.push(base, v1, v0); else idx.push(base, v0, v1);
      }
      base += capN + 1;
    }
  } else if (withCaps) {
    const c0 = rings * sides; const c1 = c0 + 1;
    curve.getPointAt(0, P); pos.set([P.x, P.y, P.z], c0 * 3);
    curve.getPointAt(1, P); pos.set([P.x, P.y, P.z], c1 * 3);
    const last = (rings - 1) * sides;
    for (let j = 0; j < sides; j++) {
      const j1 = (j + 1) % sides;
      idx.push(c0, j1, j);
      idx.push(c1, last + j, last + j1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * Hard-surface section alphabet (from the kitbash refs: 45° chamfers,
 * recessed channels). Unit square [-1,1]², CCW, x → section `a` axis,
 * y → section `b` axis. gx: channel centres (along y) on the x = ±1 faces;
 * gy: channel centres (along x) on the y = ±1 faces.
 */
function hsProfile({ c = 0.28, gx = [], gy = [], w = 0.14, g = 0.3 } = {}) {
  const P = [];
  const k = 1 - c;
  P.push([1, -k]);
  for (const yc of [...gx].sort((a, b) => a - b)) P.push([1, yc - w], [1 - g, yc - w], [1 - g, yc + w], [1, yc + w]);
  P.push([1, k], [k, 1]);
  for (const xc of [...gy].sort((a, b) => b - a)) P.push([xc + w, 1], [xc + w, 1 - g], [xc - w, 1 - g], [xc - w, 1]);
  P.push([-k, 1], [-1, k]);
  for (const yc of [...gx].sort((a, b) => b - a)) P.push([-1, yc + w], [-1 + g, yc + w], [-1 + g, yc - w], [-1, yc - w]);
  P.push([-1, -k], [-k, -1]);
  for (const xc of [...gy].sort((a, b) => a - b)) P.push([xc - w, -1], [xc - w, -1 + g], [xc + w, -1 + g], [xc + w, -1]);
  P.push([k, -1]);
  return P;
}
const PROFILE = {
  oct: hsProfile({ c: 0.32 }),                                   // machined hairline / rib
  band: hsProfile({ c: 0.22, gy: [0], w: 0.16, g: 0.32 }),        // tall band, channel on both broad faces
  deck: hsProfile({ c: 0.35, gx: [-0.42, 0.42], w: 0.09, g: 0.28 }), // wide flat deck, twin lanes top + bottom
  blade: hsProfile({ c: 0.45, gx: [0], w: 0.1, g: 0.3 }),          // thin blade with a centre seam
  mast: hsProfile({ c: 0.3, gy: [0], w: 0.12, g: 0.25 }),          // legacy (spines are banned)
};

/* ===================== ORGANIC KERNEL (v5) ===================== */
/**
 * Organic section families. Unit profile θ → [p, q], CCW in (p, q):
 *   q runs along the LONG section axis, p along the short one, so a lens /
 *   wing keeps its sharp edges on the long side whatever [a, b] the gesture
 *   asks for. One family per civilization = one material language.
 */
const sePow = (c, n) => Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
export const ORGANIC = {
  // Technical ribbon: sharper chines + faceted superellipse (Syd Mead / Halo plate
  // language) while keeping a continuous loft — not a soft sausage blob.
  ribbon: { prof: (th) => {
    const c = Math.cos(th); const s = Math.sin(th);
    const cam = 1 + 0.07 * s + 0.03 * Math.sin(2 * th);
    const chine = 1 + 0.12 * Math.pow(Math.max(0, Math.abs(Math.sin(th * 2)) - 0.55), 1.5);
    return [sePow(c, 3.1) * cam * chine, sePow(s, 2.9) * (1 + 0.04 * Math.abs(c))];
  }, pinch: 0.06, sides: 12, edge: 'flat' },
  // Wing-deck: hard chine lips, flatter belly, cambered crown (NASA / Mead loft)
  deck: { prof: (th) => {
    const c = Math.cos(th); const s = Math.sin(th);
    const crown = c > 0 ? sePow(c, 2.6) * (1 + 0.06 * s) : -0.48 * sePow(-c, 3.4);
    const chine = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(th * 2)), 2.2);
    return [crown, sePow(s, 3.0) * chine];
  }, pinch: 0.05, sides: 12, edge: 'flat' },
  // Blade / keel: pointed long edges, crisp centre seam feel
  blade: { prof: (th) => {
    const c = Math.cos(th); const s = Math.sin(th);
    const lead = 1 + 0.22 * s + 0.05 * Math.sin(3 * th);
    return [c * Math.pow(Math.abs(c), 0.55) * lead, s * (1 + 0.03 * Math.abs(c))];
  }, pinch: 0.07, sides: 10, edge: 'sharp' },
  // shared hairline: soft ellipse (ISS strut / trabecular rod)
  round: { prof: (th) => [Math.cos(th), Math.sin(th)], pinch: 0, sides: 8, edge: 'flat' },
};
const PROFILE_FAMILY = { band: 'ribbon', deck: 'deck', blade: 'blade', oct: 'round', mast: 'ribbon' };

/** Loft an organic section along a GesturePath (frameAt(s) → {P, U, B}). */
function loftPath(path, { segs = 64, sides = 12, section, prof, caps = true, swap = false, crown = null, closed = null } = {}) {
  const ring = Array.from({ length: sides }, (_, j) => {
    const th = (j / sides) * TAU;
    const [p, q] = prof(swap ? -th : th);
    return swap ? [q, p] : [p, q];
  });
  const rings = segs + 1;
  const nCap = caps ? 2 : 0;
  const pos = new Float32Array((rings * sides + nCap) * 3);
  const aPath = new Float32Array(rings * sides + nCap);
  const aSec = new Float32Array((rings * sides + nCap) * 4);
  const plen = path.length || 0;
  const cr = crown || path.glowCrown || 'y';
  const isClosed = closed != null ? !!closed : !!(path.closedLoop || (path.ring && (path.ring.closed || (path.ring.a1 - path.ring.a0) > TAU - 0.25)));
  let P0 = null; let P1 = null;
  for (let i = 0; i < rings; i++) {
    const s = i / segs;
    const f = path.frameAt(s);
    if (i === 0) P0 = f.P; if (i === segs) P1 = f.P;
    const [a, b] = section(s);
    const hw = cr === 'y' ? b : a;
    for (let j = 0; j < sides; j++) {
      const yn = ring[j][0]; const zn = ring[j][1];
      const x = a * yn; const yb = b * zn;
      const vi = i * sides + j; const k = vi * 3;
      pos[k] = f.P.x + f.U.x * x + f.B.x * yb;
      pos[k + 1] = f.P.y + f.U.y * x + f.B.y * yb;
      pos[k + 2] = f.P.z + f.U.z * x + f.B.z * yb;
      aPath[vi] = s * plen;
      aSec[vi * 4] = perimV(yn, zn, a, b, cr);
      aSec[vi * 4 + 1] = plen * (isClosed ? -1 : 1);
      aSec[vi * 4 + 2] = hw;
      aSec[vi * 4 + 3] = 0.5;
    }
  }
  const aTile = new Float32Array((rings * sides + nCap) * 2);
  let vmin = 1e9, vmax = -1e9;
  for (let vi = 0; vi < rings * sides; vi++) {
    const vv = aSec[vi * 4]; if (vv < vmin) vmin = vv; if (vv > vmax) vmax = vv;
  }
  const vspan = Math.max(vmax - vmin, 1e-6);
  for (let vi = 0; vi < rings * sides; vi++) {
    aTile[vi * 2] = plen > 1e-6 ? aPath[vi] / plen : 0;
    aTile[vi * 2 + 1] = (aSec[vi * 4] - vmin) / vspan;
  }
  const [fv0, fv1] = faceSpan(aSec, aTile, rings * sides);
  const aFace = new Float32Array((rings * sides + nCap) * 2);
  for (let vi = 0; vi < rings * sides + nCap; vi++) { aFace[vi * 2] = fv0; aFace[vi * 2 + 1] = fv1; }
  const idx = [];
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < sides; j++) {
      const j1 = (j + 1) % sides;
      const a = i * sides + j; const b = (i + 1) * sides + j;
      const c = (i + 1) * sides + j1; const d = i * sides + j1;
      idx.push(a, d, b, b, d, c);
    }
  }
  if (caps) {
    const c0 = rings * sides; const c1 = c0 + 1;
    pos.set([P0.x, P0.y, P0.z], c0 * 3); pos.set([P1.x, P1.y, P1.z], c1 * 3);
    const last = (rings - 1) * sides;
    for (let j = 0; j < sides; j++) {
      const j1 = (j + 1) % sides;
      idx.push(c0, j1, j);
      idx.push(c1, last + j, last + j1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aPath', new THREE.BufferAttribute(aPath, 1));
  g.setAttribute('aSec', new THREE.BufferAttribute(aSec, 4));
  g.setAttribute('aTile', new THREE.BufferAttribute(aTile, 2));
  g.setAttribute('aFace', new THREE.BufferAttribute(aFace, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Shell-edge rule per family: d = param distance to an open edge (0..0.5). */
function edgeMod(edge, d) {
  if (edge === 'sharp') { const e = clamp(d / 0.2, 0, 1); return 0.16 + 0.84 * Math.pow(e * e * (3 - 2 * e), 0.6); }
  if (edge === 'roll') return 1 + 0.75 * Math.exp(-((d / 0.045) ** 2));
  const e = clamp(d / 0.12, 0, 1); return 0.82 + 0.18 * e;
}

/**
 * Thick parametric surface (petals, gores, drapes, shells): fn(u, v) → V3,
 * thick(u, v) → scalar; skins offset ± half thickness along the surface
 * normal, open edges closed by rim strips. edges = which param borders are
 * free edges (they get the family edge rule).
 */
function thickSurface(fn, { segU = 32, segV = 16, closedV = false, thick, edges = { u0: false, u1: true, v0: true, v1: true }, edge = 'flat' }) {
  const nU = segU + 1; const nV = closedV ? segV : segV + 1;
  const total = nU * nV;
  const P = new Array(total);
  for (let i = 0; i < nU; i++) for (let j = 0; j < nV; j++) P[i * nV + j] = fn(i / segU, j / segV);
  const pos = new Float32Array(total * 2 * 3);
  const du = new V3(); const dv = new V3(); const n = new V3(); const prevN = new V3(0, 1, 0);
  for (let i = 0; i < nU; i++) {
    for (let j = 0; j < nV; j++) {
      const k = i * nV + j;
      const iA = Math.max(0, i - 1); const iB = Math.min(nU - 1, i + 1);
      const jA = closedV ? (j - 1 + nV) % nV : Math.max(0, j - 1);
      const jB = closedV ? (j + 1) % nV : Math.min(nV - 1, j + 1);
      du.subVectors(P[iB * nV + j], P[iA * nV + j]);
      dv.subVectors(P[i * nV + jB], P[i * nV + jA]);
      n.crossVectors(du, dv);
      if (n.lengthSq() < 1e-14) n.copy(prevN); else { n.normalize(); prevN.copy(n); }
      const u = i / segU; const v = j / segV;
      let d = 0.5;
      if (edges.u0) d = Math.min(d, u); if (edges.u1) d = Math.min(d, 1 - u);
      if (!closedV) { if (edges.v0) d = Math.min(d, v); if (edges.v1) d = Math.min(d, 1 - v); }
      const h = 0.5 * Math.max(1e-3, thick(u, v) * edgeMod(edge, d));
      const p = P[k];
      pos.set([p.x + n.x * h, p.y + n.y * h, p.z + n.z * h], k * 3);
      pos.set([p.x - n.x * h, p.y - n.y * h, p.z - n.z * h], (total + k) * 3);
    }
  }
  const O = (i, j) => i * nV + j;
  const jMax = closedV ? nV : nV - 1;
  const outer = []; const inner = [];
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < jMax; j++) {
      const j1 = (j + 1) % nV;
      outer.push(O(i, j), O(i + 1, j), O(i, j1), O(i + 1, j), O(i + 1, j1), O(i, j1));
      inner.push(total + O(i, j), total + O(i, j1), total + O(i + 1, j), total + O(i + 1, j), total + O(i, j1), total + O(i + 1, j1));
    }
  }
  const geos = [triGeo(pos.slice(), outer, null), triGeo(pos.slice(), inner, null)];
  const rim = (boundary, neighbour) => {
    const idx = [];
    for (let k = 0; k < boundary.length - 1; k++) {
      const a = boundary[k]; const b = boundary[k + 1];
      idx.push(a, b, a + total, b, b + total, a + total);
    }
    const mid = Math.floor(boundary.length / 2);
    const outDir = P[boundary[mid]].clone().sub(P[neighbour[mid]]);
    geos.push(triGeo(pos.slice(), idx, () => outDir));
  };
  const row = (i) => { const r = []; for (let j = 0; j < nV; j++) r.push(O(i, j)); if (closedV) r.push(O(i, 0)); return r; };
  const col = (j) => { const r = []; for (let i = 0; i < nU; i++) r.push(O(i, j)); return r; };
  rim(row(0), row(1)); rim(row(segU), row(segU - 1));
  if (!closedV) { rim(col(0), col(1)); rim(col(nV - 1), col(nV - 2)); }
  return geos;
}

/** Smooth sine-stack undulation (Ma Yansong hills): f(θ) = Σ aᵢ sin(kᵢθ + φᵢ). */
function hills(rnd, amp, ks = [2, 3, 5]) {
  const terms = ks.map((k, i) => ({ k, a: amp * (i ? rr(rnd, 0.3, 0.65) / (i + 0.5) : 1), p: rnd() * TAU }));
  return (th) => { let s = 0; for (const t of terms) s += t.a * Math.sin(t.k * th + t.p); return s; };
}
/** Breathing section multiplier along s ∈ [0,1] (asymmetric, non-periodic look). */
function breath(rnd, amp) { const h = hills(rnd, amp, [1, 2, 3]); return (s) => 1 + h(s * TAU * 0.83); }
/** Banking roll along s (ribbon leans in / out like fabric in wind). */
function bank(rnd, amp) {
  const f = rr(rnd, 0.9, 1.7); const p = rnd() * TAU; const p2 = rnd() * TAU;
  return (s) => amp * (Math.sin(TAU * f * s + p) + 0.35 * Math.sin(TAU * 2.6 * f * s + p2));
}
/** Organic end: long soft taper to a rounded tip with a faint swell before it. */
function flowEnd(t, len = 0.2, tip = 0.04) {
  const d = Math.min(t, 1 - t);
  return taper(t, len, tip) * (1 + 0.12 * Math.exp(-(((d - len * 1.25) / (len * 0.55)) ** 2)));
}
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Fused-pod hub module (instanced): droplet lathe along x ∈ [-½,½], y,z ∈ [-1,1]. */
function podGeometry(family) {
  const pts = [];
  const pw = family === 'blade' ? 1.05 : family === 'deck' ? 0.72 : 0.78;
  let rmax = 0;
  for (let k = 0; k <= 24; k++) {
    const t = k / 24;
    const r = Math.max(1e-3, Math.pow(Math.sin(Math.PI * t), pw) * (1 + 0.22 * (0.5 - t)));
    rmax = Math.max(rmax, r);
    pts.push(new THREE.Vector2(r, t - 0.5));
  }
  const g = new THREE.LatheGeometry(pts, 20);
  g.rotateZ(-Math.PI / 2);
  g.scale(1, 1 / rmax, 1 / rmax);
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}

/** Fibonacci word (A = long, B = short): quasi-periodic, never mechanical. */
function fibWord(n) {
  let a = 'A'; let b = 'AB';
  while (b.length < n) { const t = b; b = b + a; a = t; }
  return b.slice(0, n).split('');
}

/** Points on a (possibly warped) arc in local XZ, θ from +X toward +Z. */
function arcPoints(radius, a0, a1, n, { y = null, r = null, closed = false } = {}) {
  const pts = [];
  const count = closed ? n : n + 1;
  for (let k = 0; k < count; k++) {
    const th = a0 + ((a1 - a0) * k) / n;
    const rad = radius * (r ? r(th) : 1);
    pts.push(new V3(Math.cos(th) * rad, y ? y(th) : 0, Math.sin(th) * rad));
  }
  return pts;
}

const xf = (pts, M) => pts.map((p) => p.applyMatrix4(M));

/**
 * A structural tendril p0→p1, bowed; slimmer mid-span, flaring into trumpet
 * roots at both ends so it reads grown into whatever it lands on. Same
 * organic kernel + shared hairline family as every other secondary.
 */
function member(p0, p1, thick, { bow = null, segs = 14, endScale = 0.7 } = {}) {
  const ctrl = p0.clone().add(p1).multiplyScalar(0.5);
  if (bow) ctrl.add(bow);
  const pts = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    pts.push(p0.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(ctrl, 2 * (1 - t) * t).addScaledVector(p1, t * t));
  }
  const dir = p1.clone().sub(p0).normalize();
  const up = anyPerp(dir);
  // eslint-disable-next-line no-use-before-define
  return sweepPath({ perf: false }, curvePath(pts, () => up), {
    profile: 'oct', modules: 1, segs,
    section: (t) => { const s = thick * (endScale + (1.25 - endScale) * Math.pow(Math.abs(2 * t - 1), 3)); return [s, s * 1.15]; },
  }).geos[0];
}

/** Build an indexed triangle geometry; flips winding if tri #probe faces the wrong way. */
function triGeo(pos, idx, expected) {
  const probe = Math.floor(idx.length / 6) * 3;
  if (expected && idx.length >= 3) {
    const g = (i) => new V3(pos[idx[i] * 3], pos[idx[i] * 3 + 1], pos[idx[i] * 3 + 2]);
    const a = g(probe); const b = g(probe + 1); const c = g(probe + 2);
    const n = b.clone().sub(a).cross(c.clone().sub(a));
    if (n.dot(expected(a.add(b).add(c).multiplyScalar(1 / 3))) < 0) {
      for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Thick doubly-curved shell (MAD "mountain-shell"): a cap of the sphere
 * around `c`, polar-parameterised so its rim follows a smooth outline
 * ρmax(ψ) exactly (clean edges, no jaggies). Optional oculus (s0) and
 * optional slit (psiSpan < 2π). Outer + inner skins + blade rims.
 */
const sg0 = (s0) => s0 > 0;
function shellSurface({ R, c, outline, s0 = 0, s1 = 1, psi0 = 0, psiSpan = TAU, lift, thick, segS = 12, segP = 48 }) {
  const closedP = psiSpan >= TAU - 1e-6;
  const { t1, t2 } = tangentBasis(c);
  const nP = closedP ? segP : segP + 1;
  const nS = segS + 1;
  const total = nS * nP;
  const pos = new Float32Array(total * 2 * 3);
  const dirs = [];
  for (let i = 0; i < nS; i++) {
    const u = i / segS;
    const sg = s0 + (s1 - s0) * u; // global radial fraction → lift/thick stay continuous across bands
    for (let j = 0; j < nP; j++) {
      const v = j / segP;
      const psi = psi0 + psiSpan * v;
      const rho = sg * outline(psi);
      const d = c.clone().multiplyScalar(Math.cos(rho))
        .addScaledVector(t1, Math.cos(psi) * Math.sin(rho))
        .addScaledVector(t2, Math.sin(psi) * Math.sin(rho));
      const rO = R * (1 + lift(sg, psi, v));
      const th = thick(sg, v);
      const k = i * nP + j;
      dirs[k] = d;
      pos.set([d.x * rO, d.y * rO, d.z * rO], k * 3);
      pos.set([d.x * (rO - th), d.y * (rO - th), d.z * (rO - th)], (total + k) * 3);
    }
  }
  const O = (i, j) => i * nP + j;
  const I = (i, j) => total + i * nP + j;
  const jMax = closedP ? nP : nP - 1;
  const outer = []; const inner = [];
  for (let i = 0; i < segS; i++) {
    for (let j = 0; j < jMax; j++) {
      const j1 = (j + 1) % nP;
      outer.push(O(i, j), O(i + 1, j), O(i, j1), O(i + 1, j), O(i + 1, j1), O(i, j1));
      inner.push(I(i, j), I(i, j1), I(i + 1, j), I(i + 1, j), I(i, j1), I(i + 1, j1));
    }
  }
  const radialOut = (p) => p.clone().normalize();
  const geos = [
    triGeo(pos.slice(), outer, radialOut),
    triGeo(pos.slice(), inner, (p) => radialOut(p).negate()),
  ];
  // blade rims: strip between skins along a boundary, facing away from interior
  function rim(boundary, inwardNeighbour) {
    const idx = [];
    for (let k = 0; k < boundary.length - 1; k++) {
      const a = boundary[k]; const b = boundary[k + 1];
      idx.push(a, b, a + total, b, b + total, a + total);
    }
    const mid = Math.floor(boundary.length / 2);
    const ref = new V3().fromArray(pos, boundary[mid] * 3);
    const nb = new V3().fromArray(pos, inwardNeighbour[mid] * 3);
    const outDir = ref.clone().sub(nb);
    geos.push(triGeo(pos.slice(), idx, () => outDir));
  }
  const row = (i) => { const r = []; for (let j = 0; j < nP; j++) r.push(O(i, j)); if (closedP) r.push(O(i, 0)); return r; };
  const col = (j) => { const r = []; for (let i = 0; i < nS; i++) r.push(O(i, j)); return r; };
  rim(row(segS), row(segS - 1));
  if (sg0(s0)) rim(row(0), row(1));
  if (!closedP) { rim(col(0), col(1)); rim(col(nP - 1), col(nP - 2)); }
  return geos;
}

/* ===================== Blender module alphabet ===================== */
/**
 * public/kitbash/modules.glb is authored headless in Blender
 * (scripts/blender/build_kit_modules.py): straight hard-surface modules with
 * true chamfers (bevel + harden normals), machined end steps, collars,
 * stepped tapers and recessed facade panels. Convention: x = along path
 * (0..L), y = section a, z = section b; node extras carry {L, a, b}.
 * The web bends them onto the seeded gesture path. Until the GLB arrives
 * (or if it is missing) the procedural loft kernel above is used, and live
 * instances hot-swap to Blender modules as soon as they load.
 */
export const KIT_MODULES_URL = '/kitbash/modules.glb?v=f527be1968';
const KIT = { modules: new Map(), status: 'idle' };
const LIVE = new Set();

let _kitPromise = null; let _kitDone = null;
/** perf (studio-claim): resolves when modules.glb is loaded or failed (never rejects) — main.js awaits it before the first build */
export function loadKitModulesAsync() {
  if (!_kitPromise) { _kitPromise = new Promise((res) => { _kitDone = res; }); if (KIT.status === 'ready' || KIT.status === 'failed') _kitDone(KIT.status); else loadKitModules(); }
  return _kitPromise;
}
function loadKitModules() {
  if (KIT.status !== 'idle' || typeof window === 'undefined') return;
  KIT.status = 'loading';
  makeGltfLoader().load(KIT_MODULES_URL, (gltf) => {
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      if (!o.isMesh || !o.userData || !o.userData.L) return;
      const geo = o.geometry.clone();
      geo.applyMatrix4(o.matrixWorld);
      KIT.modules.set(o.name, { geo, L: o.userData.L, a: o.userData.a, b: o.userData.b });
    });
    KIT.status = KIT.modules.size ? 'ready' : 'failed';
    _kitDone?.(KIT.status);
    for (const fn of LIVE) fn();
  }, undefined, (err) => {
    KIT.status = 'failed';
    _kitDone?.(KIT.status);
    console.warn('[kitbash] Blender modules unavailable → procedural loft fallback', err?.message || err);
  });
}

const kitModule = (name) => (KIT.status === 'ready' ? KIT.modules.get(name) || null : null);

/* ===================== GLYPHSEG — tiled Tripo segment units (kit-tripo, studio-claim) ===================== */
/**
 * BEGIN GLYPHSEG (self-contained; upstream as one block). Default OFF.
 * When enabled (setGlyphSegments(true) after loadGlyphSegments(); main.js does this for ?glyphseg=1),
 * glyph rings / paths and companion-form members (loftSkeletonPath → sweepPath) stop being ONE loft and
 * are TILED with short repeatable segment units bent along the path with bendModule:
 *  - units: public/kitbash/segments/manifest.json → { units: { straight_band: { glb, L, a, b, tris }, … } }
 *    rest pose x ∈ [0, L], y ∈ [-a, a], z ∈ [-b, b] as supplied (bbox half-extents), pivot x=0 end centre;
 *    names straight_<profile>[_B][_perf] (profile deck|band|blade; _B = the short alternating unit; _perf = cheap
 *    tile for perf/multi, ports locked to the full unit's).
 *  - per path, ALTERNATING A-B-A-B-…-A (starts and ends with A) when straight_<p>_B exists, else A only:
 *    L*_w = (unit L / unit a) × mean section a;  k = max(0, round((len − LA_w) / (LA_w + LB_w))) → k A-B pairs + a
 *    final A (A only: N = max(1, round(len / LA_w))); then ONE uniform x-rescale so the tiles fill the path exactly.
 *    Each tile is bent with bendModule; section(s) = the same smooth envelope as the organic loft (fibWord knuckle
 *    swell, pinches, flowEnd taper at the path ends) → tiles keep their proportion as the section tapers.
 *  - a/b = the unit's END-SECTION half extents (manifest; kit_swap takes them from the sidecar or the x=0 outline), so
 *    A and B ports map onto the same section; the body may bulge past ±a/±b mid-length (y/z are never clamped).
 *  - LOW-QUALITY FALLBACK: perf/multi use the `_perf` tiles (end loops locked). Per civ, tiled tris are tracked
 *    against a budget (perf/multi 120k, full 500k): a minor path (weight sec/min: mid + fine groups) that would pass
 *    75 % switches to the greybox `_lo` units, past 100 % to the original loft; a maj path (rings/body) that would
 *    pass 100 % switches to the `_lo` units (maj never lofts, so the silhouette stays tiled).
 *  - fold check: stats.foldRisk counts paths whose bend radius is smaller than the unit's (bulged) section offset.
 *  - any missing unit / failed load → the original loft (no change).
 */
const GLYPHSEG = { on: false, status: 'idle', units: new Map(), lazy: new Map(), lazyLoading: new Map(), base: null, promise: null, perfBudget: 120000, fullBudget: 500000, stats: null };
const glyphSegStats0 = () => ({ tiles: 0, tris: 0, paths: 0, lo: 0, loft: 0, majLo: 0, foldRisk: 0, minFold: Infinity });
GLYPHSEG.stats = glyphSegStats0();
/** perf/multi tri budget per civ (tiled tris). Over it, minor (sec/min weight) paths use the greybox _lo units, then the loft. */
export function setGlyphSegBudget(tris, full = null) { if (Number.isFinite(tris) && tris > 0) GLYPHSEG.perfBudget = tris; if (Number.isFinite(full) && full > 0) GLYPHSEG.fullBudget = full; return GLYPHSEG.perfBudget; }
export const GLYPHSEG_BASE = '/kitbash/segments/';
export function setGlyphSegments(on, { preferLo = false, cheap = false } = {}) { GLYPHSEG.on = !!on && GLYPHSEG.status === 'ready'; GLYPHSEG.preferLo = !!preferLo; GLYPHSEG.forceCheap = !!cheap; return GLYPHSEG.on; } // cheap: ?quality=perf viewer (carousel) → _perf tiles + perf budget even when the geometry build itself is full // preferLo: debug/compare — greybox _lo units everywhere
export function getGlyphSegmentsInfo() { return { on: GLYPHSEG.on, status: GLYPHSEG.status, perfBudget: GLYPHSEG.perfBudget, units: [...GLYPHSEG.units.keys()], lazy: [...GLYPHSEG.lazy.keys()].filter((n) => !GLYPHSEG.units.has(n)), stats: { ...GLYPHSEG.stats } }; }
/** test hook (node / tools): units = { name: { geo: BufferGeometry, L, a, b } } */
export function __setGlyphSegmentUnits(units) { GLYPHSEG.units = new Map(Object.entries(units)); GLYPHSEG.status = GLYPHSEG.units.size ? 'ready' : 'failed'; }
export function loadGlyphSegments(base = GLYPHSEG_BASE) {
  if (GLYPHSEG.promise) return GLYPHSEG.promise;
  GLYPHSEG.status = 'loading';
  GLYPHSEG.promise = (async () => {
    try {
      const res = await fetch(base + 'manifest.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('manifest ' + res.status);
      const man = await res.json();
      const loader = makeGltfLoader(); GLYPHSEG.base = base;
      // LAZY units (not fetched up front): straight_blade* — no glyph profile uses blade today; glyphSegUnit() /
      // loadGlyphSegmentUnits() fetch them on first request (the path that asked keeps the loft until the next build).
      const eager = Object.entries(man.units || {}).filter(([name, u]) => { if (GLYPHSEG_LAZY.test(name)) { GLYPHSEG.lazy.set(name, u); return false; } return true; });
      await Promise.all(eager.map(([name, u]) => glyphSegLoadUnit(loader, base, name, u)));
      GLYPHSEG.status = GLYPHSEG.units.size ? 'ready' : 'failed';
    } catch (e) {
      GLYPHSEG.status = 'failed';
      console.warn('[glyphseg] segments unavailable → loft fallback', e?.message || e);
    }
    return GLYPHSEG.status;
  })();
  return GLYPHSEG.promise;
}
const GLYPHSEG_LAZY = /^straight_blade(_|$)/;
function glyphSegLoadUnit(loader, base, name, u) {
  return new Promise((ok) => {
        loader.load(u.glb.startsWith('/') ? u.glb : base + u.glb, (gltf) => {
          gltf.scene.updateMatrixWorld(true);
          const parts = [];
          gltf.scene.traverse((o) => { if (o.isMesh) { const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); parts.push(g); } });
          if (parts.length) {
            const geo = parts.length === 1 ? parts[0] : mergeGeometries(parts);
            if (!geo.attributes.normal) geo.computeVertexNormals();
            if (!geo.index) geo.setIndex([...Array(geo.attributes.position.count).keys()]);
            geo.computeBoundingBox();
            const bb = geo.boundingBox;
            GLYPHSEG.units.set(name, { geo, L: u.L ?? bb.max.x, a: u.a ?? bb.max.y, b: u.b ?? bb.max.z });
          }
          ok();
        }, undefined, (e) => { console.warn('[glyphseg] unit failed', name, e?.message || e); ok(); });
  });
}
/** Fetch lazy units (e.g. ['straight_blade', 'straight_blade_B'] or a profile name 'blade'). Resolves when loaded. */
export function loadGlyphSegmentUnits(names) {
  const want = (Array.isArray(names) ? names : [names]).flatMap((n) => (n.startsWith('straight_') ? [n] : [...GLYPHSEG.lazy.keys()].filter((k) => k === 'straight_' + n || k.startsWith('straight_' + n + '_'))));
  const loader = makeGltfLoader();
  return Promise.all(want.map((n) => { const u = GLYPHSEG.lazy.get(n); if (!u || GLYPHSEG.units.has(n)) return Promise.resolve(); if (!GLYPHSEG.lazyLoading.has(n)) GLYPHSEG.lazyLoading.set(n, glyphSegLoadUnit(loader, GLYPHSEG.base || GLYPHSEG_BASE, n, u)); return GLYPHSEG.lazyLoading.get(n); }));
}
function glyphSegUnit(profile, kind, cheap) {
  if (!GLYPHSEG.on) return null;
  const U = GLYPHSEG.units; const base = 'straight_' + profile;
  const names = kind === 'B' ? [base + '_B', base] : [base];
  // B-only family (straight_oct_B, no straight_oct A): tile that B unit. Never invent an A mesh.
  if (kind !== 'B' && !names.some((n) => U.get(n) || (cheap && U.get(n + '_perf')))) names.push(base + '_B');
  for (const n of names) { const u = (cheap && U.get(n + '_perf')) || U.get(n); if (u) return u; }
  if (GLYPHSEG.lazy.has(base)) loadGlyphSegmentUnits(profile); // lazy (blade): fetch now, this path keeps the loft
  return null;
}
/** Tiled replacement for sweepPath (same args). Returns null → caller keeps the loft. */
function capY180(unit) {
  // 180° about y: nose (authored x=L) moves to local x=0 so a start-span bend puts the nose on the path start. det +1, winding unchanged.
  if (unit._y180) return unit._y180;
  const g = unit.geo.clone();
  const p = g.attributes.position; const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    p.setX(i, unit.L - p.getX(i)); p.setZ(i, -p.getZ(i));
    if (n) { n.setX(i, -n.getX(i)); n.setZ(i, -n.getZ(i)); }
  }
  g.computeBoundingBox();
  unit._y180 = { geo: g, L: unit.L, a: unit.a, b: unit.b };
  return unit._y180;
}
function glyphSegSweep(ctx, path, { profile = 'band', modules = 8, section, segs = 160, pinch = null, weight = 'maj' }) {
  const cheap = !!(ctx?.perf || ctx?.multi || GLYPHSEG.forceCheap);
  let uA = glyphSegUnit(profile, 'A', cheap);
  if (!uA) return null;
  const nB = 'straight_' + profile + '_B'; let uB = (cheap && GLYPHSEG.units.get(nB + '_perf')) || GLYPHSEG.units.get(nB) || null;
  if (GLYPHSEG.preferLo) { uA = GLYPHSEG.units.get('straight_' + profile + '_lo') || uA; uB = uB && (GLYPHSEG.units.get(nB + '_lo') || uB); }
  if (uB && uA === uB) uB = null; // only B exists → equal B-B-B, not an A-B pair
  // oct rods are sub-paths. Full straight_oct_B stays on a maj sweep; sub-paths use the port-locked _lo only.
  if (profile === 'oct' && weight !== 'maj') {
    const lo = GLYPHSEG.units.get('straight_oct_B_lo') || GLYPHSEG.units.get('straight_oct_lo');
    if (lo) { uA = lo; uB = null; }
  }
  const word = fibWord(modules);
  const wts = word.map((k) => (k === 'A' ? 1 : 1 / (PHI * PHI)));
  const sum = wts.reduce((p, q) => p + q, 0);
  const fam = ORGANIC[PROFILE_FAMILY[profile] || 'ribbon'];
  const bounds = [0]; let acc = 0;
  for (const w of wts) { acc += w; bounds.push(acc / sum); }
  const spans = word.map((kind, i) => ({ s0: bounds[i], s1: bounds[i + 1], kind }));
  // identical envelope to the organic loft branch of sweepPath (smooth knuckles / pinches, flowEnd taper)
  const minSpan = Math.min(...spans.map((sp) => sp.s1 - sp.s0));
  const w = Math.max(0.012, minSpan * 0.3);
  const pk = modules > 1 ? (pinch ?? fam.pinch) : 0;
  const bw = (s) => { let m = 0; for (const sp of spans) if (sp.kind === 'B') m = Math.max(m, smooth(sp.s0 - w, sp.s0 + w, s) * (1 - smooth(sp.s1 - w, sp.s1 + w, s))); return m; };
  const pinchAt = (s) => { let m = 0; for (let k = 1; k < bounds.length - 1; k++) m += Math.exp(-(((s - bounds[k]) / w) ** 2)); return 1 - pk * Math.min(1, m); };
  const sec = (s) => {
    const [a0, b0] = section(s, 'A');
    let a = a0; let b = b0;
    const m = word.includes('B') ? bw(s) : 0;
    if (m > 0) { const [a1, b1] = section(s, 'B'); a = a0 + (a1 - a0) * m; b = b0 + (b1 - b0) * m; }
    const p = pinchAt(s);
    return [Math.max(1e-3, a * p), Math.max(1e-3, b * p)];
  };
  // perf / multi: never more tiles per path than the loft had rings (build-time tess budget)
  const tileCap = Math.max(1, tessSegs(ctx, segs, ctx?.multi ? 10 : 12) * (cheap ? 1 : 2));
  let am = 0; const NS = 32; for (let k = 0; k < NS; k++) am += sec((k + 0.5) / NS)[0]; am /= NS;
  const len = path.length;
  // each unit uses its OWN world length (L/a × section a), so B may be as long as A
  const plan = (A, B, spanLen = len) => {
    const LA = (A.L / A.a) * am; const out = [];
    if (B) {
      const LB = (B.L / B.a) * am;
      let k = Math.max(0, Math.round((spanLen - LA) / Math.max(LA + LB, 1e-4)));
      if (2 * k + 1 > tileCap) k = Math.max(0, Math.floor((tileCap - 1) / 2));
      for (let i = 0; i < k; i++) out.push([A, LA], [B, LB]);
      out.push([A, LA]);
    } else {
      const n = Math.min(tileCap, Math.max(1, Math.round(spanLen / Math.max(LA, 1e-4))));
      for (let i = 0; i < n; i++) out.push([A, LA]);
    }
    return out;
  };
  const triOf = (u) => (u.geo.index ? u.geo.index.count : u.geo.attributes.position.count) / 3;
  const est = (q) => q.reduce((p, x) => p + triOf(x[0]), 0);
  let seq = plan(uA, uB);
  // budget: minor paths past 75 % → greybox _lo tiles (if cheaper), past 100 % → the original loft;
  // maj paths past 100 % → _lo tiles (never the loft)
  const budget = cheap ? GLYPHSEG.perfBudget : GLYPHSEG.fullBudget; const minor = weight !== 'maj';
  if (GLYPHSEG.stats.tris + est(seq) > (minor ? 0.75 : 1) * budget) {
    const U = GLYPHSEG.units; const loA = U.get('straight_' + profile + '_lo'); const loB = U.get(nB + '_lo') || null;
    const lo = loA ? plan(loA, uB ? loB : null) : null;
    const pick = lo && est(lo) < est(seq) ? lo : seq;
    if (minor && GLYPHSEG.stats.tris + est(pick) > budget) { GLYPHSEG.stats.loft++; return null; }
    if (pick === lo) { seq = lo; GLYPHSEG.stats.lo++; if (!minor) GLYPHSEG.stats.majLo++; }
  }
  // cap_deck is an end cap, not a tile. Open deck paths only: reserve Lc at each end; start cap is the same unit rotated 180° about y.
  const closedPath = !!(path.closedLoop || (path.ring && (path.ring.closed || (path.ring.a1 - path.ring.a0) > TAU - 0.5)));
  let capU = null; let Lc = 0;
  if (profile === 'deck' && !closedPath) {
    const Uc = GLYPHSEG.units;
    capU = (cheap && Uc.get('cap_deck_perf')) || Uc.get('cap_deck') || null;
    if (capU) { Lc = (capU.L / capU.a) * am; if (!(len > 3 * Lc)) capU = null; }
  }
  if (capU) {
    const useA = seq[0][0];
    const useB = seq.find((x) => x[0] !== useA)?.[0] || null;
    seq = plan(useA, useB, len - 2 * Lc);
  }
  // T4e geo anti-stamp: break identical photocopies along a sweep.
  // 1) B-only (or A-only) families: alternate Y180 so odd tiles are mirrored, not ABCABC mesh stamps.
  // 2) Mild length rhythm (deterministic from path len) so seams are not metronomic.
  // Keeps fibWord A/B when both units exist; does not invent new meshes.
  if (seq.length > 1) {
    const onlyOne = !uB || seq.every((x) => x[0] === seq[0][0]);
    seq = seq.map((pair, i) => {
      let unit = pair[0];
      if (onlyOne && (i & 1)) unit = capY180(unit);
      const j = 0.88 + 0.24 * (0.5 + 0.5 * Math.sin(i * 2.399 + len * 0.173 + (onlyOne ? 1.1 : 0.0)));
      return [unit, pair[1] * j];
    });
  }
  const tot = seq.reduce((p, q) => p + q[1], 0); // uniform x-rescale over the tiled middle (full path when there is no cap)
  const uLo = capU ? Lc / len : 0; const uHi = capU ? 1 - Lc / len : 1; const uSpan = uHi - uLo;
  const tiles = []; let sAcc = 0;
  for (let i = 0; i < seq.length; i++) {
    const [unit, lw] = seq[i];
    const f0 = sAcc / tot; const f1 = i === seq.length - 1 ? 1 : (sAcc + lw) / tot; sAcc += lw;
    const t0 = uLo + f0 * uSpan; const t1 = uLo + f1 * uSpan;
    const tl = len * (t1 - t0);
    // unit vertices share a handful of x-loops → memoise frame/section per quantised u (u=0/1 exact → seams match)
    const fm = new Map(); const sm = new Map(); const Q = 4096;
    const frameAt = (u) => { const q = Math.round(u * Q); let f = fm.get(q); if (!f) { f = { ...path.frameAt(t0 + ((t1 - t0) * q) / Q), len: tl }; fm.set(q, f); } return f; };
    const secAt = (u) => { const q = Math.round(u * Q); let v = sm.get(q); if (!v) { v = sec(t0 + ((t1 - t0) * q) / Q); sm.set(q, v); } return v; };
    tiles.push(bendModule(unit, frameAt, secAt, { s0: t0 * len, span: tl, plen: len, closed: closedPath, crown: (profile === 'band' || profile === 'oct') ? 'z' : 'y', kind: (i % 2) ? 2 : 1 }));
  }
  if (capU) {
    const bendCap = (unit, t0, t1) => {
      const tl = len * (t1 - t0);
      const fm = new Map(); const sm = new Map(); const Q = 4096;
      const frameAt = (u) => { const q = Math.round(u * Q); let f = fm.get(q); if (!f) { f = { ...path.frameAt(t0 + ((t1 - t0) * q) / Q), len: tl }; fm.set(q, f); } return f; };
      const secAt = (u) => { const q = Math.round(u * Q); let v = sm.get(q); if (!v) { v = sec(t0 + ((t1 - t0) * q) / Q); sm.set(q, v); } return v; };
      return bendModule(unit, frameAt, secAt, { s0: t0 * len, span: tl, plen: len, closed: false, crown: 'y', kind: 1 });
    };
    tiles.unshift(bendCap(capY180(capU), 0, Lc / len));
    tiles.push(bendCap(capU, 1 - Lc / len, 1));
    GLYPHSEG.stats.caps = (GLYPHSEG.stats.caps || 0) + 2;
  }
  // fold check: inner-side offset of the (bulged) unit vs the local bend radius
  const bul = (u) => { if (!u._bul) { u.geo.computeBoundingBox(); const b = u.geo.boundingBox; u._bul = [Math.max(-b.min.y, b.max.y) / u.a, Math.max(-b.min.z, b.max.z) / u.b]; } return u._bul; };
  const by = Math.max(...seq.map((x) => bul(x[0])[0])), bz = Math.max(...seq.map((x) => bul(x[0])[1]));
  { const NF = 48; let prev = path.frameAt(0); let worst = Infinity;
    for (let k = 1; k <= NF; k++) { const f = path.frameAt(k / NF); const dT = f.T.clone().sub(prev.T); const ang = dT.length();
      if (ang > 1e-5) { const R = (len / NF) / ang; const N = dT.normalize(); const [sa, sb] = sec((k - 0.5) / NF); const off = by * sa * Math.abs(f.U.dot(N)) + bz * sb * Math.abs(f.B.dot(N)); worst = Math.min(worst, R / Math.max(off, 1e-6)); }
      prev = f; }
    GLYPHSEG.stats.minFold = Math.min(GLYPHSEG.stats.minFold, worst); if (worst < 1) GLYPHSEG.stats.foldRisk++; }
  const g = tiles.length === 1 ? tiles[0] : mergeGeometries(tiles);
  GLYPHSEG.stats.tiles += seq.length; GLYPHSEG.stats['tiles_' + profile] = (GLYPHSEG.stats['tiles_' + profile] || 0) + seq.length; GLYPHSEG.stats.tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  GLYPHSEG.stats.paths++;
  return { geos: [g], spans, tiled: true };
}
/* END GLYPHSEG */

/**
 * Bend a module onto a path. frameAt(u) → { P, T, U, B, len }, section(u) → [a, b].
 * Normals use the inverse-transpose of the local stretch so chamfers stay crisp.
 */
function bendModule(mod, frameAt, section, glow = null) {
  const pos = mod.geo.attributes.position;
  const nor = mod.geo.attributes.normal;
  const out = new Float32Array(pos.count * 3);
  const onr = new Float32Array(pos.count * 3);
  const aPath = new Float32Array(pos.count);
  const aSec = new Float32Array(pos.count * 4);
  const p = new V3(); const n = new V3();
  const crown = glow?.crown || 'y';
  for (let i = 0; i < pos.count; i++) {
    const u = clamp(pos.getX(i) / mod.L, 0, 1);
    const yn = pos.getY(i) / mod.a;
    const zn = pos.getZ(i) / mod.b;
    const f = frameAt(u);
    const [sa, sb] = section(u);
    if (glow) {
      const hw = crown === 'y' ? sb : sa;
      aPath[i] = glow.s0 + u * glow.span;
      aSec[i * 4] = perimV(yn, zn, sa, sb, crown);
      aSec[i * 4 + 1] = glow.plen * (glow.closed ? -1 : 1);
      aSec[i * 4 + 2] = hw;
      aSec[i * 4 + 3] = u + ((glow.kind || 1) > 1.5 ? 2 : 0);
    }
    p.copy(f.P).addScaledVector(f.U, yn * sa).addScaledVector(f.B, zn * sb);
    out[i * 3] = p.x; out[i * 3 + 1] = p.y; out[i * 3 + 2] = p.z;
    n.set(0, 0, 0)
      .addScaledVector(f.T, nor.getX(i) * mod.L / Math.max(f.len, 1e-4))
      .addScaledVector(f.U, nor.getY(i) * mod.a / Math.max(sa, 1e-4))
      .addScaledVector(f.B, nor.getZ(i) * mod.b / Math.max(sb, 1e-4))
      .normalize();
    onr[i * 3] = n.x; onr[i * 3 + 1] = n.y; onr[i * 3 + 2] = n.z;
  }
  const aTile = new Float32Array(pos.count * 2);
  if (glow) {
    let vmin = 1e9, vmax = -1e9;
    for (let i = 0; i < pos.count; i++) {
      const uLocal = clamp(pos.getX(i) / mod.L, 0, 1);
      aTile[i * 2] = (glow && glow.plen > 1e-6) ? clamp((glow.s0 + uLocal * glow.span) / glow.plen, 0, 1) : uLocal;
      const vv = aSec[i * 4]; if (vv < vmin) vmin = vv; if (vv > vmax) vmax = vv;
    }
    const vspan = Math.max(vmax - vmin, 1e-6);
    for (let i = 0; i < pos.count; i++) aTile[i * 2 + 1] = (aSec[i * 4] - vmin) / vspan;
  }
  const [fv0, fv1] = glow ? faceSpan(aSec, aTile, pos.count) : [0, 0];
  const aFace = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) { aFace[i * 2] = fv0; aFace[i * 2 + 1] = fv1; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(out, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(onr, 3));
  g.setAttribute('aPath', new THREE.BufferAttribute(aPath, 1));
  g.setAttribute('aSec', new THREE.BufferAttribute(aSec, 4));
  g.setAttribute('aTile', new THREE.BufferAttribute(aTile, 2));
  g.setAttribute('aFace', new THREE.BufferAttribute(aFace, 2));
  if (mod.geo.index) g.setIndex(mod.geo.index.clone());
  return g;
}

/* ===================== GESTURE PATH SWEEP (one kernel for every member) ===================== */
/**
 * Architecture (Houdini/Geometry-Nodes style, in three stages):
 *  1. GesturePath   — a parametric path s ∈ [0,1] with an oriented frame
 *                     {P, T, U, B}. ringPath (analytic broken ring, optional
 *                     saddle y(θ), eccentric r(θ), section roll) or curvePath
 *                     (any control polyline: spirals, bridges, arcs).
 *  2. Cross-section — named hard-surface profile (SECTIONS) + a section
 *                     function (s, kind) → [a, b] (taper, knuckles, swelling).
 *  3. sweepPath     — cuts the path into Fibonacci-rhythm modules with
 *                     expansion joints and BENDS a module onto each span:
 *                     Blender kit module (modules.glb) if loaded, else a
 *                     procedural straight extrusion of the same profile.
 *                     Same deformer either way → one visual DNA.
 */
export const SECTIONS = PROFILE; // band, deck, blade (major families) + oct (shared hairline); mast unused

const _straight = new Map();
/** Procedural straight module: profile extruded along x ∈ [0,1], y = a, z = b. */
function straightModule(profileName, segs) {
  const key = profileName + ':' + segs;
  if (!_straight.has(key)) {
    const geo = sweep([new V3(0, 0, 0), new V3(0.5, 0, 0), new V3(1, 0, 0)], {
      segs, up: new V3(0, 1, 0), profile: PROFILE[profileName], section: () => [1, 1],
    });
    _straight.set(key, { geo, L: 1, a: 1, b: 1 });
  }
  return _straight.get(key);
}

/** Rotate (U, B) about T by angle a. */
function rollFrame(U, B, a) {
  const c = Math.cos(a); const s = Math.sin(a);
  const U2 = U.clone().multiplyScalar(c).addScaledVector(B, s);
  const B2 = B.clone().multiplyScalar(c).addScaledVector(U, -s);
  return [U2, B2];
}

/** Analytic broken-ring path (local XZ circle in frame F). s → θ = a0 + (a1-a0)s. */
function ringPath({ F, radius, a0, a1, y = null, r = null, roll = null }) {
  const axis = new V3(0, 1, 0).transformDirection(F);
  const at = (th) => { const rad = radius * (r ? r(th) : 1); return new V3(Math.cos(th) * rad, y ? y(th) : 0, Math.sin(th) * rad); };
  let length = 0;
  for (let k = 0; k < 64; k++) length += at(a0 + ((a1 - a0) * k) / 64).distanceTo(at(a0 + ((a1 - a0) * (k + 1)) / 64));
  return {
    length,
    theta: (s) => a0 + (a1 - a0) * s,
    frameAt(s) {
      const th = a0 + (a1 - a0) * s;
      const P = at(th).applyMatrix4(F);
      const T = at(th + 1e-3).sub(at(th - 1e-3)).transformDirection(F);
      let B = new V3().crossVectors(T, axis).normalize();
      let U = new V3().crossVectors(B, T).normalize();
      if (roll) [U, B] = rollFrame(U, B, roll(s));
      return { P, T, U, B };
    },
    ring: { F, axis, radius, a0, a1, y, r, closed: false },
  };
}

/** Free curve path through control points; up(s, P) gives the section "a" axis. */
function curvePath(pts, up) {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  return {
    length: curve.getLength(),
    frameAt(s) {
      const P = curve.getPointAt(s); const T = curve.getTangentAt(s);
      const B = new V3().crossVectors(T, up(s, P));
      if (B.lengthSq() < 1e-10) B.copy(anyPerp(T));
      B.normalize();
      const U = new V3().crossVectors(B, T).normalize();
      return { P, T, U, B };
    },
  };
}

/**
 * Sweep a gesture path with a cross-section.
 *  organic (default): ONE continuous loft in the civ's organic family; the
 *    Fibonacci module word survives as rhythm — soft pinches at module
 *    borders + smooth knuckle swells on B modules (grown vertebrae, no gaps).
 *  hard (ctx.style === 'hard'): v4 behaviour — bent Blender / procedural
 *    hard-surface modules with expansion joints.
 * section(s, kind) → [a, b]. Returns geos + module spans (sockets / instancing).
 */
function sweepPath(ctx, path, { kit = null, profile = 'band', modules = 8, joint = 0.006, section, segs = 160, pinch = null, glyphSeg = false }) {
  if (glyphSeg && GLYPHSEG.on) { const t = glyphSegSweep(ctx, path, { profile, modules, section, segs, pinch, weight: typeof glyphSeg === 'string' ? glyphSeg : 'maj' }); if (t) return t; } // GLYPHSEG hook
  // oct sweeps have only straight_oct_B. Tile it when GLYPHSEG is already on; the default flag stays off.
  if (!glyphSeg && profile === 'oct' && GLYPHSEG.on) { const t = glyphSegSweep(ctx, path, { profile, modules, section, segs, pinch, weight: 'min' }); if (t) return t; }
  const word = fibWord(modules);
  const wts = word.map((k) => (k === 'A' ? 1 : 1 / (PHI * PHI)));
  const sum = wts.reduce((p, q) => p + q, 0);
  // Build-time tess cut (esp. multi) — not a runtime LOD.
  const total = tessSegs(ctx, segs, ctx?.multi ? 10 : 12);
  if (ctx.style !== 'hard') {
    const fam = ORGANIC[PROFILE_FAMILY[profile] || 'ribbon'];
    const bounds = [0]; let acc = 0;
    for (const w of wts) { acc += w; bounds.push(acc / sum); }
    const spans = word.map((kind, i) => ({ s0: bounds[i], s1: bounds[i + 1], kind }));
    const minSpan = Math.min(...spans.map((sp) => sp.s1 - sp.s0));
    const w = Math.max(0.012, minSpan * 0.3);
    const pk = modules > 1 ? (pinch ?? fam.pinch) : 0;
    const bw = (s) => { // smooth B-module indicator (knuckle swell, no steps)
      let m = 0;
      for (const sp of spans) if (sp.kind === 'B') m = Math.max(m, smooth(sp.s0 - w, sp.s0 + w, s) * (1 - smooth(sp.s1 - w, sp.s1 + w, s)));
      return m;
    };
    const pinchAt = (s) => {
      let m = 0;
      for (let k = 1; k < bounds.length - 1; k++) m += Math.exp(-(((s - bounds[k]) / w) ** 2));
      return 1 - pk * Math.min(1, m);
    };
    const sec = (s) => {
      const [a0, b0] = section(s, 'A');
      const m = word.includes('B') ? bw(s) : 0;
      let a = a0; let b = b0;
      if (m > 0) { const [a1, b1] = section(s, 'B'); a = a0 + (a1 - a0) * m; b = b0 + (b1 - b0) * m; }
      const p = pinchAt(s);
      return [Math.max(1e-3, a * p), Math.max(1e-3, b * p)];
    };
    const [am, bm] = sec(0.5);
    const sideMul = (ctx.perf || ctx.multi) ? 0.55 : 0.75;
    const sides = Math.max(6, Math.round(fam.sides * sideMul));
    const geo = loftPath(path, { segs: Math.max(8, Math.ceil(total * 1.0)), sides, section: sec, prof: fam.prof, swap: am > bm, crown: profile === 'band' ? 'z' : 'y' });
    return { geos: [geo], spans };
  }
  const geos = []; const spans = [];
  let acc = 0;
  word.forEach((kind, i) => {
    const s0 = acc / sum + (i ? joint / 2 : 0);
    acc += wts[i];
    const s1 = acc / sum - (i < word.length - 1 ? joint / 2 : 0);
    const len = path.length * (s1 - s0);
    const frameAt = (u) => ({ ...path.frameAt(s0 + (s1 - s0) * u), len });
    let mod = kit && (kitModule(`mod_${kit}_${kind}`) || kitModule(`mod_${kit}_A`));
    let k2 = kind;
    if (mod) {
      ctx.kitSource = 'blender';
      if (kitModule(`mod_${kit}_${kind}`)) k2 = 'A'; // authored B already carries its knuckle
    } else {
      mod = straightModule(PROFILE[profile] ? profile : 'band', Math.max(3, Math.ceil(total * (s1 - s0))));
    }
    geos.push(bendModule(mod, frameAt, (u) => section(s0 + (s1 - s0) * u, k2), { s0: s0 * path.length, span: len, plen: path.length, closed: !!(path.closedLoop || (path.ring && (path.ring.closed || (path.ring.a1 - path.ring.a0) > TAU - 0.5))), crown: (PROFILE[profile] ? profile : 'band') === 'band' ? 'z' : 'y', kind: k2 === 'B' ? 2 : 1 }));
    spans.push({ s0, s1, kind });
  });
  return { geos, spans };
}

/** Back-compat helper: curve control points → swept modules. */
function pathModules(ctx, pts, { kit = null, modules = 6, joint = 0.012, up, section, profile = 'band', segs = 72 }) {
  return sweepPath(ctx, curvePath(pts, up), { kit, profile, modules, joint, section, segs }).geos;
}


/* ===================== Grammar (crop-circle layout math) ===================== */

const MOTIFS = ['radial', 'concentric', 'spiral', 'polyNest', 'dumbbell'];

/** Per-seed plan: motif family, N-fold order, phase. Everything snaps to it. */
function makeGrammar(key, seed) {
  const rnd = mulberry32((seed ^ hashStr(key + ':grammar') ^ 0x9e3779b9) >>> 0);
  return {
    motif: pick(MOTIFS, rnd),
    fold: pick([5, 6, 7, 8], rnd),
    az0: rnd() * TAU,
  };
}

/** Fold-snapped azimuths on a ring (crop-circle radial grammar). */
function foldAngles(G, n = G.fold, phase = 0) {
  return Array.from({ length: n }, (_, i) => G.az0 + phase + (i / n) * TAU);
}

function inArc(th, ring, margin = 0.12) {
  if (!ring || ring.closed) return true;
  const span = ring.a1 - ring.a0;
  const d = (((th - ring.a0) % TAU) + TAU) % TAU;
  return d >= margin && d <= span - margin;
}

function ringPoint(ring, th, radius = ring.radius, lift = 0) {
  const y = (ring.y ? ring.y(th) : 0) + lift;
  if (ring.r && radius === ring.radius) radius *= ring.r(th);
  return new V3(Math.cos(th) * radius, y, Math.sin(th) * radius).applyMatrix4(ring.F);
}

/** Thickness ladder: one primary dimension, everything else by 1/φⁿ. */
const ladder = (T0) => [T0, T0 / PHI, T0 / (PHI * PHI), T0 / (PHI * PHI * PHI)];

/* ===================== Ring gestures on the sweep kernel ===================== */

/** Thin single-span broken ring (secondary hairlines). section(t, θ) → [a, b]. */
function sweptRing(ctx, { F, radius, gap, phase, y = null, section, segs = 72, profile = 'oct' }) {
  const a0 = phase + gap / 2; const a1 = phase + TAU - gap / 2;
  const path = ringPath({ F, radius, a0, a1, y });
  const { geos } = sweepPath(ctx, path, { profile: typeof profile === 'string' ? profile : 'oct', modules: 1, segs, section: (s) => section(s, path.theta(s)) });
  return { geo: geos[0], ring: path.ring };
}

/**
 * Segmented hard-surface ring: broken ring cut into Fibonacci-rhythm modules
 * (A long, B short knuckle) with expansion joints; Blender band/deck/blade
 * modules bent onto it when loaded. section(t, θ, kind) → [axial, radial].
 */
function segmentedRing(ctx, { F, radius, gap, phase, y = null, r = null, roll = null, section, profile = 'band', kit = null, modules = 8, joint = 0.022, segs = 80 }) {
  const a0 = phase + gap / 2; const a1 = phase + TAU - gap / 2;
  const path = ringPath({ F, radius, a0, a1, y, r, roll });
  const { geos, spans } = sweepPath(ctx, path, {
    kit, profile, modules, joint: (joint * (ctx.lang?.joint || 1)) / (a1 - a0), segs,
    section: (s, kind) => section(s, path.theta(s), kind),
  });
  return { geos, spans, path, ring: path.ring };
}

/** Knuckle modules: soft vertebrae swell (gentle — never crude segmented slabs). */
const knuckle = (kind, a, b) => (kind === 'B' ? [a * 0.92, b * 1.14] : [a, b]);


/* ===================== PRIMARY GESTURE POOL ===================== */
/*
 * Free pool — NOT keyed to star types. Seed picks one gesture per star.
 * Hard rule (user): no vertical stepped spines / "lightning-bamboo" twin
 * poles / up-down tapering towers, no hats, no brick slabs. ALSO banned:
 * coaxial parallel twin rings + vertical panel walls enclosing a glowing
 * tube (sleeve / barrel silhouette). Prefer open arcs, broken rings, offset
 * / asymmetric shells, lateral sprawl — 360° readable, never a closed cuff.
 * Rings, ribbons, shells, petals, gores, drapes, branching deltas — grown.
 */

/** Instance a fused pod (civ hub module) at P, long axis along T. */
function podAt(ctx, P, T, U, len, a, b) {
  // Enforce streamwise hub: long along T, thin cross — never a cube lump.
  const L = Math.max(len, Math.max(a, b) * 2.8);
  const aa = Math.min(a, L * 0.22);
  const bb = Math.min(b, L * 0.22);
  // Soft: organic pod. Hard: major-language band/deck/blade module (not clamp cube).
  const mod = ctx.style === 'hard'
    ? (ctx.lang.major?.kit === 'deck' ? 'deck_B' : ctx.lang.major?.kit === 'blade' ? 'blade_A' : 'band_B')
    : ctx.lang.pod;
  return instancePoint(mod, P, T, U, [L, aa, bb]);
}

/** Saddle band — continuous Hadid ribbon: elegant fat cross-section, soft φ rhythm. */
function primSaddleBand(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.95, 1.3), rr(rnd, -0.7, 0.7), rr(rnd, -0.15, 0.15));
  const saddle = R * rr(rnd, 0.08, 0.14);
  const hy = hills(rnd, saddle * 0.35, [3, 5]);
  const hr = hills(rnd, 0.03, [2, 3]);
  const br = breath(rnd, 0.14);
  const roll = bank(rnd, 0.26);
  // fewer modules → continuous sweep; fat elegant section (not empty thin ribbon)
  const { geos, ring } = segmentedRing(ctx, {
    F, radius: R, gap: rr(rnd, 0.75, 1.2), phase: G.az0,
    y: (th) => saddle * Math.cos(2 * (th - G.az0)) + hy(th),
    r: (th) => 1 + hr(th),
    roll, ...ctx.lang.major, modules: 5, joint: 0.01,
    section: (t, th, kind) => {
      const k = flowEnd(t, 0.18, 0.06) * br(t);
      const h = 0.55 + 0.45 * Math.cos(2 * (th - G.az0) + 0.4 * Math.sin(th));
      // tall soft band × wide deck — massed silhouette
      return knuckle(kind, (R / PHI ** 3.4) * (0.55 + 0.45 * h) * k, T[0] * PHI * 1.15 * k * (1.25 - 0.25 * h));
    },
  });
  return { geos, ring, axis: ring.axis, label: 'saddleBand' };
}

/** Crossed bands — two living bands fused by pods; fat continuous arcs, not sticks. */
function primCrossedBands(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 1.0, 1.35), rr(rnd, -0.6, 0.6));
  const mk = (amp) => { const h = hills(rnd, amp, [2, 3]); return (th) => h(th) * Math.sin(th) ** 2; };
  const yA = mk(R * 0.07); const yB = mk(R * 0.06);
  const brA = breath(rnd, 0.14); const brB = breath(rnd, 0.14);
  const bandSec = (w, br, fat) => (t, th, kind) => {
    const k = flowEnd(t, 0.16, 0.07) * br(t) * (0.82 + 0.18 * Math.cos(th) ** 2);
    return knuckle(kind, w * k * fat, T[0] * 1.55 * k * fat);
  };
  const A = segmentedRing(ctx, { F, radius: R, gap: rr(rnd, 0.65, 1.05), phase: G.az0, y: yA, roll: bank(rnd, 0.2), ...ctx.lang.major, modules: 5, joint: 0.01, section: bandSec(R / PHI ** 3.8, brA, 1.15) });
  const F2 = F.clone().multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2 + rr(rnd, -0.25, 0.25)));
  const B = segmentedRing(ctx, {
    F: F2, radius: R * 0.965, gap: rr(rnd, 0.85, 1.25), phase: G.az0 + Math.PI, y: yB, roll: bank(rnd, 0.2), ...ctx.lang.major, modules: 4, joint: 0.01,
    section: bandSec(R / PHI ** 4.4, brB, 1.0),
  });
  const instances = [];
  for (const th of [0, Math.PI]) {
    if (!inArc(th, A.ring, 0.15) || !inArc(th, B.ring, 0.15)) continue;
    const pa = ringPoint(A.ring, th); const pb = ringPoint(B.ring, th);
    const P = pa.clone().add(pb).multiplyScalar(0.5);
    const Tn = ringPoint(A.ring, th + 1e-3).sub(pa).normalize();
    const h = T[0] * PHI ** 2.6;
    // point (hub) at crossings — 点线面 hierarchy: pods only where lines meet
    instances.push(podAt(ctx, P, Tn, A.ring.axis, h * 2.8, h * 1.25, T[0] * PHI * 1.3));
  }
  return { geos: [...A.geos, ...B.geos], ring: A.ring, rings: [A.ring, B.ring], axis: A.ring.axis, instances, label: 'crossedBands' };
}

/**
 * Mountain shell — Berkey intentional massing: ONE continuous outer leaf +
 * one offset under-plate with deep recess (not 3 seamed slab bands).
 */
function primMountainShell(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const el = rr(rnd, -0.1, 0.45);
  const az = (rnd() < 0.5 ? 0 : Math.PI) + rr(rnd, -0.55, 0.55);
  const c = new V3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).normalize();
  const A = rr(rnd, 0.82, 0.94);
  const ecc = rr(rnd, 0.48, 0.62);
  const psiLong = rr(rnd, 0, TAU);
  const h1 = rr(rnd, 0, TAU); const h2 = rr(rnd, 0, TAU);
  const outline = (psi) => clamp(A * (1 + ecc * Math.cos(psi - psiLong) + 0.14 * Math.cos(2 * (psi - psiLong))
    + 0.06 * Math.cos(3 * (psi - psiLong) + h1) + 0.03 * Math.cos(5 * psi + h2)), 0.32, 1.55);
  const slitW = rr(rnd, 0.55, 0.9);
  const slitAt = psiLong + Math.PI;
  const oc = rr(rnd, 0.18, 0.26);
  const uu = (sg) => (sg - oc) / (1 - oc);
  const geos = [];
  // SURFACE: continuous outer mass (no band seams)
  geos.push(...shellSurface({
    R: R * 0.98, c, outline,
    s0: oc, s1: 1,
    psi0: slitAt + slitW / 2, psiSpan: TAU - slitW,
    lift: (sg, psi) => { const u = uu(sg); return 0.045 * Math.pow(Math.sin(Math.PI * u), 0.85) * (0.55 + 0.45 * Math.cos(psi - psiLong))
      + 0.2 * u * u * u * Math.pow(Math.max(0, Math.cos(psi - psiLong)), 2)
      + 0.022 * Math.sin(2 * psi + h1) * Math.sin(Math.PI * u); },
    thick: (sg, v) => T[0] * (0.38 + 0.72 * Math.pow(Math.sin(Math.PI * uu(sg)), 0.55))
      * (0.4 + 0.6 * Math.pow(Math.sin(Math.PI * v), 0.35)),
    segS: perf ? 5 : 8, segP: perf ? 28 : 48,
  }));
  // Berkey under-plate: smaller, azimuth-offset, deep recess — intentional hierarchy
  const c2 = c.clone().applyAxisAngle(anyPerp(c), rr(rnd, 0.18, 0.38)).normalize();
  const A2 = A / Math.sqrt(PHI);
  const psi2 = psiLong + rr(rnd, 0.45, 0.95) * (rnd() < 0.5 ? 1 : -1);
  const outline2 = (psi) => clamp(A2 * (1 + ecc * 0.85 * Math.cos(psi - psi2) + 0.1 * Math.cos(2 * (psi - psi2))), 0.28, 1.3);
  geos.push(...shellSurface({
    R: R * 0.88, c: c2, outline: outline2,
    s0: oc + 0.06, s1: 0.92,
    psi0: slitAt + slitW / 2 + 0.15, psiSpan: TAU - slitW - 0.35,
    lift: (sg, psi) => { const u = uu(sg); return -0.04 * u - 0.02 * Math.sin(Math.PI * u); }, // recess depth
    thick: (sg, v) => T[1] * (0.45 + 0.7 * Math.pow(Math.sin(Math.PI * uu(sg)), 0.55))
      * (0.45 + 0.55 * Math.pow(Math.sin(Math.PI * v), 0.4)),
    segS: perf ? 4 : 7, segP: perf ? 22 : 40,
  }));
  // optional third nest (φ²) — quality, not noise
  if (rnd() < 0.55) {
    const c3 = c.clone().applyAxisAngle(anyPerp(c), rr(rnd, -0.45, -0.2)).normalize();
    const A3 = A / PHI;
    const psi3 = psiLong + Math.PI * rr(rnd, 0.3, 0.7);
    geos.push(...shellSurface({
      R: R * 0.72, c: c3,
      outline: (psi) => clamp(A3 * (0.7 + 0.45 * Math.pow(Math.max(0, Math.cos(psi - psi3)), 1.1)), 0.25, 1.1),
      s0: 0.22, s1: 0.88, psi0: psi3 - 0.7, psiSpan: rr(rnd, 1.3, 1.9),
      lift: (u) => -0.03 * Math.sin(Math.PI * u),
      thick: (u) => T[1] * (0.35 + 0.65 * Math.sin(Math.PI * u)),
      segS: perf ? 4 : 6, segP: perf ? 14 : 24,
    }));
  }
  const { t1, t2 } = tangentBasis(c);
  const sockets = [];
  for (let k = 0; k < 12; k++) {
    const psi = slitAt + slitW / 2 + ((TAU - slitW) * (k + 0.5)) / 12;
    const rho = outline(psi) * 0.94;
    const d = c.clone().multiplyScalar(Math.cos(rho)).addScaledVector(t1, Math.cos(psi) * Math.sin(rho)).addScaledVector(t2, Math.sin(psi) * Math.sin(rho));
    sockets.push({ P: d.multiplyScalar(R), N: d.clone().normalize(), kind: 'rim' });
  }
  return { geos, axis: c, shell: { c, A, psiLong }, sockets, label: 'mountainShell' };
}

/** Accretion ribbon — wide streamlined deck: continuous sweep, massed section. */
function primAccretionRibbon(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.3, 0.6), rr(rnd, 0, TAU), rr(rnd, -0.1, 0.1));
  const warp = R * rr(rnd, 0.045, 0.08);
  const hy = hills(rnd, R * 0.03, [2, 3, 5]);
  const hr = hills(rnd, 0.035, [2, 3]);
  const br = breath(rnd, 0.16);
  const { geos, ring } = segmentedRing(ctx, {
    F, radius: R * 1.02, gap: rr(rnd, 0.55, 0.9), phase: G.az0,
    y: (th) => warp * Math.sin(th - G.az0 * 0.5) + hy(th),
    r: (th) => 1 + hr(th),
    roll: bank(rnd, 0.14),
    ...ctx.lang.major, modules: 6, joint: 0.01,
    section: (t, th, kind) => {
      const k = flowEnd(t, 0.14, 0.07);
      // fat wing-deck: tall a × wide b — never empty hairline
      const [a, b] = [T[0] * PHI * 1.45 * k * (0.75 + 0.25 * br(t + 0.3)), (R / PHI ** 2.7) * (0.78 + 0.22 * Math.cos(3 * th + 0.5 * Math.sin(th))) * k * br(t)];
      return kind === 'B' ? [a * 1.18, b * 0.92] : [a, b];
    },
  });
  return { geos, ring, axis: ring.axis, label: 'accretionRibbon' };
}

/**
 * Broken ribbon — wide lens blade + optional Berkey under-ribbon (massed pair).
 * Avoids empty single-hairline silhouette.
 */
function primBrokenRibbon(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.42, 0.7), rr(rnd, 0, TAU), rr(rnd, -0.08, 0.08));
  const hy = hills(rnd, R * 0.05, [2, 3]);
  const br = breath(rnd, 0.18);
  const { geos: g0, ring } = segmentedRing(ctx, {
    F, radius: R * 1.08, gap: rr(rnd, 0.95, 1.5), phase: G.az0,
    y: hy, roll: bank(rnd, 0.24),
    ...ctx.lang.major, modules: 4, joint: 0.014,
    section: (t) => {
      const k = flowEnd(t, 0.22, 0.04) * br(t);
      // wide elegant blade foil (anti-simple thin strip)
      return [T[0] * PHI * 1.7 * k, (R / PHI ** 2.65) * (0.75 + 0.3 * Math.sin(Math.PI * t)) * k];
    },
  });
  const geos = [...g0];
  // under-ribbon: intentional Berkey stack (φ thinner, parallel offset) — surface hierarchy
  if (rnd() < 0.7) {
    const F2 = F.clone().multiply(new THREE.Matrix4().makeTranslation(0, -T[0] * PHI * 1.2, 0));
    const br2 = breath(rnd, 0.2);
    const B = segmentedRing(ctx, {
      F: F2, radius: R * 1.02, gap: rr(rnd, 1.1, 1.7), phase: G.az0 + rr(rnd, 0.15, 0.4),
      y: (th) => hy(th) * 0.6, roll: bank(rnd, 0.18),
      ...ctx.lang.major, modules: 3, joint: 0.014,
      section: (t) => {
        const k = flowEnd(t, 0.2, 0.06) * br2(t);
        return [T[1] * PHI * 1.25 * k, (R / PHI ** 3.15) * (0.7 + 0.35 * Math.sin(Math.PI * t)) * k];
      },
    });
    geos.push(...B.geos);
  }
  return { geos, ring, axis: ring.axis, label: 'brokenRibbon', wellArm: true };
}

/** Spiral well-arm — fat log-spiral continuous sweep into the well. */
function primSpiralWellArm(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.35, 0.8), rr(rnd, 0, TAU), rr(rnd, -0.15, 0.15));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const arms = rnd() < 0.4 ? 2 : 1;
  const rOut = R * 1.18; const rIn = R * 0.36;
  const turns = rr(rnd, 1.0, 1.3);
  const b = Math.log(rOut / rIn) / (turns * TAU);
  const well = R * rr(rnd, 0.22, 0.38) * (rnd() < 0.5 ? 1 : -1);
  const rip = R * rr(rnd, 0.018, 0.035); const ripP = rnd() * TAU;
  const geos = []; const sockets = [];
  for (let a = 0; a < arms; a++) {
    const th0 = G.az0 + a * Math.PI;
    const pts = [];
    for (let k = 0; k <= 72; k++) {
      const ph = (k / 72) * turns * TAU;
      const r = rOut * Math.exp(-b * ph);
      const y = -well * Math.pow((rOut - r) / (rOut - rIn), 1.5) + rip * Math.sin(1.6 * ph + ripP + a);
      pts.push(new V3(Math.cos(th0 + ph) * r, y, Math.sin(th0 + ph) * r).applyMatrix4(F));
    }
    for (let k = 0; k < 16; k += 4) sockets.push(socketFrom(pts[k], pts[k + 1], axis));
    const br = breath(rnd, 0.12);
    geos.push(...pathModules(ctx, pts, {
      ...ctx.lang.major, modules: ctx.multi ? 2 : 5, up: () => axis, segs: tessSegs(ctx, 96, 12),
      section: (t, kind) => {
        const k = (0.32 + 0.68 * Math.pow(1 - t, 0.7)) * (1 + 0.45 * Math.exp(-((t / 0.05) ** 2)))
          * taper(Math.min(t, 0.5), 0.03, 0.6) * (1 - 0.7 * smooth(0.86, 1, t)) * br(t);
        const s = arms === 2 ? 0.9 : 1.2;
        // fat continuous arm — deck section, never stick
        const sa = T[0] * PHI * 1.25 * k; const sb = T[0] * PHI ** 3.6 * k * s;
        return kind === 'B' ? [sa * 1.18, sb * 0.92] : [sa, sb];
      },
    }));
  }
  const ring = { F, axis, radius: rOut, a0: G.az0 + 0.3, a1: G.az0 + TAU - 0.3, y: null, closed: false, virtual: true };
  return { geos, ring, axis, sockets, label: 'spiralWellArm' };
}

/**
 * Cleft lantern — open fat crescents + few massed tendrils + one shell leaf.
 * 点线面: surfaces (crescents/leaf) dominate; lines (tendrils) sparse; pods none.
 */
function primHyperboloidLantern(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const F0 = frameFrom(rr(rnd, 0.35, 0.95), rr(rnd, 0, TAU), rr(rnd, -0.25, 0.25));
  const m0 = new V3(0, 1, 0).transformDirection(F0);
  const geos = [];
  const rings = [];
  const nArc = rnd() < 0.35 ? 3 : 2;
  const azBias = G.az0 + rr(rnd, -0.4, 0.4);
  for (let i = 0; i < nArc; i++) {
    const tilt = rr(rnd, 0.35, 0.95) * (i % 2 ? -1 : 1) + rr(rnd, -0.2, 0.2);
    const yaw = azBias + i * (TAU / nArc) * rr(rnd, 0.55, 0.85) + rr(rnd, -0.35, 0.35);
    const roll = rr(rnd, -0.35, 0.35);
    const Fi = frameFrom(tilt, yaw, roll);
    const offR = R * rr(rnd, 0.12, 0.32) * (i === 0 ? 0.35 : 1);
    const offAz = yaw + rr(rnd, -0.6, 0.6);
    const elev = R * rr(rnd, -0.22, 0.28) * (i === 0 ? 0.4 : 1);
    const pos = new V3(Math.cos(offAz) * offR, elev, Math.sin(offAz) * offR).applyMatrix4(F0);
    const Fr = Fi.clone().setPosition(pos);
    const rad = R * (i === 0 ? rr(rnd, 0.95, 1.12) : i === 1 ? rr(rnd, 0.72, 0.95) : rr(rnd, 0.55, 0.78));
    const span = rr(rnd, 1.0, 1.6);
    const gap = TAU - span;
    const phase = azBias + i * 1.1 + rr(rnd, -0.4, 0.4);
    const hy = hills(rnd, rad * 0.06, [2, 3]);
    const br = breath(rnd, 0.14);
    const { geos: rg, ring } = segmentedRing(ctx, {
      F: Fr, radius: rad, gap, phase, y: hy, roll: bank(rnd, 0.2),
      ...ctx.lang.major, modules: i === 0 ? 5 : 3, joint: 0.01,
      section: (t, th, kind) => {
        const k = flowEnd(t, 0.14, 0.1) * br(t);
        const fat = i === 0 ? 1.35 : 1.05;
        // fat crescent — R/φ^3.4 primary (was ~φ^4.8 empty sticks)
        return knuckle(kind, (R / PHI ** (3.4 + i * 0.35)) * k * fat, T[Math.min(i, 2)] * 1.45 * k);
      },
    });
    geos.push(...rg);
    rings.push(ring);
  }
  // LINE accent: 1–2 fat bowed tendrils (quality > quantity)
  const nTend = rnd() < 0.55 ? 2 : 1;
  const A = rings[0]; const B = rings[Math.min(1, rings.length - 1)];
  for (let k = 0; k < nTend; k++) {
    const u = (k + 0.5) / nTend;
    const thA = A.a0 + (A.a1 - A.a0) * (0.2 + 0.6 * u) + rr(rnd, -0.06, 0.06);
    const thB = B.a0 + (B.a1 - B.a0) * (0.25 + 0.5 * ((u + 0.35) % 1)) + rr(rnd, -0.06, 0.06);
    if (!inArc(thA, A, 0.05) || !inArc(thB, B, 0.05)) continue;
    const p0 = ringPoint(A, thA);
    const p1 = ringPoint(B, thB);
    const mid = p0.clone().add(p1).multiplyScalar(0.5);
    const out = mid.clone().normalize();
    const side = new V3().crossVectors(A.axis, out).normalize();
    const len = p0.distanceTo(p1);
    const bow = out.multiplyScalar(len * rr(rnd, 0.22, 0.4))
      .addScaledVector(side, len * rr(rnd, -0.28, 0.28))
      .addScaledVector(m0, len * rr(rnd, -0.12, 0.12));
    const pts = [];
    for (let s = 0; s <= 20; s++) {
      const t = s / 20;
      pts.push(p0.clone().lerp(p1, t).addScaledVector(bow, Math.sin(Math.PI * t)));
    }
    const up = () => side;
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 14 : 28, up, profile: 'oct',
      section: (t) => {
        const k = flowEnd(t, 0.16, 0.12) * (0.6 + 0.4 * Math.sin(Math.PI * t));
        // chunky tendril (T0 ladder), not hairline T[2]/T[3]
        return [T[0] * 0.85 * k, T[1] * PHI * k];
      },
    }));
  }
  // SURFACE: soft offset shell leaf — mass without closing sleeve
  if (rnd() < 0.8) {
    const edge = ORGANIC[ctx.lang.family].edge;
    const c = m0.clone().applyAxisAngle(anyPerp(m0), rr(rnd, 0.55, 1.1)).normalize();
    const Alob = rr(rnd, 0.6, 0.82);
    const ph = azBias + rr(rnd, 0.4, 1.8);
    geos.push(...shellSurface({
      R: R * rr(rnd, 0.88, 1.02), c,
      outline: (psi) => Alob * (0.55 + 0.45 * Math.pow(Math.max(0, Math.cos(psi - ph)), 1.25)),
      s0: 0.08, s1: 0.9, psi0: ph - 0.95, psiSpan: rr(rnd, 1.5, 2.15),
      lift: (u) => 0.07 * Math.sin(Math.PI * u),
      thick: (u) => T[0] * (0.35 + 0.75 * Math.sin(Math.PI * u)),
      segS: perf ? 6 : 10, segP: perf ? 14 : 24, edge,
    }));
  }
  return {
    geos, ring: rings[0], rings, axis: m0, label: 'hyperboloidLantern',
    sleeveRisk: false,
  };
}

/** Möbius band — continuous fat band with π roll; elegant section, soft rhythm. */
function primMobiusBand(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.6, 1.2), rr(rnd, 0, TAU), rr(rnd, -0.2, 0.2));
  const turns = rnd() < 0.7 ? 0.5 : 1;
  const r0 = rr(rnd, 0, Math.PI);
  const hy = hills(rnd, R * 0.055, [2, 3]);
  const hr = hills(rnd, 0.028, [3]);
  const br = breath(rnd, 0.14);
  const { geos, ring } = segmentedRing(ctx, {
    F, radius: R * 1.04, gap: rr(rnd, 0.65, 1.05), phase: G.az0,
    y: hy, r: (th) => 1 + hr(th),
    roll: (u) => r0 + TAU * turns * (u + 0.06 * Math.sin(TAU * u)),
    ...ctx.lang.major, modules: 5, joint: 0.01,
    section: (t, th, kind) => {
      const k = flowEnd(t, 0.16, 0.06) * br(t);
      return knuckle(kind, (R / PHI ** 3.5) * k * (0.65 + 0.35 * Math.cos(TAU * t * turns)), T[0] * 1.5 * k);
    },
  });
  return { geos, ring, axis: ring.axis, label: 'mobiusBand' };
}

/** Eccentric orbit — Kepler band, swollen periapsis, fat continuous sweep. */
function primEccentricOrbit(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.4, 1.1), rr(rnd, 0, TAU), rr(rnd, -0.2, 0.2));
  const e = rr(rnd, 0.22, 0.34);
  const p = R * 1.05 * (1 - e * e) / (1 - e * 0.2);
  const hy = hills(rnd, R * 0.06, [2, 3]);
  const br = breath(rnd, 0.12);
  const { geos, ring } = segmentedRing(ctx, {
    F, radius: R, gap: rr(rnd, 0.55, 0.95), phase: G.az0 + Math.PI,
    r: (th) => (p / (1 + e * Math.cos(th - G.az0))) / R,
    y: (th) => hy(th) * (0.5 - 0.5 * Math.cos(th - G.az0)),
    roll: bank(rnd, 0.18),
    ...ctx.lang.major, modules: 5, joint: 0.01,
    section: (t, th, kind) => {
      const k = flowEnd(t, 0.18, 0.06) * br(t);
      const near = 0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.cos(th - G.az0), 1.5);
      return knuckle(kind, (R / PHI ** 3.15) * near * k, T[0] * (1.35 + 0.65 * near) * k);
    },
  });
  ring.ecc = true;
  return { geos, ring, axis: ring.axis, label: 'eccentricOrbit' };
}

/* ---------- v5 organic gestures (polished: intentional Berkey massing) ---------- */

/**
 * Layered opening shells — quality Berkey hierarchy: fewer lobes, thicker mass,
 * 2 clusters max, φ nest under primary only. Surfaces dominate; hinge ring = line.
 */
function primLotusShell(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const F = frameFrom(rr(rnd, 0.28, 0.85), rr(rnd, 0, TAU), rr(rnd, -0.3, 0.3));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const edge = ORGANIC[ctx.lang.family].edge;
  const chir = rnd() < 0.5 ? 1 : -1;
  const twist = rr(rnd, 0.18, 0.5) * chir;
  const geos = []; const sockets = [];

  // Quality > quantity: 4–6 lobes → 2 asymmetric MODULE clusters.
  // Gaps are tight φ-module joints (architectural), not random cavity bites.
  const budget = Math.max(4, Math.min(G.fold - 1, 6));
  const nClusters = 2;
  const clusters = [];
  let left = budget;
  let azCursor = G.az0 + rr(rnd, -0.25, 0.25);
  for (let c = 0; c < nClusters; c++) {
    const share = c === 0 ? rr(rnd, 0.55, 0.7) : 1;
    const nL = c === nClusters - 1 ? left : Math.max(2, Math.min(left - 2, Math.round(left * share)));
    left -= nL;
    const span = rr(rnd, 1.05, 1.55) * (0.6 + 0.45 * (nL / budget));
    const gap = rr(rnd, 0.22, 0.48); // module seam, not a crude wedge bite
    clusters.push({
      n: nL,
      az0: azCursor,
      span,
      sc: c === 0 ? 1 : 1 / Math.sqrt(PHI),
      elev: c === 0 ? rr(rnd, -0.05, 0.06) : rr(rnd, 0.06, 0.16),
      a0: c === 0 ? rr(rnd, -1.05, -0.88) : rr(rnd, -1.0, -0.85),
      a1: c === 0 ? rr(rnd, 0.22, 0.4) : rr(rnd, 0.28, 0.48),
      thI: c === 0 ? 0 : 1,
      curl: c === 0 ? rr(rnd, 0.08, 0.16) : rr(rnd, 0.05, 0.12), // less organic curl
      cup: c === 0 ? rr(rnd, 0.04, 0.09) : rr(rnd, 0.05, 0.1),   // flatten blob cupping
      wid: c === 0 ? rr(rnd, 1.05, 1.28) : rr(rnd, 0.95, 1.18),
    });
    azCursor += span + gap;
  }

  const placeLobe = (cl, k, opts = {}) => {
    const t = (k + 0.5) / cl.n;
    const gold = (k * (PHI - 1)) % 1;
    const uLoc = clamp(t * 0.55 + gold * 0.45 + rr(rnd, -0.04, 0.04), 0.04, 0.96);
    const phiK = cl.az0 + uLoc * cl.span + (opts.dAz || 0);
    const jit = rr(rnd, 0.92, 1.1) * (opts.scMul || 1);
    const tilt = rr(rnd, -0.08, 0.08) + (opts.tilt || 0);
    const wid = cl.wid * rr(rnd, 0.9, 1.15) * (opts.widMul || 1);
    const curl = cl.curl * rr(rnd, 0.8, 1.15);
    const cup = cl.cup * rr(rnd, 0.85, 1.15);
    const a0 = cl.a0 + cl.elev + tilt * 0.25 + (opts.da0 || 0);
    const a1 = cl.a1 + cl.elev * 0.35 + tilt * 0.55 + (opts.da1 || 0);
    const RR = R * cl.sc * jit;
    const th = T[cl.thI] * 0.95 * (opts.thMul || 1); // thicker massed lobes
    const psiBase = (cl.span / Math.max(cl.n * 0.5, 1.1)) * wid;
    const fn = (u, v) => {
      const w = 2 * v - 1;
      const al = a0 + (a1 - a0) * u;
      const rad = RR * (0.7 + 0.32 * u);
      // plate-like radial growth (less organic curl → sharper facade read)
      let rho = rad * Math.cos(al) + curl * RR * Math.pow(u, 2.6);
      let y = rad * Math.sin(al) - 0.18 * curl * RR * Math.pow(u, 3.2);
      // flatter module width (less petal blob) + slight panel facet on v
      const lobe = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.85)), 0.65);
      const facet = 1 - 0.08 * Math.abs(w); // soft panel crease across width
      const psi = Math.max(0.03, psiBase * (0.72 + 0.35 * lobe) * facet);
      const az = phiK + w * psi + twist * u * u * 0.25;
      const cupAmt = cup * w * w * Math.sin(Math.PI * u);
      rho *= 1 + cupAmt;
      y += cupAmt * RR * 0.35;
      return new V3(Math.cos(az) * rho, y, Math.sin(az) * rho).applyMatrix4(F);
    };
    // sharp rim edges → kitbash plate readability (not soft blob silhouette)
    geos.push(...thickSurface(fn, {
      segU: perf ? 12 : 24, segV: perf ? 8 : 14, edge: 'sharp',
      thick: (u) => th * (1.35 - 0.65 * u),
      edges: { u0: false, u1: true, v0: true, v1: true },
    }));
    return fn;
  };

  clusters.forEach((cl, ci) => {
    for (let k = 0; k < cl.n; k++) {
      const fn = placeLobe(cl, k);
      if (ci === 0 && (k === 0 || k === cl.n - 1 || k === (cl.n >> 1))) {
        const P = fn(0.88, 0.5);
        sockets.push({ P, N: P.clone().sub(axis.clone().multiplyScalar(P.dot(axis))).normalize(), kind: 'rim' });
      }
    }
    // Intentional under-layer only on primary cluster (Berkey nest, not noise)
    if (ci === 0) {
      const underN = Math.min(2, Math.max(1, Math.floor(cl.n / PHI)));
      for (let k = 0; k < underN; k++) {
        placeLobe(cl, k + 0.45, {
          scMul: 1 / PHI,
          widMul: rr(rnd, 1.2, 1.45),
          thMul: 0.85,
          da0: rr(rnd, -0.1, 0.0),
          da1: rr(rnd, 0.05, 0.14),
          dAz: rr(rnd, -0.08, 0.08),
        });
      }
      if (rnd() < 0.55) {
        placeLobe(cl, 0.7, {
          scMul: 1 / (PHI * PHI),
          widMul: rr(rnd, 1.25, 1.5),
          thMul: 0.7,
          da0: rr(rnd, -0.12, -0.02),
          da1: rr(rnd, 0.08, 0.18),
          dAz: rr(rnd, -0.1, 0.1),
        });
      }
    }
  });

  // LINE: incomplete hinge ring under main cluster
  const cl0 = clusters[0];
  const rad0 = R * 0.68;
  const Fc = F.clone().multiply(new THREE.Matrix4().makeTranslation(0, rad0 * Math.sin(cl0.a0 + 0.08), 0));
  const br = breath(rnd, 0.12);
  const calyxGap = Math.max(1.4, TAU - cl0.span - rr(rnd, 0.2, 0.55));
  const calyx = segmentedRing(ctx, {
    F: Fc,
    radius: rad0 * Math.max(0.35, Math.cos(cl0.a0 + 0.08)) * 1.02,
    gap: calyxGap,
    phase: cl0.az0 + cl0.span * 0.5 + Math.PI,
    ...ctx.lang.major,
    modules: 2, joint: 0.012,
    section: (t, th, kind) => { const k = flowEnd(t, 0.12, 0.14) * br(t); return knuckle(kind, T[0] * 1.1 * k, T[1] * PHI * k); },
  });
  geos.push(...calyx.geos);
  // Slender streamwise rim plates on lobe tips (civ language) — not facade bricks.
  for (const so of sockets) {
    const N = so.N.clone().normalize();
    const Tng = new V3().crossVectors(axis, N);
    if (Tng.lengthSq() < 1e-6) Tng.crossVectors(new V3(1, 0, 0), N);
    Tng.normalize();
    const B = new V3().crossVectors(N, Tng).normalize();
    const s = rr(rnd, 0.85, 1.15);
    geos.push(plateBox(
      so.P.clone().addScaledVector(N, T[1] * 0.35 * s),
      Tng, B,
      R * rr(rnd, 0.16, 0.26) * s, // long streamwise
      T[2] * rr(rnd, 0.45, 0.7) * s,
      T[1] * rr(rnd, 0.35, 0.55) * s,
    ));
  }
  return { geos, axis, sockets, label: 'lotusShell' };
}

/**
 * Coral / river delta — controlled L-system (fold roots → φ forks), fat sections,
 * pods only at forks (点). Surfaces absent; lines = branches; points = hubs.
 */
function primCoralDelta(ctx) {
  const { R, rnd, G, T } = ctx;
  const F = frameFrom(rr(rnd, 0.3, 0.75), rr(rnd, 0, TAU), rr(rnd, -0.2, 0.2));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const nRoot = G.fold >= 7 ? 4 : 3;
  const chir = rnd() < 0.5 ? 1 : -1;
  const r0 = R * 0.4;
  const hy = hills(rnd, R * 0.025, [2, 3]);
  const geos = []; const sockets = []; const instances = [];
  const hubBr = breath(rnd, 0.12);
  // hub ring = surface-ish band (massed)
  const hub = segmentedRing(ctx, {
    F, radius: r0 * 1.02, gap: rr(rnd, 0.45, 0.7), phase: G.az0 + Math.PI / nRoot, y: hy,
    ...ctx.lang.major, modules: 4, joint: 0.012,
    section: (t, th, kind) => { const k = flowEnd(t, 0.12, 0.12) * hubBr(t); return knuckle(kind, T[0] * 1.4 * k, T[0] * PHI ** 2.0 * k); },
  });
  geos.push(...hub.geos);
  const L0 = R * rr(rnd, 0.42, 0.5);
  const wid = (k) => [T[0] * 1.35 * k, T[0] * PHI ** 3.0 * k]; // fat branches
  const toW = (p) => p.clone().applyMatrix4(F);
  const grow = (start, heading, len, gen, scale, droop0) => {
    const curv = chir * rr(rnd, 0.35, 0.65) * (gen ? 1.1 : 1);
    const n = 22; const pts = []; let x = start.x; let z = start.z;
    const ripP = rnd() * TAU;
    for (let k = 0; k <= n; k++) {
      const q = k / n;
      const hd = heading + curv * q;
      if (k) { x += Math.cos(hd) * (len / n); z += Math.sin(hd) * (len / n); }
      const y = start.y - R * 0.05 * ((droop0 + q) ** 1.6 - droop0 ** 1.6) + R * 0.01 * Math.sin(Math.PI * q) * Math.sin(ripP);
      pts.push(new V3(x, y, z));
    }
    const leaf = gen === 2;
    const kEnd = leaf ? 0.55 : 1 / Math.sqrt(PHI);
    const br = breath(rnd, 0.08);
    geos.push(...pathModules(ctx, pts.map(toW), {
      ...ctx.lang.major, modules: ctx.multi ? [2, 1, 1][gen] : [3, 2, 2][gen], up: () => axis, segs: tessSegs(ctx, [48, 32, 22][gen], 8),
      section: (t, kind) => {
        const kk = leaf ? (1 - (1 - kEnd) * t) * (1 + 0.3 * Math.sin(Math.PI * smooth(0.3, 1, t))) * taper(Math.max(t, 0.5), 0.16, 0.14) : 1 - (1 - kEnd) * t;
        const k = scale * kk * br(t) * (1 + 0.12 * Math.exp(-((t / 0.08) ** 2)));
        const [a, b] = wid(k);
        return kind === 'B' ? [a * 1.15, b * 0.92] : [a, b];
      },
    }));
    const end = pts[n]; const hdEnd = heading + curv;
    if (leaf) {
      const Pw = toW(end);
      sockets.push({ P: Pw, N: Pw.clone().sub(axis.clone().multiplyScalar(Pw.dot(axis))).normalize(), kind: 'rim' });
      return;
    }
    // POINT: fused pod only at forks (attribute-varied scale)
    const kE = scale * kEnd; const [a, b] = wid(kE);
    const Tw = new V3(Math.cos(hdEnd), 0, Math.sin(hdEnd)).transformDirection(F);
    const jit = rr(rnd, 0.9, 1.12);
    instances.push(podAt(ctx, toW(end), Tw, axis, b * 2.7 * jit, a * 1.5 * jit, b * 1.1 * jit));
    const spread = rr(rnd, 0.38, 0.55);
    const back = end.clone().add(new V3(-Math.cos(hdEnd), 0, -Math.sin(hdEnd)).multiplyScalar(b * 0.55));
    grow(back, hdEnd + chir * spread * 0.62, len / PHI, gen + 1, kE * 1.04, droop0 + 1);
    grow(back, hdEnd - chir * spread, len / PHI, gen + 1, kE * 0.86, droop0 + 1);
  };
  for (let i = 0; i < nRoot; i++) {
    const th = G.az0 + (i / nRoot) * TAU;
    const start = new V3(Math.cos(th) * r0, hy(th), Math.sin(th) * r0);
    const [a, b] = wid(1);
    instances.push(podAt(ctx, toW(start), new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(F), axis, b * 2.5, a * 1.5, b * 1.05));
    grow(start, th + chir * rr(rnd, 0.3, 0.5), L0, 0, 1, 0);
  }
  return { geos, axis, sockets, instances, label: 'coralDelta' };
}

/**
 * Droplet veil — OPEN curtain: fewer thicker gores, one calyx, optional counter.
 * Surfaces dominate; calyx = line accent.
 */
function primDropletVeil(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const F = frameFrom(rr(rnd, 0.4, 1.05), rr(rnd, 0, TAU), rr(rnd, -0.3, 0.3));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const H = R * rr(rnd, 0.7, 0.92);
  const twist = rr(rnd, 0.22, 0.55) * (rnd() < 0.5 ? 1 : -1);
  const u0 = 0.08; const u1 = 0.88; const uMax = 0.34;
  const wob = hills(rnd, 0.035, [3, 5]);
  const prof = (u) => R * 1.1 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8);
  const yOf = (u) => (u - uMax) * 2 * H;
  const edge = ORGANIC[ctx.lang.family].edge;
  const geos = [];
  // fewer gores (quality): budget 3–5 → 2 clusters; open temper trims hem density
  const openTrim = (ctx.story && ctx.story.open > 1.2) ? 1 : 0;
  const budget = Math.max(3, Math.min(G.fold - 2 - openTrim, 5));
  const nCl = 2;
  let left = budget;
  let azCursor = G.az0 + rr(rnd, -0.3, 0.3);
  const clusters = [];
  for (let c = 0; c < nCl; c++) {
    const nG = c === nCl - 1 ? left : Math.max(2, Math.round(left * rr(rnd, 0.5, 0.65)));
    left -= nG;
    const span = rr(rnd, 1.1, 1.8) * (0.55 + 0.5 * (nG / budget));
    clusters.push({
      n: nG, az0: azCursor, span,
      sc: c === 0 ? 1 : 1 / Math.sqrt(PHI),
      elev: c === 0 ? rr(rnd, -0.05, 0.1) : rr(rnd, 0.1, 0.24),
      wid: c === 0 ? rr(rnd, 1.05, 1.35) : rr(rnd, 0.95, 1.2),
    });
    azCursor += span + rr(rnd, 0.8, 1.4);
  }
  for (const cl of clusters) {
    for (let k = 0; k < cl.n; k++) {
      const t = (k + 0.5) / cl.n;
      const c0 = cl.az0 + t * cl.span + rr(rnd, -0.05, 0.05);
      const jit = rr(rnd, 0.85, 1.2) * cl.wid;
      const fn = (u, v) => {
        const uu = u0 + (u1 - u0) * u;
        const psi = (cl.span / Math.max(cl.n, 2)) * (0.6 + 0.45 * Math.pow(Math.sin(Math.PI * u), 0.85)) * jit * 0.6;
        const az = c0 + twist * (uu - 0.5) * 0.65 + (2 * v - 1) * psi;
        const rho = prof(uu) * cl.sc * (1 + wob(az) * Math.sin(Math.PI * u));
        const y = yOf(uu) + cl.elev * R * Math.sin(Math.PI * u);
        return new V3(Math.cos(az) * rho, y, Math.sin(az) * rho).applyMatrix4(F);
      };
      geos.push(...thickSurface(fn, {
        segU: perf ? 16 : 32, segV: perf ? 6 : 10, edge,
        thick: (u) => T[0] * 0.72 * cl.sc * (0.75 + 0.35 * Math.cos(TAU * u)), // thicker gores
        edges: { u0: false, u1: true, v0: true, v1: true },
      }));
    }
  }
  const cl0 = clusters[0];
  const uuRim = u0 + 0.12;
  const Fr = F.clone().multiply(new THREE.Matrix4().makeTranslation(0, yOf(uuRim), 0));
  const br = breath(rnd, 0.14);
  const calyxSpan = Math.min(cl0.span + rr(rnd, 0.15, 0.45), 2.2);
  const calyxGap = TAU - calyxSpan;
  const { geos: rg, ring } = segmentedRing(ctx, {
    F: Fr, radius: prof(uuRim) * cl0.sc * 0.98, gap: calyxGap,
    phase: cl0.az0 + cl0.span * 0.5 - calyxSpan * 0.5,
    ...ctx.lang.major, modules: 3, joint: 0.012,
    section: (t, th, kind) => { const k = flowEnd(t, 0.14, 0.1) * br(t); return knuckle(kind, T[0] * PHI * k, T[1] * k); },
  });
  geos.push(...rg);
  if (rnd() < 0.5) {
    const uu2 = u1 - 0.08;
    const yawOff = rr(rnd, 0.4, 0.9);
    const Fr2 = F.clone()
      .multiply(new THREE.Matrix4().makeTranslation(0, yOf(uu2), 0))
      .multiply(new THREE.Matrix4().makeRotationX(rr(rnd, 0.25, 0.55) * (rnd() < 0.5 ? 1 : -1)))
      .multiply(new THREE.Matrix4().makeRotationY(yawOff));
    const span2 = rr(rnd, 0.9, 1.4);
    const br2 = breath(rnd, 0.16);
    const B = segmentedRing(ctx, {
      F: Fr2, radius: prof(uu2) * rr(rnd, 0.72, 0.92), gap: TAU - span2,
      phase: cl0.az0 + Math.PI + rr(rnd, -0.5, 0.5),
      ...ctx.lang.major, modules: 2, joint: 0.012,
      section: (t, th, kind) => { const k = flowEnd(t, 0.16, 0.1) * br2(t); return knuckle(kind, T[1] * PHI * 1.1 * k, T[1] * k); },
    });
    geos.push(...B.geos);
  }
  return { geos, ring, rings: [ring], axis, label: 'dropletVeil', sleeveRisk: false };
}

/** Nautilus shell — continuous C-scroll, thicker wall, fewer growth ribs. */
function primNautilusShell(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const F = frameFrom(rr(rnd, 0.35, 0.95), rr(rnd, 0, TAU), rr(rnd, -0.3, 0.3));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const chir = rnd() < 0.5 ? 1 : -1;
  const turns = rr(rnd, 1.3, 1.6);
  const rEnd = R * rr(rnd, 0.9, 1.0); const rStart = R * 0.1;
  const b = Math.log(rEnd / rStart) / (turns * TAU);
  const ks = rr(rnd, 0.32, 0.4);
  const drop = rr(rnd, -0.22, 0.22);
  const gap0 = rr(rnd, 0.75, 1.05);
  const edge = ORGANIC[ctx.lang.family].edge;
  const C = (u) => {
    const ph = u * turns * TAU; const r = rStart * Math.exp(b * ph); const az = G.az0 + chir * ph;
    return { r, er: new V3(Math.cos(az), 0, Math.sin(az)), c: new V3(Math.cos(az) * r, drop * r, Math.sin(az) * r) };
  };
  const rhoOf = (u, r) => ks * r * (1 + 0.4 * smooth(0.84, 1, u));
  const gapOf = (u) => gap0 * (1 + 0.55 * smooth(0.78, 1, u));
  const local = (u, beta, extra = 0) => {
    const { r, er, c } = C(u);
    const rho = rhoOf(u, r) + extra;
    return c.addScaledVector(er, Math.cos(beta) * rho).addScaledVector(new V3(0, 1, 0), Math.sin(beta) * rho);
  };
  const fn = (u, v) => { const g = gapOf(u); return local(u, -Math.PI + g + (TAU - 2 * g) * v).applyMatrix4(F); };
  const geos = thickSurface(fn, {
    segU: perf ? 70 : 140, segV: perf ? 14 : 26, edge,
    thick: (u) => T[0] * 0.7 * (0.35 + 0.75 * u), // thicker wall mass
    edges: { u0: false, u1: true, v0: true, v1: true },
  });
  // growth ribs: fewer (every other fold) — line accent on surface
  const step = (TAU / G.fold) * (rnd() < 0.5 ? 2 : 1.5);
  for (let ph = step * 1.5; ph < turns * TAU * 0.97; ph += step) {
    const u = ph / (turns * TAU);
    const g = gapOf(u);
    const { r } = C(u);
    const th = T[0] * 0.55 * (0.3 + 0.7 * u);
    const pts = [];
    for (let k = 0; k <= 16; k++) pts.push(local(u, -Math.PI + g + (TAU - 2 * g) * (k / 16), th * 0.5).applyMatrix4(F));
    const cw = C(u).c.applyMatrix4(F);
    const sc = Math.max(0.35, Math.min(1, r / rEnd + 0.25));
    geos.push(...sweepPath(ctx, curvePath(pts, (s, P) => P.clone().sub(cw).normalize()), {
      ...ctx.lang.major, modules: 1, segs: 22,
      section: (t) => { const k = flowEnd(t, 0.12, 0.2) * sc; return [T[1] * 0.95 * k, T[1] * PHI * 1.15 * k]; },
    }).geos);
  }
  const sockets = [];
  for (let k = 0; k < 6; k++) {
    const P = fn(0.97, (k + 0.5) / 6);
    sockets.push({ P, N: P.clone().sub(axis.clone().multiplyScalar(P.dot(axis))).normalize(), kind: 'rim' });
  }
  return { geos, axis, sockets, label: 'nautilusShell' };
}

/**
 * Ridge canyon (ex-drapeWaterfall) — geology + MAD Chaoyang ridges.
 * ONE continuous stratified shell with vertical ridges/valleys (hoodoo /
 * canyon / eroded-mountain read). Fat calyx arc as line accent. NO fabric
 * sheet, NO skirt-ribbon hem. Asymmetric dominant ridge cluster owns the
 * silhouette (narrative statement). Seed id kept for civ continuity.
 */
function primDrapeWaterfall(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const F = frameFrom(rr(rnd, 0.2, 0.75), rr(rnd, 0, TAU), rr(rnd, -0.25, 0.25));
  const axis = new V3(0, 1, 0).transformDirection(F);
  const edge = ORGANIC[ctx.lang.family].edge;
  const geos = [];
  // dominant azimuth: all mass bias toward one statement lobe
  const domAz = G.az0 + rr(rnd, -0.4, 0.4);
  const nRidge = Math.max(3, Math.min(G.fold, 6));
  const ridgeAmp = rr(rnd, 0.08, 0.16);
  const ridgeSharp = rr(rnd, 1.6, 2.8);
  const strata = 1 + (rnd() < 0.55 ? 1 : 0); // 1–2 Berkey under-plates, not tiled bands
  const H = R * rr(rnd, 0.55, 0.85);
  const flare = rr(rnd, 0.08, 0.22); // slight base flare (hoodoo), not fabric drop
  const openK = (ctx.story && ctx.story.open > 1.15) ? 1.18 : (ctx.story && ctx.story.open < 0.95 ? 0.92 : 1);
  const slitW = rr(rnd, 0.7, 1.35) * openK; // open cleft — never closed cuff
  const slitAt = domAz + Math.PI + rr(rnd, -0.3, 0.3);

  // bake ridge phases once (dominant first)
  const phases = [];
  const amps = [];
  for (let k = 0; k < nRidge; k++) {
    const t = k / Math.max(nRidge - 1, 1);
    phases.push(domAz + t * Math.PI * 1.15 * (0.7 + 0.3 * (k === 0 ? 1 : 0.4)) + (k ? (k * 0.37) % 0.5 - 0.25 : 0));
    amps.push(ridgeAmp * (k === 0 ? 1.35 : rr(rnd, 0.35, 0.85))); // dominant first ridge
  }
  const ridgeOf = (psi) => {
    let s = 0;
    for (let k = 0; k < nRidge; k++) {
      const d = Math.cos(psi - phases[k]);
      s += amps[k] * Math.pow(Math.max(0, d), ridgeSharp);
    }
    return s;
  };
  const outline = (psi) => {
    const base = 0.72 + 0.28 * Math.pow(Math.max(0, Math.cos(psi - domAz)), 1.1);
    return clamp(base + ridgeOf(psi), 0.35, 1.55);
  };

  for (let L = 0; L < strata; L++) {
    const sc = 1 / (PHI ** (L * 0.55));
    const elevBias = L * rr(rnd, -0.04, -0.01);
    const azOff = L ? rr(rnd, 0.15, 0.4) * (rnd() < 0.5 ? 1 : -1) : 0;
    const c = axis.clone();
    if (L) c.applyAxisAngle(anyPerp(axis), elevBias * 4 + azOff * 0.15).normalize();
    const fn = (u, v) => {
      // u = height 0..1 (base→crown), v = around open arc
      const psi = slitAt + slitW / 2 + (TAU - slitW) * v + azOff;
      const h = (u - 0.15) * H * sc;
      const rad = R * sc * (0.55 + 0.45 * outline(psi)) * (1 + flare * (1 - u) * (1 - u));
      // canyon recess between ridges
      const valley = 1 - 0.12 * (1 - Math.pow(Math.max(0, Math.cos(nRidge * (psi - domAz) / 2)), 2)) * Math.sin(Math.PI * u);
      const rho = rad * valley;
      const y = h + elevBias * R + 0.04 * R * ridgeOf(psi) * Math.sin(Math.PI * u);
      return new V3(Math.cos(psi) * rho, y, Math.sin(psi) * rho).applyMatrix4(F);
    };
    geos.push(...thickSurface(fn, {
      segU: perf ? 14 : 28, segV: perf ? 48 : 96, edge,
      thick: (u, v) => T[Math.min(L, 2)] * (0.55 + 0.7 * Math.pow(Math.sin(Math.PI * u), 0.55))
        * (0.75 + 0.45 * ridgeOf(slitAt + slitW / 2 + (TAU - slitW) * v)) * (L ? 0.85 : 1.15),
      edges: { u0: true, u1: true, v0: true, v1: true },
    }));
  }

  // LINE: incomplete fat calyx under dominant lobe (not a festooned skirt ring)
  const calyxSpan = rr(rnd, 1.0, 1.7);
  const Fc = F.clone().multiply(new THREE.Matrix4().makeTranslation(0, -H * 0.08, 0));
  const br = breath(rnd, 0.12);
  const top = segmentedRing(ctx, {
    F: Fc, radius: R * 0.78, gap: TAU - calyxSpan, phase: domAz - calyxSpan / 2,
    ...ctx.lang.major, modules: 3, joint: 0.012,
    section: (t, th, kind) => {
      const k = flowEnd(t, 0.14, 0.1) * br(t);
      const dom = 0.85 + 0.35 * Math.pow(Math.max(0, Math.cos(th - domAz)), 2);
      return knuckle(kind, T[0] * PHI * 1.2 * k * dom, T[0] * 1.15 * k);
    },
  });
  geos.push(...top.geos);
  const sockets = [];
  for (let k = 0; k < 8; k++) {
    const psi = slitAt + slitW / 2 + ((TAU - slitW) * (k + 0.5)) / 8;
    const P = new V3(Math.cos(psi) * R * outline(psi) * 0.9, H * 0.55, Math.sin(psi) * R * outline(psi) * 0.9).applyMatrix4(F);
    sockets.push({ P, N: P.clone().sub(axis.clone().multiplyScalar(P.dot(axis))).normalize(), kind: 'rim' });
  }
  return { geos, ring: top.ring, axis, sockets, label: 'ridgeCanyon', dominantAz: domAz };
}

/**
 * Nested shells — Berkey intentional massing: 3 caps with asymmetric offset,
 * deep recesses, unequal spans (not concentric noise slabs).
 */
function primNestedShells(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const el0 = rr(rnd, -0.2, 0.35); const az0 = rnd() * TAU;
  const geos = []; const sockets = [];
  let shell0 = null;
  for (let i = 0; i < 3; i++) {
    // stronger azimuth/elevation stagger for intentional hierarchy
    const az = az0 + i * GOLDEN_ANGLE * (1.15 + i * 0.15) + rr(rnd, -0.2, 0.2);
    const el = el0 + (i % 2 ? -1 : 1) * rr(rnd, 0.22, 0.5) * (1 + i * 0.15);
    const c = new V3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).normalize();
    const Ri = (R * 0.98) / PHI ** (i * 0.55);
    const A = rr(rnd, 0.95, 1.25) - i * 0.08;
    const ecc = rr(rnd, 0.28, 0.5); const psiL = rnd() * TAU; const h1 = rnd() * TAU; const h2 = rnd() * TAU;
    const outline = (psi) => clamp(A * (1 + ecc * Math.cos(psi - psiL) + 0.12 * Math.cos(2 * (psi - psiL) + h1)
      + 0.06 * Math.cos(3 * psi + h2) + 0.025 * Math.cos(G.fold * psi)), 0.35, 2.2);
    const oc = rr(rnd, 0.2, 0.36);
    const slitW = i === 0 ? rr(rnd, 0.5, 0.9) : i === 1 ? rr(rnd, 0.25, 0.55) : 0;
    const uu = (sg) => (sg - oc) / (1 - oc);
    geos.push(...shellSurface({
      R: Ri, c, outline, s0: oc, s1: 1,
      psi0: psiL + Math.PI + slitW / 2, psiSpan: TAU - slitW,
      // deep recess on inner layers (Berkey overlap depth)
      lift: (sg, psi) => { const u = uu(sg); return 0.03 * Math.sin(Math.PI * u) * Math.cos(2 * psi + h1)
        + 0.07 * u * u * Math.max(0, Math.cos(psi - psiL)) - i * 0.025 * u; },
      thick: (sg, v) => T[0] * (0.82 - i * 0.1) * (0.4 + 0.75 * Math.pow(Math.sin(Math.PI * uu(sg)), 0.55))
        * (slitW ? 0.45 + 0.6 * Math.pow(Math.sin(Math.PI * v), 0.35) : 1),
      segS: perf ? 4 : 7, segP: perf ? 24 : 42,
    }));
    if (i === 0) {
      shell0 = { c, A, psiLong: psiL };
      const { t1, t2 } = tangentBasis(c);
      for (let k = 0; k < 10; k++) {
        const psi = psiL + Math.PI + slitW / 2 + ((TAU - slitW) * (k + 0.5)) / 10;
        const rho = outline(psi) * 0.95;
        const d = c.clone().multiplyScalar(Math.cos(rho)).addScaledVector(t1, Math.cos(psi) * Math.sin(rho)).addScaledVector(t2, Math.sin(psi) * Math.sin(rho));
        sockets.push({ P: d.multiplyScalar(Ri), N: d.clone().normalize(), kind: 'rim' });
      }
    }
  }
  return { geos, axis: shell0.c, sockets, label: 'nestedShells' };
}

/* ===================== SOCKETS + ATTRIBUTE INSTANCING ===================== */
/**
 * Socket = attributed point on a primary gesture { P, N (outward), T?, kind }.
 * Primaries expose sockets (ring arcs, shell rims, spiral-arm roots); bridges
 * land ONLY on sockets, so links read as load paths into real structure.
 *
 * Instances = attributed points { P, q (orient), s (scale), module } — the
 * Geometry-Nodes "instance on points" idea: one InstancedMesh per module,
 * geometry taken rigidly from the Blender kit GLB (procedural fallback).
 */
function socketFrom(p, pNext, axis) {
  const T = pNext.clone().sub(p).normalize();
  const N = new V3().crossVectors(T, axis).normalize();
  if (N.dot(p) < 0) N.negate();
  return { P: p.clone(), N, T, kind: 'root' };
}

function ringSockets(ring, n = 24) {
  const out = [];
  const c = new V3().setFromMatrixPosition(ring.F);
  for (let k = 0; k < n; k++) {
    const th = ring.a0 + ((ring.a1 - ring.a0) * (k + 0.5)) / n;
    const P = ringPoint(ring, th);
    const P2 = ringPoint(ring, th + 1e-3);
    out.push({ P, N: P.clone().sub(c).normalize(), T: P2.sub(P).normalize(), kind: 'ring' });
  }
  return out;
}

function collectSockets(prim) {
  const out = [...(prim.sockets || [])];
  const rings = prim.rings || (prim.ring && !prim.ring.virtual ? [prim.ring] : []);
  for (const r of rings) out.push(...ringSockets(r));
  return out;
}

/** Choose the socket of `sys` that best faces `dir` and is not crowded.
 * Prefer real rim/ring/root sockets over virtual so bridges fuse into structure.
 * Soft crowding (0.38 R) keeps multiple bridges from stacking on one lobe.
 */
function takeSocket(sys, dir, used) {
  let best = null; let bs = -Infinity;
  let fallback = null; let fs = -Infinity;
  for (const so of sys.sockets) {
    const rel = so.P.clone().sub(sys.center);
    const relN = rel.lengthSq() > 1e-8 ? rel.normalize() : dir.clone();
    const sc = relN.dot(dir) * 0.65 + so.N.dot(dir) * 0.35;
    if (sc > fs) { fs = sc; fallback = so; }
    if (used.some((u) => u.distanceTo(so.P) < sys.radius * 0.38)) continue;
    if (sc > bs) { bs = sc; best = so; }
  }
  // Accept any real socket with mild facing; only then invent a virtual
  if (!best && fallback && fs > -0.15) best = fallback;
  if (!best || (bs < -0.05 && fs < 0.05)) {
    best = { P: sys.center.clone().addScaledVector(dir, sys.radius * 0.92), N: dir.clone(), kind: 'virtual' };
  }
  used.push(best.P.clone());
  return best;
}

const _instGeo = new Map();
/** Unit instance geometry for a module: x ∈ [-½,½], y,z ∈ [-1,1]. pod_* = organic fused hub. */
function instanceGeometry(name) {
  if (name.startsWith('pod_')) {
    const key = 'pod:' + name;
    if (!_instGeo.has(key)) _instGeo.set(key, podGeometry(name.slice(4)));
    return { geo: _instGeo.get(key), kit: false };
  }
  const mod = kitModule(`mod_${name}`);
  const key = mod ? 'kit:' + name : 'proc:' + name;
  if (!_instGeo.has(key)) {
    const src = mod || straightModule(name.split('_')[0] in PROFILE ? name.split('_')[0] : 'band', 2);
    const g = src.geo.clone();
    g.translate(-src.L / 2, 0, 0);
    g.scale(1 / src.L, 1 / src.a, 1 / src.b);
    if (!g.attributes.normal) g.computeVertexNormals();
    _instGeo.set(key, g);
  }
  return { geo: _instGeo.get(key), kit: !!mod };
}

/** Instance point from a frame: x → T, y → U, z → B, scale [len, a, b]. */
function instancePoint(module, P, T, U, scale) {
  const B = new V3().crossVectors(T, U).normalize();
  const U2 = new V3().crossVectors(B, T).normalize();
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(T.clone().normalize(), U2, B));
  return { module, P: P.clone(), q, s: new V3(...scale) };
}


/* ===================== SECONDARY STRUCTURE (PARTS) ===================== */
/**
 * TWO accessory languages. Each part carries `set: 'soft'|'hard'`.
 * A seed picks a MIX MODE that coordinates soft+hard PARTS in complementary
 * roles (shared ctx.T φ ladder / Fibonacci rhythm / scale). All thickness
 * from ctx.T. No lights / neon / bamboo spines / reticles-as-props.
 *
 *  soft  Berkey hull masses / soft bevels / stacked volumes / antenna spars;
 *        Ma Yansong / Zaha flowing shells as secondary accent
 *  hard  angular armor, bevels, Forerunner / Tron / destroyer plate language
 *
 * Hard builders force `style: 'hard'` locally so they stay chamfered even if
 * a caller passed organic. Soft builders use the organic hairline loft.
 */

/** Local hard ctx: hard-surface PROFILE sweep, no Blender kit on accessories. */
function hardCtx(ctx) {
  return { ...ctx, style: 'hard' };
}

/** Civ major profile name (band|deck|blade) for hard accessories. */
function langProf(ctx) {
  return ctx.lang?.major?.profile || 'band';
}

/**
 * Shell primaries often leave no swept ring. Synthesize a virtual attachment
 * ring from the gesture axis so hard armor / soft filaments still have a
 * φ-scaled frame to hang on (no geometry of its own).
 */
function ensureRefRing(ctx) {
  // If primary left a very narrow arc (calyx / slit), accessories would all fail
  // inArc — synthesize a wide attachment ring sharing axis/radius/frame.
  if (ctx.ring) {
    const span = Math.abs((ctx.ring.a1 - ctx.ring.a0 + TAU * 4) % TAU);
    if (span >= 2.0 || ctx.ring.virtual) return ctx.ring;
    // narrow real ring → keep it for sockets, but expose a wide attach clone
    if (!ctx._attachRing) {
      const r = ctx.ring;
      const az = (ctx.dominantAz != null) ? ctx.dominantAz : (r.a0 + r.a1) / 2;
      ctx._attachRing = {
        F: r.F, axis: r.axis, radius: r.radius || ctx.R * 0.95,
        a0: az - Math.PI * 0.85, a1: az + Math.PI * 0.85,
        y: r.y || null, closed: false, virtual: true, fromNarrow: true,
      };
    }
    return ctx._attachRing;
  }
  const { R, G } = ctx;
  const c = (ctx.axis || new V3(0, 1, 0)).clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), c);
  const F = new THREE.Matrix4().makeRotationFromQuaternion(q);
  const az = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  ctx.ring = {
    F, axis: c, radius: R * 0.95,
    a0: az - Math.PI * 0.9, a1: az + Math.PI * 0.9,
    closed: false, virtual: true,
  };
  return ctx.ring;
}

/** Short hard arc plate on a ring (Forerunner / destroyer panel brick). */
function hardArcPlate(ctx, ring, a0, a1, radius, section, profile = null) {
  const hctx = hardCtx(ctx);
  const path = ringPath({ F: ring.F, radius, a0, a1, y: ring.y || null, r: ring.r || null });
  return sweepPath(hctx, path, {
    profile: profile || langProf(ctx), modules: 1, kit: null,
    segs: tessSegs(ctx, 28, 8),
    section: (s) => section(s, path.theta(s)),
  }).geos;
}

/**
 * Streamwise armor plate in a local frame — NEVER a cube / brick slab.
 * Enforces slender aspect (length ≫ cross) so greeble reads as ribbon/deck
 * language, not floating 大坨 cubes.
 */
function plateBox(P, T, U, len, a, b) {
  const Tn = T.clone().normalize();
  const B = new V3().crossVectors(Tn, U).normalize();
  if (B.lengthSq() < 1e-10) B.copy(anyPerp(Tn));
  B.normalize();
  const U2 = new V3().crossVectors(B, Tn).normalize();
  let L = Math.max(1e-4, len);
  let aa = Math.max(1e-4, a);
  let bb = Math.max(1e-4, b);
  const cross = Math.max(aa, bb);
  // force streamwise: long axis at least ~3× cross-section
  if (L < cross * 3.0) L = cross * 3.0;
  aa = Math.min(aa, L * 0.16);
  bb = Math.min(bb, L * 0.20);
  const g = new THREE.BoxGeometry(L, aa, bb);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(Tn, U2, B).setPosition(P));
  return g;
}

/* ---------- SOFT set ---------- */

/** Orbital ring at a φ radius, counter-inclined to the primary (or own spin ring). */
function partOrbitalRing(ctx) {
  const { R, rnd, G, T } = ctx;
  if (!ctx.ring) {
    const F = frameFrom(rr(rnd, -0.06, 0.06), rr(rnd, 0, TAU));
    const hy = hills(rnd, R * 0.03, [2, 3]); const br = breath(rnd, 0.25);
    const { geo, ring } = sweptRing(ctx, {
      F, radius: R * 1.16, gap: rr(rnd, 0.7, 1.1), phase: G.az0, power: 2.6, y: hy,
      profile: PROFILE.oct, section: (t) => { const k = flowEnd(t, 0.14, 0.06) * br(t); return [T[2] * PHI * k, T[2] * k]; },
    });
    ctx.ring = ring;
    return [geo];
  }
  const base = ctx.ring;
  const lineAz = (base.a0 + base.a1) / 2 + Math.PI / 2;
  const Frot = base.F.clone().setPosition(0, 0, 0);
  const F = Frot
    .multiply(new THREE.Matrix4().makeRotationY(-lineAz))
    .multiply(new THREE.Matrix4().makeRotationX((ctx.orbitTilt ? rr(rnd, ...ctx.orbitTilt) : rr(rnd, 0.35, 0.65)) * (rnd() < 0.5 ? 1 : -1)))
    .multiply(new THREE.Matrix4().makeRotationY(lineAz));
  const radius = base.virtual ? R / PHI : base.radius / PHI;
  const hy = hills(rnd, radius * 0.04, [2, 3]); const br = breath(rnd, 0.25);
  const { geo, ring } = sweptRing(ctx, {
    F, radius, gap: rr(rnd, 0.6, 1.0), phase: base.a0 + Math.PI, power: 2.2, y: hy,
    profile: PROFILE.oct, section: (t) => { const k = flowEnd(t, 0.14, 0.06) * br(t); return [T[2] * k, T[2] * k * 1.2]; },
  });
  ctx.inner = ring;
  return [geo];
}

/** {n/k} star polygon of tension chords inscribed in the primary ring plane. */
function partStarChords(ctx) {
  const { G, T } = ctx;
  const ring = ctx.ring;
  if (!ring || ring.virtual || ring.ecc) return [];
  const n = G.fold;
  const k = n === 5 ? 2 : n === 6 ? 2 : 3;
  const ths = foldAngles(G, n, 0.5 * (TAU / n));
  const geos = [];
  for (let i = 0; i < n; i++) {
    const a = ths[i]; const b = ths[(i + k) % n];
    if (!inArc(a, ring) || !inArc(b, ring)) continue;
    const pa = ringPoint(ring, a, ring.radius * 0.97 * (ring.r ? ring.r(a) : 1));
    const pb = ringPoint(ring, b, ring.radius * 0.97 * (ring.r ? ring.r(b) : 1));
    const ctr = new V3().setFromMatrixPosition(ring.F);
    const mid = pa.clone().add(pb).multiplyScalar(0.5);
    geos.push(member(pa, pb, T[3], { bow: ctr.sub(mid).multiplyScalar(0.28).addScaledVector(ring.axis, pa.distanceTo(pb) * 0.06) }));
  }
  return geos;
}

/** Radial arched pylons at fold azimuths: primary ring → inner ring / core. */
function partPylons(ctx) {
  const { R, G, T } = ctx;
  const ring = ctx.ring;
  if (!ring || ring.virtual) return [];
  const inner = ctx.inner;
  // Sparse open pylons only (≤3) — full fold walls read as a barrel sleeve
  const n = Math.min(G.fold, 3);
  const geos = [];
  const angs = foldAngles(G, Math.max(G.fold, 5)).filter((th) => inArc(th, ring, 0.22));
  for (let i = 0; i < Math.min(n, angs.length); i++) {
    const th = angs[Math.floor((i + 0.5) * angs.length / n) % angs.length];
    const p0 = ringPoint(ring, th, ring.radius * 0.98 * (ring.r ? ring.r(th) : 1));
    const p1 = inner && inArc(th, inner, 0.1)
      ? ringPoint(inner, Math.atan2(...(() => { const l = p0.clone().applyMatrix4(inner.F.clone().invert()); return [l.z, l.x]; })()), inner.radius)
      : ringPoint(ring, th, R / (PHI * PHI));
    const len = p0.distanceTo(p1);
    const side = new V3().crossVectors(ring.axis, p1.clone().sub(p0)).normalize();
    // Bow laterally so pylons don't stack into a cylindrical panel wall
    geos.push(member(p0, p1, T[3], {
      bow: ring.axis.clone().multiplyScalar(len * 0.18)
        .addScaledVector(side, len * (i % 2 ? 0.22 : -0.22)),
      endScale: 0.6,
    }));
  }
  return geos;
}

/** Cantilevered meridian ribs springing off the ring, golden-angle spaced. */
function partMeridianRibs(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ctx.ring;
  if (!ring || ring.virtual || ring.ecc) return [];
  const count = ctx.ribCount || (rnd() < 0.5 ? 2 : 3);
  const geos = [];
  let placed = 0;
  for (let k = 0; k < 12 && placed < count; k++) {
    const th = G.az0 + Math.PI / 2 + k * GOLDEN_ANGLE;
    if (!inArc(th, ring, 0.25)) continue;
    const sgn = placed % 2 ? -1 : 1;
    const span = Math.PI * rr(rnd, 0.42, 0.62);
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const ax = ring.axis.clone().multiplyScalar(sgn);
    const base = ringPoint(ring, th).sub(rad.clone().multiplyScalar(ring.radius));
    const pts = [];
    for (let s = 0; s <= 16; s++) {
      const a = (s / 16) * span;
      pts.push(base.clone().addScaledVector(rad, Math.cos(a) * ring.radius * 0.985).addScaledVector(ax, Math.sin(a) * ring.radius * 0.985));
    }
    const side = new V3().crossVectors(rad, ax).normalize();
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 12 : 22, up: () => side, profile: 'oct',
      section: (t) => { const k2 = rootTaper(t, 0.1); return [T[2] * k2, T[2] * PHI * k2]; },
    }));
    placed++;
  }
  return geos;
}

/** Logarithmic spiral arm(s) from the ring inward; dips into a well when asked. */
function partSpiralArm(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const ring = ctx.ring;
  if (!ring || ring.virtual) return [];
  const arms = ctx.armCount || 1;
  const rOut = ring.radius * 0.93; const rIn = R * 0.46;
  const turns = rr(rnd, 0.9, 1.3);
  const b = Math.log(rOut / rIn) / (turns * TAU);
  const well = ctx.wellArm ? R * 0.38 : 0;
  const geos = [];
  for (let a = 0; a < arms; a++) {
    const th0 = G.az0 + Math.PI * 0.6 + a * Math.PI;
    const pts = [];
    for (let k = 0; k <= 48; k++) {
      const ph = (k / 48) * turns * TAU;
      const r = rOut * Math.exp(-b * ph);
      const y = -well * Math.pow(1 - (r - rIn) / (rOut - rIn), 1.6);
      pts.push(new V3(Math.cos(th0 + ph) * r, y, Math.sin(th0 + ph) * r).applyMatrix4(ring.F));
    }
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 28 : 52, up: () => ring.axis, profile: 'oct',
      section: (t) => { const k = rootTaper(t, 0.08) * taper(t, 0.05, 0.4); return [T[3] * PHI * k, T[2] * PHI * k]; },
    }));
  }
  return geos;
}

/** Smaller counter-shell leaf nested inside — yin/yang read at 360°. */
function partCounterShell(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  if (!ctx.shell) return [];
  const c = ctx.shell.c.clone().negate().applyAxisAngle(anyPerp(ctx.shell.c), rr(rnd, 0.35, 0.6)).normalize();
  const A = ctx.shell.A / Math.sqrt(PHI);
  const ph = rr(rnd, 0, TAU);
  const cut = 0.08 + 0.92 / PHI;
  return [[0.08, cut - 0.012], [cut + 0.012, 1]].flatMap(([s0, s1]) => shellSurface({
    R: R * 0.88, c,
    outline: (psi) => A * (1 + 0.5 * Math.cos(psi - ph) + 0.14 * Math.cos(2 * (psi - ph)) + 0.025 * Math.cos(G.fold * psi)),
    s0, s1,
    lift: (u) => 0.05 * Math.sin(Math.PI * u),
    thick: (u) => T[2] * PHI * (0.22 + 0.78 * Math.pow(Math.sin(Math.PI * u), 0.6)),
    segS: perf ? 5 : 9, segP: perf ? 18 : 32,
  }));
}

/** Equatorial ring around the primary axis, outside the shell skirt. */
function partEquatorRing(ctx) {
  const { R, rnd, G, T } = ctx;
  const c = ctx.axis;
  const q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), c);
  const F = new THREE.Matrix4().makeRotationFromQuaternion(q)
    .multiply(new THREE.Matrix4().makeRotationX(rr(rnd, 0.15, 0.3)));
  const { geo, ring } = sweptRing(ctx, {
    F, radius: R * 1.17, gap: rr(rnd, 1.1, 1.7), phase: G.az0, power: 2.6,
    profile: PROFILE.oct, section: (t) => { const k = taper(t, 0.1, 0.06); return [T[2] * k, T[2] * PHI * k]; },
  });
  ctx.ring = ring;
  return [geo];
}

/**
 * Soft antenna spars (Berkey ship anatomy) — chunky tapered spars with soft
 * bevel sections, slight elbow, ship-mast feel. NOT curly tendrils / vines.
 */
function partSoftFilament(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const n = Math.min(G.fold, 4);
  const geos = [];
  let i = 0;
  for (const th of foldAngles(G, n, 0.12)) {
    if (!inArc(th, ring, 0.2)) continue;
    const sgn = i++ % 2 ? -1 : 1;
    const p0 = ringPoint(ring, th, ring.radius * 0.98);
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const side = new V3().crossVectors(ring.axis, rad).normalize();
    const len = ring.radius * rr(rnd, 0.42, 0.7);
    // Two-segment spar with soft elbow (antenna boom), mostly straight
    const elbow = 0.38 + rnd() * 0.2;
    const pts = [];
    for (let s = 0; s <= 16; s++) {
      const t = s / 16;
      const along = t < elbow
        ? rad.clone().multiplyScalar(-t * len * 0.55).addScaledVector(ring.axis, t * len * 0.15 * sgn)
        : rad.clone().multiplyScalar(-elbow * len * 0.55 - (t - elbow) * len * 0.75)
            .addScaledVector(ring.axis, elbow * len * 0.15 * sgn + (t - elbow) * len * 0.55 * sgn)
            .addScaledVector(side, (t - elbow) * len * 0.12 * (i % 2 ? 1 : -1));
      pts.push(p0.clone().add(along));
    }
    // Chunky soft-bevel section (Berkey mast), root-fat → tip
    geos.push(...pathModules(ctx, pts, {
      modules: 2, segs: perf ? 10 : 18, up: () => side, profile: 'oct',
      section: (t) => {
        const k = rootTaper(t, 0.22) * flowEnd(t, 0.08, 0.18);
        return [T[1] * 0.85 * k, T[2] * PHI * 0.7 * k];
      },
    }));
    // Soft bevel collar at root (stacked volume cue)
    if (rnd() < 0.7) {
      const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
      geos.push(plateBox(
        p0.clone().addScaledVector(rad, -T[1] * 0.3),
        tang, ring.axis,
        ring.radius * rr(rnd, 0.08, 0.14),
        T[1] * 1.1, T[0] * 0.55,
      ));
    }
  }
  return geos;
}

/**
 * Berkey hull stack — layered hierarchy on top of organic gesture base.
 * 1–2 asymmetric clusters (NOT tiled around the fold): stacked overlapping
 * hull shells with deep recesses between layers, irregular scale/azimuth,
 * quality silhouettes over quantity. Dense detail without repetition.
 */
function partHullStack(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const axis = ring.axis;
  const { t1, t2 } = tangentBasis(axis);
  const geos = [];
  // ASYMMETRIC DOMINANT: one hero cluster; optional scar/counter at unequal scale
  const nCl = rnd() < 0.4 ? 2 : 1;
  const az0 = (ctx.dominantAz != null) ? ctx.dominantAz : (G.az0 + rr(rnd, -0.5, 0.5));
  const temper = ctx.story || null;
  // denser Berkey under-stack when temper mass is high (no named-role keys)
  const dense = temper && temper.mass != null && temper.mass > 1.12;
  for (let ci = 0; ci < nCl; ci++) {
    const th = az0 + (ci === 0 ? rr(rnd, -0.12, 0.12) : Math.PI * rr(rnd, 0.55, 1.05) * (rnd() < 0.5 ? 1 : -1));
    if (!inArc(th, ring, 0.12)) continue;
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const hero = ci === 0;
    const layers = hero ? (dense ? 5 : 4) : (2 + (rnd() < 0.35 ? 1 : 0));
    for (let L = 0; L < layers; L++) {
      const s = 1 / (PHI ** (L * (hero ? 0.55 : 0.75)));
      // irregular azimuth stagger — NEVER equal tile spacing
      const dAz = (L - (layers - 1) * 0.35) * rr(rnd, 0.1, 0.32) * (L % 2 ? 1 : -1.15) + rr(rnd, -0.1, 0.1);
      const elev = rr(rnd, -0.22, 0.28) + L * rr(rnd, -0.08, 0.1);
      const c = axis.clone().multiplyScalar(0.08 + elev * 0.4)
        .addScaledVector(t1, Math.cos(th + dAz))
        .addScaledVector(t2, Math.sin(th + dAz)).normalize();
      const A = rr(rnd, 0.5, 0.82) * s * (hero ? 1.15 : 0.62);
      const span = rr(rnd, 0.85, 1.7) * (hero ? 1.1 : 0.8) * (1.05 - L * 0.06);
      const rShell = (ring.radius || R) * (0.86 + L * 0.035) * rr(rnd, 0.9, 1.08);
      geos.push(...shellSurface({
        R: rShell, c,
        outline: (psi) => A * (0.52 + 0.48 * Math.pow(Math.max(0, Math.cos(psi)), 0.95 + L * 0.1)),
        s0: 0.06 + L * 0.025, s1: 0.88 - L * 0.035,
        psi0: th + dAz - span * 0.5, psiSpan: span,
        lift: (u) => (0.025 + 0.03 * L) * Math.sin(Math.PI * u) - 0.02 * L * u,
        thick: (u) => T[Math.min(L, 2)] * (0.6 + 0.75 * Math.sin(Math.PI * u)) * (hero ? 1.2 : 0.9) * (1.1 - L * 0.1),
        segS: perf ? 4 : 7, segP: perf ? 10 : 16,
      }));
    }
    if (!hero) continue; // counter cluster = shells only (no duplicate collar/spar)
    const P = ringPoint(ring, th, ring.radius * 0.99);
    const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
    geos.push(plateBox(
      P.clone().addScaledVector(rad, T[0] * 0.4).addScaledVector(axis, rr(rnd, -0.5, 0.5) * T[0]),
      tang, axis,
      ring.radius * rr(rnd, 0.18, 0.34),
      T[0] * rr(rnd, 1.35, 2.0),
      T[1] * rr(rnd, 1.05, 1.55),
    ));
    if (rnd() < 0.55) {
      const tip = P.clone().addScaledVector(rad, -ring.radius * rr(rnd, 0.28, 0.5))
        .addScaledVector(axis, ring.radius * rr(rnd, 0.22, 0.45) * (rnd() < 0.5 ? 1 : -1));
      geos.push(member(P.clone().addScaledVector(rad, T[1] * 0.25), tip, T[2] * 1.2, {
        bow: tang.clone().multiplyScalar(T[2] * rr(rnd, 0.5, 1.2)),
        endScale: 0.26,
      }));
    }
  }
  return geos;
}

/**
 * Soft cusp / hull plate band — chunky Berkey open arcs with soft-bevel
 * thickness (painted SF plate), Hadid fillet only as edge softening.
 */
function partCuspBand(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  const n = 1 + (rnd() < 0.4 ? 1 : 0); // 1–2 plates, not fold-tiled band
  const geos = [];
  const br = breath(rnd, 0.22);
  for (let i = 0; i < n; i++) {
    const th = dom + (i ? Math.PI * rr(rnd, 0.6, 1.0) * (rnd() < 0.5 ? 1 : -1) : rr(rnd, -0.2, 0.2));
    if (!inArc(th, ring, 0.2)) continue;
    const span = rr(rnd, 0.55, 1.0) * (i ? 0.75 : 1.15);
    const a0 = th - span / 2; const a1 = th + span / 2;
    const { geo } = sweptRing(ctx, {
      F: ring.F, radius: ring.radius * rr(rnd, 1.03, 1.12), gap: TAU - (a1 - a0), phase: a0 - (TAU - (a1 - a0)) / 2,
      y: ring.y || null,
      profile: PROFILE.oct,
      section: (t) => { const k = flowEnd(t, 0.18, 0.08) * br(t) * (i ? 0.85 : 1.2); return [T[1] * 1.25 * k, T[0] * 0.75 * k]; },
    });
    geos.push(geo);
  }
  return geos;
}

/**
 * Soft hull fan (ex-petal) — overlapping Berkey hull lobes / soft-bevel
 * panels at fold azimuths. Chunky stacked volumes; Ma Yansong cupping as
 * secondary read. Not thin flower petals.
 */
function partPetalFan(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const ring = ctx.ring;
  if (!ring && !ctx.shell) return [];
  const axis = ctx.axis || ring?.axis || new V3(0, 1, 0);
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  // asymmetric cluster: 2–3 lobes near dominant, NOT fold-tiled ring
  const n = 2 + (rnd() < 0.45 ? 1 : 0);
  const geos = [];
  const { t1, t2 } = tangentBasis(axis);
  for (let i = 0; i < n; i++) {
    const th = dom + (i - (n - 1) * 0.35) * rr(rnd, 0.45, 0.85) + rr(rnd, -0.12, 0.12);
    const c = axis.clone().multiplyScalar(0.12 + (i ? 0.06 : 0))
      .addScaledVector(t1, Math.cos(th)).addScaledVector(t2, Math.sin(th)).normalize();
    const A = rr(rnd, 0.55, 0.85) * (i === 0 ? 1.2 : 0.78);
    geos.push(...shellSurface({
      R: (ring ? ring.radius : R) * (0.9 + i * 0.03), c,
      outline: (psi) => A * (0.58 + 0.42 * Math.pow(Math.max(0, Math.cos(psi)), 1.05 + i * 0.1)),
      s0: 0.08, s1: 0.92, psi0: th - rr(rnd, 0.55, 0.85), psiSpan: rr(rnd, 1.0, 1.45),
      lift: (u) => 0.04 * Math.sin(Math.PI * u),
      thick: (u) => T[Math.min(i, 2)] * (0.55 + 0.75 * Math.sin(Math.PI * u)) * (i === 0 ? 1.25 : 0.9),
      segS: perf ? 4 : 7, segP: perf ? 8 : 14,
    }));
    if (i === 0 && rnd() < 0.7) {
      geos.push(...shellSurface({
        R: (ring ? ring.radius : R) * 0.72, c,
        outline: (psi) => A * 0.7 * (0.5 + 0.5 * Math.pow(Math.max(0, Math.cos(psi + 0.25)), 1.15)),
        s0: 0.12, s1: 0.8, psi0: th - 0.45, psiSpan: 0.95,
        lift: (u) => 0.02 * Math.sin(Math.PI * u) - 0.015 * u,
        thick: (u) => T[2] * PHI * (0.45 + 0.65 * Math.sin(Math.PI * u)),
        segS: perf ? 4 : 6, segP: perf ? 6 : 12,
      }));
    }
  }
  return geos;
}

/**
 * Canyon buttress arcs (ex-drapeArc) — 1–2 fat structural bows biased to the
 * dominant azimuth. Geology/architecture bracing, NOT festooned fabric skirts.
 * Sparse: quality silhouette accent, never a tiled ring of ribbons.
 */
function partDrapeArc(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0 + rr(rnd, -0.5, 0.5);
  const n = rnd() < 0.45 ? 1 : 2; // sparse statement, not fold-tiled
  const geos = [];
  for (let i = 0; i < n; i++) {
    const span = rr(rnd, 0.55, 1.05);
    const mid = dom + (i ? Math.PI * rr(rnd, 0.55, 0.95) * (rnd() < 0.5 ? 1 : -1) : rr(rnd, -0.15, 0.15));
    const a = mid - span / 2; const b = mid + span / 2;
    if (!inArc(a, ring, 0.08) || !inArc(b, ring, 0.08)) continue;
    const pa = ringPoint(ring, a, ring.radius * 0.96);
    const pb = ringPoint(ring, b, ring.radius * 0.96);
    const out = pa.clone().add(pb).multiplyScalar(0.5).normalize();
    const rise = ring.axis.clone().multiplyScalar(pa.distanceTo(pb) * rr(rnd, 0.22, 0.42) * (i ? 0.75 : 1.15));
    const pts = [];
    for (let s = 0; s <= 14; s++) {
      const t = s / 14;
      pts.push(pa.clone().lerp(pb, t).addScaledVector(rise, Math.sin(Math.PI * t))
        .addScaledVector(out, pa.distanceTo(pb) * 0.08 * Math.sin(Math.PI * t)));
    }
    const side = new V3().crossVectors(pb.clone().sub(pa), ring.axis).normalize();
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 10 : 20, up: () => side, profile: 'oct',
      // fat buttress section — structural mass, not thin ribbon
      section: (t) => { const k = flowEnd(t, 0.16, 0.12) * (i ? 0.85 : 1.15); return [T[1] * 1.1 * k, T[0] * PHI * 0.9 * k]; },
    }));
  }
  return geos;
}

/** Soft braid tendril — twin soft ribbons twisting once around each other. */
function partBraidTendril(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const th = G.az0 + Math.PI * 0.7;
  if (!inArc(th, ring, 0.3)) return [];
  const p0 = ringPoint(ring, th, ring.radius * 0.97);
  const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
  const side = new V3().crossVectors(ring.axis, rad).normalize();
  const len = ring.radius * rr(rnd, 0.5, 0.7);
  const geos = [];
  for (const sgn of [-1, 1]) {
    const pts = [];
    for (let s = 0; s <= 20; s++) {
      const t = s / 20;
      const ang = t * Math.PI * 2;
      pts.push(p0.clone()
        .addScaledVector(rad, -t * len * 0.7)
        .addScaledVector(ring.axis, Math.sin(ang) * len * 0.12 * sgn)
        .addScaledVector(side, Math.cos(ang) * len * 0.12 * sgn));
    }
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 12 : 22, up: () => ring.axis, profile: 'oct',
      section: (t) => { const k = flowEnd(t, 0.15, 0.1) * rootTaper(t, 0.15); return [T[3] * k, T[3] * PHI * k]; },
    }));
  }
  return geos;
}


/**
 * UV rib-panels — Foster/MAD/heat-shield approximation in realtime:
 * sparse meridian ribs on the dominant arc + attribute-varied plate panels
 * (φ scale / recess / yaw jitter). Controlled variation, NEVER equal tiling.
 * Silhouette ribs = line accent; panels = surface mass at irregular spacing.
 */
function partRibPanels(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  const geos = [];
  // 3–5 ribs clustered toward dominant side (not full radial cage)
  const nRib = 3 + (rnd() < 0.5 ? 1 : 0) + (rnd() < 0.3 ? 1 : 0);
  const span = rr(rnd, 1.4, 2.2);
  for (let i = 0; i < nRib; i++) {
    // golden-ish but jittered — break periodicity
    const t = (i + 0.5) / nRib;
    const th = dom - span / 2 + t * span + rr(rnd, -0.08, 0.08) + ((i * 0.17) % 0.12);
    if (!inArc(th, ring, 0.12)) continue;
    const sgn = (i % 2 ? -1 : 1) * (rnd() < 0.7 ? 1 : -1);
    const arc = Math.PI * rr(rnd, 0.35, 0.55) * (i === Math.floor(nRib / 2) ? 1.2 : 0.85);
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const ax = ring.axis.clone().multiplyScalar(sgn);
    const base = ringPoint(ring, th).sub(rad.clone().multiplyScalar(ring.radius * 0.02));
    const pts = [];
    for (let s = 0; s <= 14; s++) {
      const a = (s / 14) * arc;
      pts.push(base.clone().addScaledVector(rad, Math.cos(a) * ring.radius * 0.99).addScaledVector(ax, Math.sin(a) * ring.radius * 0.99));
    }
    const side = new V3().crossVectors(rad, ax).normalize();
    const fat = i === Math.floor(nRib / 2) ? 1.35 : rr(rnd, 0.7, 1.05);
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 10 : 18, up: () => side, profile: 'oct',
      section: (t) => { const k = rootTaper(t, 0.12) * fat; return [T[2] * 1.15 * k, T[1] * 0.85 * k]; },
    }));
  }
  // attribute-instanced-style panels: irregular count, φ scale ladder, yaw jitter
  const nPanel = 4 + (rnd() < 0.5 ? 2 : 0);
  for (let k = 0; k < nPanel; k++) {
    const t = (k + rr(rnd, 0.1, 0.9)) / nPanel;
    const th = dom - span * 0.45 + t * span * 0.9 + rr(rnd, -0.1, 0.1);
    if (!inArc(th, ring, 0.1)) continue;
    const P = ringPoint(ring, th, ring.radius * rr(rnd, 1.0, 1.06));
    const radV = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
    const s = 1 / (PHI ** (k % 3));
    const yaw = rr(rnd, -0.35, 0.35);
    const T2 = tang.clone().applyAxisAngle(radV, yaw);
    const U2 = ring.axis.clone().applyAxisAngle(radV, rr(rnd, -0.2, 0.2));
    geos.push(plateBox(
      P.clone().addScaledVector(radV, T[1] * rr(rnd, 0.3, 1.0) * s)
        .addScaledVector(ring.axis, rr(rnd, -0.7, 0.9) * T[0]),
      T2, U2,
      ring.radius * rr(rnd, 0.11, 0.22) * s * (k === 0 ? 1.55 : 1.15),
      T[0] * rr(rnd, 0.85, 1.45) * s,
      T[1] * rr(rnd, 0.7, 1.25) * s,
    ));
  }
  return geos;
}

/**
 * Origami crease band — Miura-like folded plate sequence on ONE open arc.
 * Mountain/valley alternation with irregular cell widths (crystallography
 * defect / grain-boundary feel). Surface mass; never a closed tiled cuff.
 */
function partCreaseBand(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  const n = 4 + (rnd() < 0.45 ? 1 : 0); // few creases, not fold*N wallpaper
  const total = rr(rnd, 1.2, 2.0);
  const geos = [];
  let cursor = dom - total / 2;
  for (let i = 0; i < n; i++) {
    const w = (total / n) * rr(rnd, 0.7, 1.35); // irregular cell width
    const a0 = cursor; const a1 = cursor + w;
    cursor = a1 + rr(rnd, 0.02, 0.08);
    if (!inArc((a0 + a1) / 2, ring, 0.1)) continue;
    const sgn = i % 2 ? 1 : -1;
    const rad = ring.radius * (1.02 + sgn * rr(rnd, 0.01, 0.035));
    geos.push(...hardArcPlate(ctx, ring, a0, a1, rad, (t) => {
      const k = flowEnd(t, 0.2, 0.12);
      const fold = 1 + 0.4 * Math.abs(2 * t - 1); // crease peak
      return [T[2] * PHI * 0.9 * k * fold, T[1] * 0.75 * k];
    }, 'oct'));
    // valley box plate removed — floating brick slabs banned
  }
  return geos;
}

/**
 * PCB / trabecular trace web — sparse quasi-periodic line density.
 * 2–4 traces hugging the dominant arc with soft elbows (circuit + bone
 * trabeculae feel). LINE accent only; never a cage or fabric veil.
 */
function partTraceWeb(ctx) {
  const { rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const dom = (ctx.dominantAz != null) ? ctx.dominantAz : G.az0;
  const n = 2 + (rnd() < 0.4 ? 1 : 0) + (rnd() < 0.25 ? 1 : 0);
  const geos = [];
  for (let i = 0; i < n; i++) {
    const span = rr(rnd, 0.8, 1.6);
    const th0 = dom + rr(rnd, -0.7, 0.7) + i * 0.35;
    const r0 = ring.radius * rr(rnd, 0.92, 1.08);
    const r1 = ring.radius * rr(rnd, 0.75, 0.95);
    const pts = [];
    const elbows = 2 + (rnd() < 0.5 ? 1 : 0);
    for (let s = 0; s <= 16; s++) {
      const t = s / 16;
      const th = th0 + (t - 0.5) * span;
      // stepwise radial (PCB pad jumps) + soft fillet
      const step = Math.floor(t * elbows) / elbows;
      const r = r0 + (r1 - r0) * step + (r1 - r0) * 0.15 * Math.sin(Math.PI * (t * elbows % 1));
      const yOff = ring.axis.clone().multiplyScalar(rr(rnd, -0.08, 0.08) * ring.radius * Math.sin(Math.PI * t));
      // bake y jitter once per point via hash of i,s — use sin of fixed phase
      const yJ = Math.sin(i * 2.7 + s * 0.9) * T[2] * 0.8;
      pts.push(ringPoint(ring, th, r).addScaledVector(ring.axis, yJ));
    }
    geos.push(...pathModules(ctx, pts, {
      modules: 1, segs: perf ? 10 : 18, up: () => ring.axis, profile: 'oct',
      section: (t) => { const k = flowEnd(t, 0.14, 0.15) * (i === 0 ? 1.2 : 0.85); return [T[3] * 1.1 * k, T[3] * PHI * k]; },
    }));
  }
  return geos;
}

/* ---------- HARD set (Halo / Tron / Star Wars) ---------- */

/** Hard orbital — angular segmented ring in civ PROFILE (Forerunner station rail). */
function partHardOrbital(ctx) {
  const { R, rnd, G, T } = ctx;
  const hctx = hardCtx(ctx);
  const prof = langProf(ctx);
  if (!ctx.ring) {
    const F = frameFrom(rr(rnd, -0.05, 0.05), rr(rnd, 0, TAU));
    const { geos, ring } = segmentedRing(hctx, {
      F, radius: R * 1.14, gap: rr(rnd, 0.55, 0.9), phase: G.az0,
      profile: prof, kit: null, modules: 8, joint: 0.018,
      section: (t, th, kind) => {
        const k = taper(t, 0.08, 0.2);
        return knuckle(kind, T[2] * PHI * k, T[1] * 0.85 * k);
      },
    });
    ctx.ring = ring;
    return geos;
  }
  const base = ctx.ring;
  const lineAz = (base.a0 + base.a1) / 2 + Math.PI / 2;
  const Frot = base.F.clone().setPosition(0, 0, 0);
  const F = Frot
    .multiply(new THREE.Matrix4().makeRotationY(-lineAz))
    .multiply(new THREE.Matrix4().makeRotationX((ctx.orbitTilt ? rr(rnd, ...ctx.orbitTilt) : rr(rnd, 0.4, 0.7)) * (rnd() < 0.5 ? 1 : -1)))
    .multiply(new THREE.Matrix4().makeRotationY(lineAz));
  const radius = base.virtual ? R / PHI : base.radius / PHI;
  const { geos, ring } = segmentedRing(hctx, {
    F, radius, gap: rr(rnd, 0.5, 0.85), phase: base.a0 + Math.PI,
    profile: prof, kit: null, modules: 6, joint: 0.02,
    section: (t, th, kind) => {
      const k = taper(t, 0.08, 0.18);
      return knuckle(kind, T[2] * k, T[2] * PHI * 0.7 * k);
    },
  });
  ctx.inner = ring;
  return geos;
}

/** Hard equator — chamfered band around primary axis. */
function partHardEquator(ctx) {
  const { R, rnd, G, T } = ctx;
  const hctx = hardCtx(ctx);
  const c = ctx.axis;
  const q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), c);
  const F = new THREE.Matrix4().makeRotationFromQuaternion(q)
    .multiply(new THREE.Matrix4().makeRotationX(rr(rnd, 0.12, 0.28)));
  const { geos, ring } = segmentedRing(hctx, {
    F, radius: R * 1.15, gap: rr(rnd, 1.0, 1.6), phase: G.az0,
    profile: langProf(ctx), kit: null, modules: 8, joint: 0.016,
    section: (t, th, kind) => {
      const k = taper(t, 0.07, 0.15);
      return knuckle(kind, T[2] * k, T[1] * 0.7 * k);
    },
  });
  ctx.ring = ring;
  return geos;
}

/** Layered armor plates — staggered hard arcs (Halo armor layering). */
function partArmorPlates(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  // Fewer, CHUNKIER plates — Halo / Mead modular scale contrast on silhouette
  const n = Math.max(6, Math.min(G.fold * 2, 10));
  const span = (TAU / n) * rr(rnd, 0.55, 0.85);
  const geos = [];
  const layers = [1.04, 1.04 / PHI, 1.04 / (PHI * PHI)];
  foldAngles(G, n).forEach((th, i) => {
    if (!inArc(th, ring, 0.1)) return;
    const a0 = th - span / 2; const a1 = th + span / 2;
    const li = i % layers.length;
    const rad = ring.radius * layers[li];
    const thk = T[1] * (li === 0 ? 1.35 : 1 / Math.sqrt(PHI));
    geos.push(...hardArcPlate(ctx, ring, a0, a1, rad, (t) => {
      const k = taper(t, 0.1, 0.12);
      return [thk * 0.85 * k, T[0] * (0.85 + 0.25 * (1 - li / layers.length)) * k];
    }));
    // protruding facade brick at plate mid — breaks smooth blob outline
    if (li === 0 && i % 2 === 0) {
      const mid = ringPoint(ring, th, rad * 1.02);
      const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
      const radV = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
      geos.push(plateBox(
        mid.clone().addScaledVector(radV, T[1] * 0.35),
        tang, ring.axis,
        ring.radius * span * rr(rnd, 0.28, 0.42),
        T[0] * rr(rnd, 0.9, 1.4),
        T[1] * rr(rnd, 0.7, 1.1),
      ));
    }
  });
  return geos;
}

/** Ring-station ribs — radial hard struts (Halo installation ribs). */
function partStationRibs(ctx) {
  const { R, rnd, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const hctx = hardCtx(ctx);
  const innerR = ctx.inner ? ctx.inner.radius : R / (PHI * PHI);
  const n = Math.min(G.fold, 4); // sparse — full ring of ribs = sleeve wall
  const geos = [];
  for (const th of foldAngles(G, n)) {
    if (!inArc(th, ring, 0.15)) continue;
    const p0 = ringPoint(ring, th, ring.radius * 0.99);
    const p1 = ringPoint(ring, th, innerR);
    const pts = [p0, p0.clone().lerp(p1, 0.5).addScaledVector(ring.axis, (rnd() < 0.5 ? 1 : -1) * T[1] * 0.3), p1];
    const side = new V3().crossVectors(ring.axis, p1.clone().sub(p0)).normalize();
    geos.push(...pathModules(hctx, pts, {
      modules: 2, kit: null, joint: 0.02, segs: perf ? 6 : 12, up: () => side, profile: langProf(ctx),
      section: (t, kind) => {
        const k = taper(t, 0.1, 0.25);
        return knuckle(kind, T[2] * k, T[2] * PHI * 0.6 * k);
      },
    }));
  }
  return geos;
}

/** Truss web — angular strut lattice between fold chords (no soft bows). */
function partTrussWeb(ctx) {
  const { G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring || ring.ecc) return [];
  const hctx = hardCtx(ctx);
  const n = G.fold;
  const kStep = n === 5 ? 2 : 2;
  const geos = [];
  const ths = foldAngles(G, n);
  for (let i = 0; i < n; i++) {
    const a = ths[i]; const b = ths[(i + kStep) % n];
    if (!inArc(a, ring, 0.1) || !inArc(b, ring, 0.1)) continue;
    const pa = ringPoint(ring, a, ring.radius * 0.96);
    const pb = ringPoint(ring, b, ring.radius * 0.96);
    const mid = pa.clone().add(pb).multiplyScalar(0.5).addScaledVector(ring.axis, pa.distanceTo(pb) * 0.04);
    // two-segment hard truss (V) instead of soft bow
    for (const [p0, p1] of [[pa, mid], [mid, pb]]) {
      const pts = [p0, p0.clone().lerp(p1, 0.5), p1];
      const side = new V3().crossVectors(p1.clone().sub(p0), ring.axis).normalize();
      geos.push(...pathModules(hctx, pts, {
        modules: 1, kit: null, segs: perf ? 5 : 8, up: () => side, profile: 'oct',
        section: (t) => { const k = taper(t, 0.15, 0.35); return [T[3] * PHI * k, T[3] * k]; },
      }));
    }
  }
  return geos;
}

/** Chevron band — chevron / hex facade rhythm along the primary ring. */
function partChevronBand(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const n = G.fold * 3;
  const span = (TAU / n) * 0.55;
  const geos = [];
  const zig = rr(rnd, 0.02, 0.04) * ring.radius;
  foldAngles(G, n).forEach((th, i) => {
    if (!inArc(th, ring, 0.08)) return;
    const a0 = th - span / 2; const a1 = th + span / 2;
    const sgn = i % 2 ? 1 : -1;
    const rad = ring.radius * (1.02 + (i % 3) * 0.008);
    geos.push(...hardArcPlate(ctx, ring, a0, a1, rad, (t) => {
      const k = taper(t, 0.2, 0.1);
      const chev = 1 + 0.35 * Math.abs(2 * t - 1);
      return [T[3] * PHI * k * chev, T[2] * 0.9 * k];
    }));
    // chevron tip box removed — no floating brick slabs
  });
  return geos;
}

/** Bevel panels — Forerunner-ish beveled plate clusters at fold points. */
function partBevelPanels(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const geos = [];
  const n = Math.min(G.fold, 7);
  for (const th of foldAngles(G, n)) {
    if (!inArc(th, ring, 0.2)) continue;
    const P = ringPoint(ring, th, ring.radius * 1.02);
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
    // One slender streamwise plate + thin hard-arc lip (no stacked brick cubes)
    geos.push(plateBox(
      P.clone().addScaledVector(rad, T[1] * 0.15),
      tang, ring.axis,
      ring.radius * rr(rnd, 0.14, 0.22),
      T[2] * 0.45,
      T[1] * 0.55,
    ));
    {
      const span = 0.22;
      geos.push(...hardArcPlate(ctx, ring, th - span / 2, th + span / 2, ring.radius * 1.035, (t) => {
        const k = taper(t, 0.25, 0.2);
        return [T[3] * k, T[2] * PHI * k];
      }, 'oct'));
    }
  }
  return geos;
}

/** Destroyer plates — Star Wars angular hull greeble plates (geometry only). */
function partDestroyerPlates(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const geos = [];
  const count = Math.min(G.fold * 2, 10);
  for (let k = 0; k < count; k++) {
    const th = G.az0 + k * GOLDEN_ANGLE;
    if (!inArc(th, ring, 0.1)) continue;
    const P = ringPoint(ring, th, ring.radius * rr(rnd, 0.98, 1.04));
    const rad = new V3(Math.cos(th), 0, Math.sin(th)).transformDirection(ring.F);
    const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
    // Always streamwise along tangent — no axis-aligned brick stubs
    geos.push(plateBox(
      P.clone().addScaledVector(rad, T[3] * 0.35),
      tang, ring.axis,
      ring.radius * rr(rnd, 0.12, 0.22),
      T[3] * rr(rnd, 0.35, 0.55),
      T[2] * rr(rnd, 0.28, 0.45),
    ));
  }
  return geos;
}

/** Cycle rail — Tron light-cycle angular guide rail (hard band, no neon). */
function partCycleRail(ctx) {
  const { rnd, G, T } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const hctx = hardCtx(ctx);
  const gap = rr(rnd, 0.9, 1.4);
  const { geos } = segmentedRing(hctx, {
    F: ring.F, radius: ring.radius * rr(rnd, 1.06, 1.12), gap, phase: G.az0 + 0.4,
    y: ring.y || null,
    profile: 'blade', kit: null, modules: 10, joint: 0.012,
    section: (t, th, kind) => {
      const k = taper(t, 0.05, 0.3);
      // thin tall rail — light-cycle ribbon silhouette without emission
      return knuckle(kind, T[1] * 1.1 * k, T[3] * PHI * k);
    },
  });
  return geos;
}

/** Hex lattice — hex/chevron spoke facade between ring and inner. */
function partHexLattice(ctx) {
  const { R, G, T, perf } = ctx;
  const ring = ensureRefRing(ctx);
  if (!ring) return [];
  const hctx = hardCtx(ctx);
  const innerR = ctx.inner ? ctx.inner.radius : R / (PHI * Math.sqrt(PHI));
  const n = Math.min(G.fold, 5); // open lattice, not a closed panel cage
  const geos = [];
  const ths = foldAngles(G, Math.max(n * 2, G.fold));
  for (let i = 0; i < n; i++) {
    const th = ths[Math.floor((i + 0.5) * ths.length / n) % ths.length];
    if (!inArc(th, ring, 0.08)) continue;
    const pOut = ringPoint(ring, th, ring.radius * 0.985);
    const pIn = ringPoint(ring, th, innerR);
    // hex zigzag: out → mid-offset → in
    const tang = new V3(-Math.sin(th), 0, Math.cos(th)).transformDirection(ring.F);
    const mid = pOut.clone().lerp(pIn, 0.5).addScaledVector(tang, (i % 2 ? 1 : -1) * (ring.radius - innerR) * 0.18);
    for (const [p0, p1] of [[pOut, mid], [mid, pIn]]) {
      const pts = [p0, p0.clone().lerp(p1, 0.5), p1];
      const side = new V3().crossVectors(p1.clone().sub(p0), ring.axis).normalize();
      geos.push(...pathModules(hctx, pts, {
        modules: 1, kit: null, segs: perf ? 4 : 7, up: () => side, profile: 'oct',
        section: (t) => { const k = taper(t, 0.2, 0.4); return [T[3] * k, T[3] * 1.1 * k]; },
      }));
    }
  }
  return geos;
}

/**
 * density role (点线面) — compositional hierarchy for PART pick:
 *   surface  shells / plates / bands that carry silhouette mass
 *   line     spars / ribs / filaments / rails (sparse accent)
 *   point    reserved for instanced pods at sockets (not PART ids)
 * Prefer surfaces; at most one line accent per star; never line-only clutter.
 */
export const PARTS = {
  // soft set — Ma Yansong / Hadid / Berkey
  orbitalRing: { id: 'orbitalRing', label: '轨道环', set: 'soft', density: 'line', build: partOrbitalRing },
  equatorRing: { id: 'equatorRing', label: '赤道环', set: 'soft', density: 'line', build: partEquatorRing },
  starChords: { id: 'starChords', label: '星形弦索', set: 'soft', density: 'line', build: partStarChords },
  pylons: { id: 'pylons', label: '拱形塔柱', set: 'soft', density: 'line', build: partPylons },
  meridianRibs: { id: 'meridianRibs', label: '悬挑经肋', set: 'soft', density: 'line', build: partMeridianRibs },
  spiralArm: { id: 'spiralArm', label: '对数螺旋臂', set: 'soft', density: 'line', build: partSpiralArm },
  counterShell: { id: 'counterShell', label: '副壳叶', set: 'soft', density: 'surface', build: partCounterShell },
  softFilament: { id: 'softFilament', label: '天线桁架', set: 'soft', density: 'line', build: partSoftFilament },
  hullStack: { id: 'hullStack', label: '叠层船体', set: 'soft', density: 'surface', build: partHullStack },
  cuspBand: { id: 'cuspBand', label: '软角装甲带', set: 'soft', density: 'surface', build: partCuspBand },
  petalFan: { id: 'petalFan', label: '船体瓣块', set: 'soft', density: 'surface', build: partPetalFan },
  drapeArc: { id: 'drapeArc', label: '峡谷拱肋', set: 'soft', density: 'surface', build: partDrapeArc },
  braidTendril: { id: 'braidTendril', label: '编织卷须', set: 'soft', density: 'line', build: partBraidTendril },
  ribPanels: { id: 'ribPanels', label: '脊肋镶板', set: 'soft', density: 'surface', build: partRibPanels },
  creaseBand: { id: 'creaseBand', label: '折纸棱带', set: 'soft', density: 'surface', build: partCreaseBand },
  traceWeb: { id: 'traceWeb', label: '迹线网', set: 'soft', density: 'line', build: partTraceWeb },
  // hard set — Halo / Tron / Star Wars
  hardOrbital: { id: 'hardOrbital', label: '硬轨环', set: 'hard', density: 'line', build: partHardOrbital },
  hardEquator: { id: 'hardEquator', label: '硬赤道环', set: 'hard', density: 'line', build: partHardEquator },
  armorPlates: { id: 'armorPlates', label: '层叠装甲板', set: 'hard', density: 'surface', build: partArmorPlates },
  stationRibs: { id: 'stationRibs', label: '环站肋', set: 'hard', density: 'line', build: partStationRibs },
  trussWeb: { id: 'trussWeb', label: '桁架网', set: 'hard', density: 'line', build: partTrussWeb },
  chevronBand: { id: 'chevronBand', label: '人字舷带', set: 'hard', density: 'surface', build: partChevronBand },
  bevelPanels: { id: 'bevelPanels', label: '斜切面板', set: 'hard', density: 'surface', build: partBevelPanels },
  destroyerPlates: { id: 'destroyerPlates', label: '舰体装甲片', set: 'hard', density: 'surface', build: partDestroyerPlates },
  cycleRail: { id: 'cycleRail', label: '光轮导轨', set: 'hard', density: 'line', build: partCycleRail },
  hexLattice: { id: 'hexLattice', label: '六角格架', set: 'hard', density: 'line', build: partHexLattice },
};
export const PART_IDS = Object.keys(PARTS);
export const SOFT_PART_IDS = PART_IDS.filter((id) => PARTS[id].set === 'soft');
export const HARD_PART_IDS = PART_IDS.filter((id) => PARTS[id].set === 'hard');

/* ===================== MODULE LANGUAGE (one per civilization) ===================== */
/**
 * Harmony rule: modular base + random combination must agree. A seed picks
 * ONE language (ribbon|deck|blade) and ONE mix mode per civilization:
 *   major   kit + section family for every primary / bridge member
 *   family  organic section family (ORGANIC: soft band / wing-deck / lens foil)
 *           + its shell-edge rule (rolled / flat / sharp) for petals, gores, drapes
 *   mix     coordinates soft+hard PARTS (complementary roles, shared φ ladder);
 *           soft PARTS use organic loft, hard PARTS force hard-surface PROFILE
 *   T0      one characteristic thickness → one φ ladder (T0, T0/φ, T0/φ², T0/φ³);
 *           smaller systems step DOWN the same ladder by whole φ steps
 *   joint   module rhythm (Fibonacci word → soft pinches / knuckle swells)
 *   bridges bridge styles allowed in this language
 *   pod     fused hub module (instanced) where members meet; clamp = hard-mode kit clamp
 * Gestures + mix vary; the language / φ ladder never do.
 */
export const LANGUAGES = {
  ribbon: { id: 'ribbon', label: '带式', family: 'ribbon', major: { kit: 'band', profile: 'band' }, T0: 0.22, joint: 0.85, bridges: ['arch', 'twist', 'skin'], clamp: 'band_B', pod: 'pod_ribbon' },
  deck: { id: 'deck', label: '甲板式', family: 'deck', major: { kit: 'deck', profile: 'deck' }, T0: 0.23, joint: 0.65, bridges: ['arch', 'catenary', 'skin', 'truss'], clamp: 'deck_B', pod: 'pod_deck' },
  blade: { id: 'blade', label: '刃式', family: 'blade', major: { kit: 'blade', profile: 'blade' }, T0: 0.2, joint: 1.1, bridges: ['twin', 'arch', 'truss', 'twist'], clamp: 'blade_A', pod: 'pod_blade' },
};
export const LANGUAGE_IDS = Object.keys(LANGUAGES);

/* ===================== GESTURE POOL (seed-picked, star-type free) ===================== */
/**
 *  native  language this gesture was drawn for (biases the civ language pick)
 *  tStep   φ-power offset on the shared T0 (whole / half φ steps only)
 *  w       pick weight in the free pool (organic v5 gestures weighted up)
 *  tags    optional genre tags (bias only, never a lock)
 *  core    secondaries always built with this gesture (they complete it)
 *  extra   optional secondaries; seed picks 0–2 (in list order)
 */
/**
 *  core / extra       soft PARTS (flowing)
 *  hardCore / hardExtra hard PARTS (armor / frame) — complementary roles
 * Mix mode picks from both pools with shared φ thickness.
 */

/* ---- Crop-circle / φ LAYOUT SKELETON → grow ribbon/deck/blade volume ---- */
/** Loft a polyline with civ language; weight maj|sec|min → φ thickness ladder. */
function loftSkeletonPath(ctx, pathDesc, { modules = 4 } = {}) {
  const pts = pathDesc.pts;
  if (!pts || pts.length < 2) return [];
  const w = pathDesc.weight || (pathDesc.maj ? 'maj' : 'min');
  // φ thickness hierarchy — maj owns silhouette; sec/min step down.
  // pc8 glyph×0.55 left weak sticks; restore near-full φ mass (spine/dildo still killed elsewhere).
  const glyphThin = !!(ctx.gesture && String(ctx.gesture).startsWith('glyph'));
  // pc10b: aggressive Syd-Mead deck/ribbon mass (still no spine/thunder-shell)
  const gMul = glyphThin ? (w === 'maj' ? 1.48 : w === 'sec' ? 1.18 : 0.98) : 1.0; // pc12c readable ring mass, still open
  const tMul = (w === 'maj' ? 1.0 : w === 'sec' ? 1 / PHI : 1 / (PHI * PHI)) * gMul;
  const T0 = ctx.T[0] * tMul;
  const T1 = ctx.T[Math.min(2, ctx.T.length - 1)] * tMul;
  const upN = ctx.axis ? ctx.axis.clone() : new V3(0, 1, 0);
  const isBand = !!(pathDesc.closed || pathDesc.radius != null || (pts.length >= 12));
  const nMod = pts.length <= 3 ? 1 : (w === 'maj' ? (isBand ? modules + 2 : modules + 1) : Math.max(2, modules));
  const segs = pathDesc.segs || (ctx.perf || ctx.multi ? (pts.length <= 3 ? 8 : 36) : (pts.length <= 3 ? 12 : (isBand ? 88 : 64)));
  const nrmP = pathDesc.nrm || null; // pc29d companion member plane normal
  const upFn = nrmP ? (pathDesc.upMode === 'hoop' ? ((s, P) => { const r = P.clone().addScaledVector(nrmP, -P.dot(nrmP)); return r.lengthSq() > 1e-12 ? r.normalize() : nrmP; }) : (() => nrmP)) : (() => upN);
  const path = curvePath(pts, upFn);
  const hard = ctx.style === 'hard';
  // pc10f: NEVER loft glyphs as hairline blade — force deck/ribbon mass for Syd-Mead readability
  // (civ blade language still allowed on non-glyph gestures; glyph silhouette owns deck width)
  const softProf = isBand ? 'deck' : 'band';
  path.closedLoop = !!(pathDesc.closed || pts[0].distanceTo(pts[pts.length - 1]) < Math.max(0.25, 0.04 * path.length));
  path.glowCrown = softProf === 'band' ? 'z' : 'y';
  const capOpen = softProf === 'deck' && GLYPHSEG.on && !path.closedLoop && (GLYPHSEG.units.has('cap_deck') || GLYPHSEG.units.has('cap_deck_perf'));
  const secFn = (fatMul, deckMul) => (s, kind) => {
    const k = capOpen ? 1 : flowEnd(s, pathDesc.endLen ?? 0.08, pathDesc.endTip ?? 0.04); // end cap replaces the taper; closed rings keep it
    const fat = glyphThin && w === 'maj' ? 1.35 * fatMul : (glyphThin && w === 'sec' ? 1.15 * fatMul : fatMul);
    const deckW = glyphThin ? (isBand ? 1.32 * deckMul : 1.10 * deckMul) : deckMul; // pc12c
    // Wide flat deck: a = thickness, b = deck width (swap-friendly via loft)
    const [a, b] = knuckle(kind, T0 * 1.35 * k * fat, T1 * 2.10 * k * fat * deckW);
    return [a, b];
  };
  const glyphSweep = {
    profile: softProf,
    kit: null, // procedural loft — avoid thin blade_A / hard kit modules on glyphs
    glyphSeg: w, // GLYPHSEG: tiled segment units when enabled (default off → loft); weight drives the perf fallback
    modules: nMod,
    joint: 0.004,
    segs,
    section: ctx.glyphPart ? secFn(...(ctx.glyphPart === 'ribbon' ? [0.70, 1.40] : ctx.glyphPart === 'blade' ? [1.18, 0.60] : [1.0, 1.0])) : secFn(1.0, 1.0), // pc29a companion part
  };
  const { geos } = sweepPath(ctx, path, glyphSweep);
  for (const g of geos) g.userData.__skel = { sub: 'main' };
  // Berkey under-ribbon for maj bands — stacked modular deck mass
  if (glyphThin && isBand && w === 'maj' && pts.length >= 8 && (!ctx.compVariant || pathDesc.stack)) { // pc29a: companions single layer (pc29d: except the form's main member)
    const off = (nrmP || upN).clone().normalize().multiplyScalar(T0 * 1.55);
    const pts2 = pts.map((p) => p.clone().add(off));
    const path2 = curvePath(pts2, upFn);
    path2.closedLoop = path.closedLoop; path2.glowCrown = path.glowCrown;
    const g2 = sweepPath(ctx, path2, {
      profile: softProf,
      kit: null,
      glyphSeg: 'maj', // GLYPHSEG (under-ribbon of a maj band)
      modules: Math.max(2, nMod - 1),
      joint: 0.004,
      segs: Math.max(24, Math.floor(segs * 0.75)),
      section: secFn(0.78, 0.92),
    });
    for (const g of g2.geos) g.userData.__skel = { sub: 'underRibbon' };
    geos.push(...g2.geos);
  }
  return geos;
}

/** pc29a: companion variant of a glyph layout -- own ring subset / phase, own orientation, no short radial rods. */
function applyCompanionVariant(layout, cv) {
  const Z = new V3(0, 0, 1).transformDirection(layout.F);
  const Q = cv.q;
  const rings = layout.rings.slice(cv.ringStart, cv.ringStart + cv.ringN);
  layout.rings = (rings.length ? rings : layout.rings.slice(0, cv.ringN)).map((r, i) => {
    const qs = new THREE.Quaternion().setFromAxisAngle(Z, cv.phase + i * cv.phaseStep);
    return { ...r, pts: r.pts.map((p) => p.clone().applyQuaternion(qs).applyQuaternion(Q)) };
  });
  const curved = (pts) => { const A = pts[0], B = pts[pts.length - 1]; const ch = B.clone().sub(A); const L = ch.length(); if (L < 1e-6) return true; ch.divideScalar(L);
    let dev = 0; for (const q of pts) { const w = q.clone().sub(A); dev = Math.max(dev, w.addScaledVector(ch, -w.dot(ch)).length()); } return dev >= 0.06 * L; }; // pc29c
  layout.paths = layout.paths.filter((p) => p.pts && p.pts.length > 3 && curved(p.pts)).map((p) => ({ ...p, pts: p.pts.map((q) => q.clone().applyQuaternion(Q)) }));
  layout.axis = layout.axis.clone().applyQuaternion(Q);
  layout.sockets = layout.sockets.map((so) => ({ ...so, P: so.P.clone().applyQuaternion(Q), N: so.N.clone().applyQuaternion(Q), T: so.T.clone().applyQuaternion(Q) }));
  layout.F = new THREE.Matrix4().makeRotationFromQuaternion(Q).multiply(layout.F);
  layout.ring = { ...layout.ring, F: layout.F, axis: layout.axis };
  return layout;
}

function growGlyphFromLayout(ctx, kind) {
  const layout = planGlyphLayout(kind, ctx.R, { az0: ctx.G?.az0 ?? 0, perf: !!ctx.perf });
  const cv = ctx.compVariant || null; // pc29a
  if (cv && cv.form) return growCompanionForm(ctx, kind, cv); // pc29d
  if (cv) applyCompanionVariant(layout, cv);
  // Stash axis for loft up-vector
  ctx.axis = layout.axis;
  const geos = [];
  // maj body owns silhouette; sec accents fill modular civ language (ribbon/deck/blade)
  const body = layout.paths.filter((p) => p.weight === 'maj' || p.maj);
  const mid = layout.paths.filter((p) => p.weight === 'sec');
  const fine = layout.paths.filter((p) => p.weight === 'min' || (!p.maj && p.weight !== 'sec' && p.weight !== 'maj'));
  const bodyUse = body.length ? body : mid.slice(0, Math.ceil(mid.length * 0.55));
  const midUse = body.length ? mid : mid.slice(bodyUse.length);
  // pc10b: rings dominate silhouette; maj paths as thick connectors; almost no fines
  const ringCap = cv ? Math.min(layout.rings.length, cv.ringN) : Math.min(layout.rings.length, ctx.multi || ctx.perf ? 4 : 6);
  for (let ri = 0; ri < ringCap; ri++) {
    const ring = layout.rings[ri];
    for (const g of loftSkeletonPath(ctx, ring, { modules: ring.weight === 'maj' ? 8 : 6 })) {
      g.userData.__src = { group: 'ring', index: ri, weight: ring.weight, glyph: kind };
      geos.push(g);
    }
  }
  const bodyCap = cv ? Math.min(bodyUse.length, cv.bodyN) : (ctx.multi || ctx.perf ? Math.min(bodyUse.length, 12) : Math.min(bodyUse.length, 18));
  for (let i = 0; i < bodyCap; i++) {
    for (const g of loftSkeletonPath(ctx, bodyUse[i], { modules: ctx.perf ? 3 : 6 })) {
      g.userData.__src = { group: 'body', index: i, weight: bodyUse[i].weight, glyph: kind };
      geos.push(g);
    }
  }
  const midCap = cv ? Math.min(midUse.length, cv.midN) : (ctx.multi || ctx.perf ? Math.min(midUse.length, 6) : Math.min(midUse.length, 10));
  for (let i = 0; i < midCap; i++) {
    for (const g of loftSkeletonPath(ctx, midUse[i], { modules: 3 })) {
      g.userData.__src = { group: 'mid', index: i, weight: midUse[i].weight, glyph: kind };
      geos.push(g);
    }
  }
  const fineCap = cv ? 0 : (ctx.multi || ctx.perf ? Math.min(fine.length, 2) : Math.min(fine.length, 4));
  for (let i = 0; i < fineCap; i++) {
    for (const g of loftSkeletonPath(ctx, fine[i], { modules: 1 })) {
      g.userData.__src = { group: 'fine', index: i, weight: fine[i].weight, glyph: kind };
      geos.push(g);
    }
  }
  // No pod beads on glyphs — vertical pods read as phallic spikes into star (keep dead)
  const instances = [];
  return {
    geos,
    ring: layout.ring,
    axis: layout.axis,
    label: 'glyph' + kind[0].toUpperCase() + kind.slice(1),
    glyph: kind,
    sockets: layout.sockets,
    instances,
  };
}

/** pc29d: companion form -> oriented curved members lofted in the civ language (part = ribbon/deck/blade section). */
function growCompanionForm(ctx, kind, cv) {
  const f = planCompanionForm(cv.form, ctx.R, { phase: cv.fphase, k: cv.k, n: 64 });
  const Q = cv.q; const rot = (v) => v.clone().applyQuaternion(Q);
  const axis = rot(new V3(0, 1, 0));
  ctx.axis = axis;
  const geos = [];
  for (let mi = 0; mi < f.members.length; mi++) {
    const m = f.members[mi];
    const pd = { ...m, pts: m.pts.map(rot), nrm: rot(m.nrm).normalize(), segs: ctx.perf ? 40 : 72, endLen: 0.05, endTip: 0.30 };
    for (const g of loftSkeletonPath(ctx, pd, { modules: m.weight === 'maj' ? 8 : 5 })) {
      g.userData.__src = { group: 'form', index: mi, weight: m.weight, glyph: kind };
      geos.push(g);
    }
  }
  const F = new THREE.Matrix4().makeRotationFromQuaternion(Q);
  const sockets = [];
  for (let i = 0; i < 8; i++) { const a = cv.fphase + (i / 8) * Math.PI * 2; const P = rot(new V3(Math.cos(a) * ctx.R, Math.sin(a) * ctx.R, 0)); sockets.push({ P, N: P.clone().normalize(), T: axis.clone() }); }
  return { geos, ring: { F, axis, radius: ctx.R, a0: 0, a1: Math.PI * 2, closed: true, virtual: true }, axis,
    label: 'glyph' + kind[0].toUpperCase() + kind.slice(1), glyph: kind, sockets, instances: [] };
}

function primGlyphOrrery(ctx) { return growGlyphFromLayout(ctx, 'orrery'); }
function primGlyphRadiate(ctx) { return growGlyphFromLayout(ctx, 'radiate'); }
function primGlyphGeodesic(ctx) { return growGlyphFromLayout(ctx, 'geodesic'); }
function primGlyphSoccer(ctx) { return growGlyphFromLayout(ctx, 'soccer'); }
function primGlyphLatlong(ctx) { return growGlyphFromLayout(ctx, 'latlong'); }
function primGlyphCloud(ctx) { return growGlyphFromLayout(ctx, 'cloud'); }


export const GESTURES = {
  glyphOrrery: { id: 'glyphOrrery', label: 'glyphOrrery', build: primGlyphOrrery, native: 'ribbon', tStep: 0.75, w: 2.4, tags: ['disc', 'cage'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'orrery' },
  glyphRadiate: { id: 'glyphRadiate', label: 'glyphRadiate', build: primGlyphRadiate, native: 'blade', tStep: 0.75, w: 2.2, tags: ['shell', 'cage'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'radiate' },
  glyphGeodesic: { id: 'glyphGeodesic', label: 'glyphGeodesic', build: primGlyphGeodesic, native: 'ribbon', tStep: 0.75, w: 2.3, tags: ['shell', 'cage'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'geodesic' },
  glyphSoccer: { id: 'glyphSoccer', label: 'glyphSoccer', build: primGlyphSoccer, native: 'deck', tStep: 0.75, w: 2.1, tags: ['shell', 'cage'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'soccer' },
  glyphLatlong: { id: 'glyphLatlong', label: 'glyphLatlong', build: primGlyphLatlong, native: 'ribbon', tStep: 0.75, w: 2.2, tags: ['shell', 'disc'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'latlong' },
  glyphCloud: { id: 'glyphCloud', label: 'glyphCloud', build: primGlyphCloud, native: 'blade', tStep: 0.75, w: 2.0, tags: ['shell', 'disc'],
    core: [], extra: [], hardCore: [], hardExtra: [], glyph: 'cloud' },
  lotusShell: { id: 'lotusShell', label: '层叠壳', build: primLotusShell, native: 'blade', tStep: 0, w: 0.52, tags: ['shell'],
    core: ['ribPanels'], extra: ['hullStack', 'creaseBand', 'petalFan'],
    hardCore: ['armorPlates'], hardExtra: ['bevelPanels', 'chevronBand', 'destroyerPlates'] },
  coralDelta: { id: 'coralDelta', label: '分叉盘', build: primCoralDelta, native: 'deck', tStep: 0, w: 0.48, tags: ['disc'],
    core: [], extra: ['hullStack', 'traceWeb', 'drapeArc', 'softFilament'],
    hardCore: [], hardExtra: ['destroyerPlates', 'trussWeb', 'armorPlates'] },
  dropletVeil: { id: 'dropletVeil', label: '变径壳带', build: primDropletVeil, native: 'ribbon', tStep: -0.5, w: 0.46, tags: ['shell'],
    core: [], extra: ['hullStack', 'ribPanels', 'creaseBand', 'cuspBand'],
    hardCore: ['bevelPanels'], hardExtra: ['armorPlates', 'destroyerPlates'] },
  nautilusShell: { id: 'nautilusShell', label: '对数螺壳', build: primNautilusShell, native: 'ribbon', tStep: 0, w: 0.5, tags: ['shell', 'disc'],
    core: [], extra: ['ribPanels', 'hullStack', 'traceWeb', 'spiralArm'],
    hardCore: ['armorPlates'], hardExtra: ['bevelPanels', 'chevronBand'] },
  drapeWaterfall: { id: 'drapeWaterfall', label: '脊谷壳', build: primDrapeWaterfall, native: 'blade', tStep: 0, w: 0.5, tags: ['disc', 'shell'],
    core: [], extra: ['ribPanels', 'hullStack', 'creaseBand', 'traceWeb'],
    hardCore: ['armorPlates'], hardExtra: ['bevelPanels', 'destroyerPlates'] },
  nestedShells: { id: 'nestedShells', label: '嵌套壳', build: primNestedShells, native: 'ribbon', tStep: 0, w: 0.48, tags: ['shell'],
    core: [], extra: ['hullStack', 'ribPanels', 'creaseBand', 'counterShell'],
    hardCore: ['armorPlates'], hardExtra: ['bevelPanels', 'destroyerPlates'] },
  saddleBand: { id: 'saddleBand', label: '鞍形带', build: primSaddleBand, native: 'ribbon', tStep: 0, w: 0.4, tags: ['disc', 'cage'],
    core: [], extra: ['hullStack', 'creaseBand', 'ribPanels', 'cuspBand'],
    hardCore: [], hardExtra: ['armorPlates', 'chevronBand', 'bevelPanels'] },
  mountainShell: { id: 'mountainShell', label: '尖脊壳', build: primMountainShell, native: 'ribbon', tStep: 0.5, w: 0.46, tags: ['shell'],
    core: ['counterShell'], extra: ['hullStack', 'ribPanels', 'creaseBand'],
    hardCore: ['armorPlates'], hardExtra: ['bevelPanels', 'destroyerPlates'] },
  accretionRibbon: { id: 'accretionRibbon', label: '环盘带', build: primAccretionRibbon, native: 'deck', tStep: 0, w: 0.38, tags: ['disc'],
    core: [], extra: ['hullStack', 'ribPanels', 'traceWeb', 'creaseBand'],
    hardCore: [], hardExtra: ['destroyerPlates', 'chevronBand', 'armorPlates'] },
  brokenRibbon: { id: 'brokenRibbon', label: '断口环带', build: primBrokenRibbon, native: 'blade', tStep: -0.5, w: 0.36, tags: ['disc'],
    core: [], extra: ['hullStack', 'creaseBand', 'drapeArc'],
    hardCore: [], hardExtra: ['armorPlates', 'bevelPanels', 'destroyerPlates'], orbitTilt: [1.05, 1.35], ribCount: 1 },
  crossedBands: { id: 'crossedBands', label: '交叉环带', build: primCrossedBands, native: 'ribbon', tStep: 0, w: 0.36, tags: ['disc', 'cage'],
    core: [], extra: ['hullStack', 'ribPanels', 'creaseBand'],
    hardCore: [], hardExtra: ['armorPlates', 'chevronBand', 'bevelPanels'] },
  spiralWellArm: { id: 'spiralWellArm', label: '螺旋臂', build: primSpiralWellArm, native: 'deck', tStep: 0, w: 0.42, tags: ['disc'],
    core: [], extra: ['hullStack', 'traceWeb', 'ribPanels'],
    hardCore: [], hardExtra: ['destroyerPlates', 'armorPlates', 'chevronBand'] },
  hyperboloidLantern: { id: 'hyperboloidLantern', label: '双曲面壳', build: primHyperboloidLantern, native: 'ribbon', tStep: -0.5, w: 0.44, tags: ['shell', 'disc'],
    core: [], extra: ['hullStack', 'creaseBand', 'ribPanels', 'drapeArc'],
    hardCore: ['bevelPanels'], hardExtra: ['armorPlates', 'destroyerPlates'] },
  mobiusBand: { id: 'mobiusBand', label: '扭转闭环', build: primMobiusBand, native: 'ribbon', tStep: 0, w: 0.42, tags: ['shell', 'disc'],
    core: [], extra: ['hullStack', 'creaseBand', 'ribPanels'],
    hardCore: [], hardExtra: ['armorPlates', 'chevronBand', 'bevelPanels'] },
  eccentricOrbit: { id: 'eccentricOrbit', label: '偏心环', build: primEccentricOrbit, native: 'ribbon', tStep: 0, w: 0.36, tags: ['disc'],
    core: [], extra: ['hullStack', 'traceWeb', 'creaseBand'],
    hardCore: [], hardExtra: ['destroyerPlates', 'armorPlates', 'chevronBand'] },
};
export const GESTURE_IDS = Object.keys(GESTURES);

/** Optional genre tags — bias the free pool (×4 weight), never lock it. */
export const GENRES = {
  free: { id: 'free', label: '自由', tag: null },
  disc: { id: 'disc', label: '盘/带', tag: 'disc' },
  cage: { id: 'cage', label: '笼/环', tag: 'cage' },
  shell: { id: 'shell', label: '壳/叶', tag: 'shell' },
};
export const GENRE_IDS = Object.keys(GENRES);

/* ===================== FORM TEMPER (quiet seed emotion — no UI labels) ===================== */
/**
 * Each civilization seed picks ONE quiet temper. Tempers only tilt
 * asymmetry, mass density, openness, and mild gesture preference —
 * emotion must read from silhouette, not from named story tags.
 * Labels/moods intentionally empty so clay/UI never bolted-on-narrates.
 */
export const NARRATIVE_ROLES = {
  ruin: {
    id: 'ruin', label: '',
    gestureBias: { brokenRibbon: 1.35, hyperboloidLantern: 1.25, eccentricOrbit: 1.25, nestedShells: 1.1, drapeWaterfall: 1.1 },
    preferSoft: ['hullStack', 'creaseBand', 'drapeArc'],
    preferHard: ['destroyerPlates', 'bevelPanels'],
    maxExtra: 1, asym: 1.35, mass: 0.85, open: 1.3,
  },
  ascending: {
    id: 'ascending', label: '',
    gestureBias: { spiralWellArm: 1.3, lotusShell: 1.25, nautilusShell: 1.2, mountainShell: 1.15, accretionRibbon: 1.1 },
    preferSoft: ['hullStack', 'ribPanels', 'spiralArm'],
    preferHard: ['cycleRail', 'chevronBand'],
    maxExtra: 2, asym: 1.15, mass: 1.15, open: 0.95,
  },
  siege: {
    id: 'siege', label: '',
    gestureBias: { crossedBands: 1.3, saddleBand: 1.15, mountainShell: 1.2, nestedShells: 1.15, mobiusBand: 1.1 },
    preferSoft: ['hullStack', 'creaseBand', 'ribPanels'],
    preferHard: ['armorPlates', 'trussWeb', 'bevelPanels'],
    maxExtra: 2, asym: 1.08, mass: 1.25, open: 0.85,
  },
  garden: {
    id: 'garden', label: '',
    gestureBias: { coralDelta: 1.35, lotusShell: 1.25, dropletVeil: 1.2, nestedShells: 1.15, nautilusShell: 1.1 },
    preferSoft: ['hullStack', 'petalFan', 'traceWeb', 'counterShell'],
    preferHard: ['bevelPanels'],
    maxExtra: 2, asym: 1.25, mass: 1.0, open: 1.15,
  },
  scar: {
    id: 'scar', label: '',
    gestureBias: { brokenRibbon: 1.3, drapeWaterfall: 1.25, hyperboloidLantern: 1.2, eccentricOrbit: 1.15, accretionRibbon: 1.1 },
    preferSoft: ['creaseBand', 'drapeArc', 'ribPanels'],
    preferHard: ['destroyerPlates', 'trussWeb'],
    maxExtra: 1, asym: 1.42, mass: 0.9, open: 1.35,
  },
  beacon: {
    id: 'beacon', label: '',
    gestureBias: { mountainShell: 1.3, nautilusShell: 1.2, lotusShell: 1.15, hyperboloidLantern: 1.15, saddleBand: 1.1 },
    preferSoft: ['hullStack', 'ribPanels', 'creaseBand'],
    preferHard: ['armorPlates', 'chevronBand'],
    maxExtra: 2, asym: 1.2, mass: 1.2, open: 0.9,
  },
};
export const NARRATIVE_IDS = Object.keys(NARRATIVE_ROLES);

/** Seed → quiet form temper (even free pick; no beauty-tag bias). */
export function pickNarrative(seed) {
  const rnd = mulberry32((seed ^ hashStr('story:role') ^ 0x2f1bbcdc) >>> 0);
  const ids = NARRATIVE_IDS;
  // near-even — form temper should not shout a named mood
  const w = ids.map(() => 1);
  let x = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ids.length; i++) { x -= w[i]; if (x <= 0) return ids[i]; }
  return ids[0];
}

/** Sibling groups: picking two from same group = near-duplicate wallpaper. */
const SIBLING_GROUPS = [
  ['drapeArc', 'braidTendril', 'softFilament', 'traceWeb'], // thin line clutter
  ['cuspBand', 'petalFan', 'creaseBand'], // similar soft plate bands
  ['orbitalRing', 'equatorRing', 'hardOrbital', 'hardEquator'], // coax ring twins
  ['armorPlates', 'destroyerPlates', 'bevelPanels'], // hard plate family — allow 1 only
  ['ribPanels', 'meridianRibs', 'stationRibs'], // rib languages
];

function suppressSiblingDupes(ids) {
  const out = [];
  const usedGroups = new Set();
  for (const id of ids) {
    const g = SIBLING_GROUPS.findIndex((sg) => sg.includes(id));
    if (g >= 0 && usedGroups.has(g)) continue; // drop near-duplicate sibling
    if (g >= 0) usedGroups.add(g);
    out.push(id);
  }
  return out;
}

/** Seed → gesture id (weighted, genre-biased, optional exclusion list). */
export function pickGesture(seed, { genre = 'free', exclude = [], story = null } = {}) {
  const rnd = mulberry32((seed ^ hashStr('gesture:pool') ^ 0x51ed270b) >>> 0);
  const tag = GENRES[genre]?.tag || null;
  const role = story && NARRATIVE_ROLES[story] ? NARRATIVE_ROLES[story] : null;
  let ids = GESTURE_IDS.filter((id) => !exclude.includes(id));
  if (!ids.length) ids = GESTURE_IDS;
  // Crop-circle / φ wireframe grammar is the DEFAULT base megastructure (~88%).
  // Legacy organic shells remain as rare accents only.
  const glyphIds = ids.filter((id) => isGlyphGesture(id));
  if (glyphIds.length && rnd() < 0.88) ids = glyphIds;
  const w = ids.map((id) => {
    let wt = GESTURES[id].w * (tag && GESTURES[id].tags.includes(tag) ? 4 : 1);
    if (role?.gestureBias?.[id]) wt *= role.gestureBias[id];
    if (isGlyphGesture(id)) wt *= 1.35;
    return wt;
  });
  let x = rnd() * w.reduce((p, q) => p + q, 0);
  for (let i = 0; i < ids.length; i++) { x -= w[i]; if (x <= 0) return ids[i]; }
  return ids[ids.length - 1];
}

/** Seed → civ language: usually the first star's native family, sometimes another (still one for all). */
export function pickLanguage(seed, gesture0) {
  const rnd = mulberry32((seed ^ hashStr('lang:civ') ^ 0x7f4a7c15) >>> 0);
  const native = GESTURES[gesture0]?.native || 'ribbon';
  return rnd() < 0.65 ? native : pick(LANGUAGE_IDS, rnd);
}

/** Whole φ steps a system of radius R sits below the reference R0 (thickness ladder snap). */
const phiStep = (R, R0 = 8) => Math.max(0, Math.round(Math.log(R0 / R) / Math.log(PHI)));

/* ===================== Assemble ===================== */

function isDegenerate(g) {
  const n = g.attributes.normal?.array;
  const p = g.attributes.position.array;
  if (!n) return false;
  const idx = g.index ? g.index.array : null;
  const count = idx ? idx.length : p.length / 3;
  if (!count) return true;
  for (let k = 0; k < count; k++) {
    const i = (idx ? idx[k] : k) * 3;
    const l = n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2];
    if (!(l > 1e-8) || !Number.isFinite(p[i] + p[i + 1] + p[i + 2])) return true;
  }
  return false;
}
const cleanGeos = (list) => list.filter((g) => { if (isDegenerate(g)) { g.dispose(); return false; } return true; });

/* ===================== MIX MODES (coordinated soft + hard) ===================== */
/**
 * Soft+hard CAN combine in one civ, but stay coordinated:
 * shared φ thickness (ctx.T), shared Fibonacci rhythm, complementary roles.
 * Modes bias primary loft style + soft/hard secondary ratios — never pure
 * exclusive soft-only / hard-only lock when both pools exist.
 */
export const MIX_MODES = {
  softBodyHardArmor: {
    id: 'softBodyHardArmor', label: '软体硬甲',
    primaryStyle: 'organic', softBias: 0.35, hardBias: 1.0, // always layer hard modular armor
  },
  hardFrameSoftSkin: {
    id: 'hardFrameSoftSkin', label: '硬骨软肤',
    primaryStyle: 'organic', softBias: 0.85, hardBias: 0.95,
    preferHardFrame: true, // favour hardOrbital/truss as structural core
  },
  softGestureHardAccent: {
    id: 'softGestureHardAccent', label: '软势硬缀',
    primaryStyle: 'organic', softBias: 0.9, hardBias: 0.7,
  },
  hardGestureSoftAccent: {
    id: 'hardGestureSoftAccent', label: '硬势软缀',
    primaryStyle: 'hard', softBias: 0.7, hardBias: 0.85,
  },
};
export const MIX_MODE_IDS = Object.keys(MIX_MODES);

export function pickMixMode(seed, gestureId) {
  const rnd = mulberry32((seed ^ hashStr('mix:civ:' + (gestureId || '')) ^ 0x2c1b3c6d) >>> 0);
  // shell gestures lean softBodyHardArmor; cage lean hardFrameSoftSkin
  const tags = GESTURES[gestureId]?.tags || [];
  const weights = MIX_MODE_IDS.map((id) => {
    let w = 1;
    if (id === 'softBodyHardArmor' && tags.includes('shell')) w = 2.2;
    if (id === 'hardFrameSoftSkin' && tags.includes('cage')) w = 2.2;
    if (id === 'softGestureHardAccent' && tags.includes('disc')) w = 1.6;
    if (id === 'hardGestureSoftAccent' && tags.includes('cage')) w = 1.4;
    return w;
  });
  let x = rnd() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < MIX_MODE_IDS.length; i++) { x -= weights[i]; if (x <= 0) return MIX_MODE_IDS[i]; }
  return MIX_MODE_IDS[0];
}

/* ===================== ANTI-SLEEVE / ANTI-BARREL FILTER ===================== */
/**
 * Ban coaxial parallel rings + radial panel walls that enclose the star in a
 * cylindrical sleeve (the "dual-ring vertical tube" silhouette). Soft+hard mix
 * still applies — we only strip the *combinations* that read as a barrel.
 *   COAX_RINGS  near-coaxial equator / orbital bands
 *   SLEEVE_WALLS radial pylons / station ribs / hex lattice panel walls
 */
const COAX_RINGS = new Set(['equatorRing', 'hardEquator', 'orbitalRing', 'hardOrbital']);
const SLEEVE_WALLS = new Set(['pylons', 'stationRibs', 'hexLattice']);

/** Cull chosen PART ids so they cannot form a closed cylindrical sleeve. */
function filterAntiSleeve(chosen, { primaryRings = 0, sleeveRisk = false, tags = [] } = {}) {
  let out = chosen.filter((id, i, a) => a.indexOf(id) === i);
  const rings = out.filter((id) => COAX_RINGS.has(id));
  const walls = out.filter((id) => SLEEVE_WALLS.has(id));
  const cagey = sleeveRisk || tags.includes('cage') || primaryRings >= 2;
  // At most ONE coax ring accessory — never twin equator / orbital stack
  if (rings.length > 1) {
    const keep = rings.find((id) => id === 'orbitalRing' || id === 'hardOrbital') || rings[0];
    out = out.filter((id) => !COAX_RINGS.has(id) || id === keep);
  }
  // Primary already carries ≥1 ring / twin rims → drop extra coax rings
  if (primaryRings >= 1 && out.some((id) => COAX_RINGS.has(id)) && (primaryRings >= 2 || cagey)) {
    out = out.filter((id) => !COAX_RINGS.has(id));
  }
  // Any coax ring (primary or accessory) + radial walls = barrel → drop walls
  const hasCoaxAcc = out.some((id) => COAX_RINGS.has(id));
  if ((hasCoaxAcc || primaryRings >= 1 || cagey) && walls.length) {
    out = out.filter((id) => !SLEEVE_WALLS.has(id));
  }
  // Absolute: never keep 2+ sleeve walls even alone (panel cage)
  const wallsLeft = out.filter((id) => SLEEVE_WALLS.has(id));
  if (wallsLeft.length > 1) {
    out = out.filter((id) => !SLEEVE_WALLS.has(id) || id === wallsLeft[0]);
  }
  return out;
}

/** Prefer surface PARTS; weight lines down so picks aren't uniform clutter. */
function densityWeight(id) {
  const d = PARTS[id]?.density;
  if (d === 'surface') return 2.4;
  if (d === 'line') return 0.55;
  return 1;
}

/** Cap line density: at most one line accent after surfaces are filled. */
function enforceDensityHierarchy(chosen) {
  const surfs = chosen.filter((id) => PARTS[id]?.density === 'surface');
  const lines = chosen.filter((id) => PARTS[id]?.density === 'line');
  const other = chosen.filter((id) => PARTS[id] && PARTS[id].density !== 'surface' && PARTS[id].density !== 'line');
  // keep all surfaces; keep at most 1 line (prefer soft filament / orbital / cycle rail)
  let keepLine = null;
  if (lines.length) {
    const prefer = ['softFilament', 'orbitalRing', 'cycleRail', 'spiralArm', 'chevronBand'];
    keepLine = prefer.find((id) => lines.includes(id)) || lines[0];
  }
  // if no surface at all and ≥2 lines, promote nothing — still only 1 line (avoid empty thin clutter)
  return [...surfs, ...(keepLine ? [keepLine] : []), ...other].filter((id, i, a) => a.indexOf(id) === i);
}

/** Weighted sample without replacement (Brady-style attribute variation on pick). */
function takeWeighted(pool, n, rnd) {
  const left = [...pool];
  const got = [];
  while (got.length < n && left.length) {
    const w = left.map(densityWeight);
    let x = rnd() * w.reduce((a, b) => a + b, 0);
    let i = 0;
    for (; i < left.length; i++) { x -= w[i]; if (x <= 0) break; }
    i = Math.min(i, left.length - 1);
    got.push(left.splice(i, 1)[0]);
  }
  return got;
}

/** Mild temper tilt on density weight — never a hard preference lock. */
function storyWeight(id, role) {
  if (!role) return densityWeight(id);
  let w = densityWeight(id);
  if (role.preferSoft?.includes(id) || role.preferHard?.includes(id)) w *= 1.28;
  return w;
}

function takeStoryWeighted(pool, n, rnd, role) {
  const left = [...pool];
  const got = [];
  while (got.length < n && left.length) {
    const w = left.map((id) => storyWeight(id, role));
    let x = rnd() * w.reduce((a, b) => a + b, 0);
    let i = 0;
    for (; i < left.length; i++) { x -= w[i]; if (x <= 0) break; }
    i = Math.min(i, left.length - 1);
    got.push(left.splice(i, 1)[0]);
  }
  return got;
}

/** Pick soft + hard PART ids from gesture pools under a mix mode (coordinated). */
function chooseMixedParts(def, seed, mixId, maxExtra, storyId = null) {
  const mix = MIX_MODES[mixId] || MIX_MODES.softBodyHardArmor;
  const role = storyId && NARRATIVE_ROLES[storyId] ? NARRATIVE_ROLES[storyId] : null;
  const prnd = mulberry32((seed ^ hashStr(def.id + ':mix:' + mixId + ':' + (storyId || ''))) >>> 0);
  const softPool = [...(def.core || []), ...(def.extra || [])].filter((id, i, a) => PARTS[id]?.set === 'soft' && a.indexOf(id) === i);
  let hardPool = [...(def.hardCore || []), ...(def.hardExtra || [])].filter((id, i, a) => PARTS[id]?.set === 'hard' && a.indexOf(id) === i);
  if (mix.preferHardFrame) {
    const frame = ['armorPlates', 'bevelPanels', 'destroyerPlates', 'hardOrbital', 'trussWeb'].filter((id) => hardPool.includes(id));
    if (frame.length) hardPool = [...frame, ...hardPool.filter((id) => !frame.includes(id))];
  }
  // Story maxExtra caps clutter; silhouette quality > part count
  const storyCap = role?.maxExtra != null ? role.maxExtra : maxExtra;
  const budget = Math.max(1, Math.min(maxExtra, storyCap) + 1);
  let nSoft = 0; let nHard = 0;
  if (softPool.length && hardPool.length) {
    nSoft = prnd() < mix.softBias ? 1 : (prnd() < 0.3 ? 2 : 1);
    nHard = prnd() < mix.hardBias ? 1 : (prnd() < 0.45 ? 1 : 0);
    // Shell / disc primaries need hard modular scale contrast (facade plates) —
    // never leave a smooth organic blob with zero hard armor.
    const tags = def.tags || [];
    if ((tags.includes('shell') || tags.includes('disc')) && nHard < 1) nHard = 1;
    if (mix.hardBias >= 0.95 && nHard < 1) nHard = 1;
    // quiet mass/open tilt only — no named-role hard locks
    if (role) {
      if (role.mass != null && role.mass < 0.95) nSoft = Math.min(nSoft, 1);
      if (role.mass != null && role.mass > 1.15 && nHard < 1 && hardPool.length) nHard = 1;
      if (role.open != null && role.open > 1.2) nHard = Math.min(nHard, 1);
    }
    while (nSoft + nHard > budget) { if (nSoft > nHard && nSoft > 1) nSoft--; else if (nHard > 1) nHard--; else if (nSoft > 1) nSoft--; else break; }
  } else if (softPool.length) {
    nSoft = Math.min(softPool.length, prnd() < 0.5 ? 1 : Math.min(2, budget));
  } else if (hardPool.length) {
    nHard = Math.min(hardPool.length, prnd() < 0.5 ? 1 : Math.min(2, budget));
  }
  nSoft = Math.min(nSoft, softPool.length);
  nHard = Math.min(nHard, hardPool.length);

  const chosen = [];
  for (const id of (def.core || [])) if (PARTS[id] && !chosen.includes(id)) chosen.push(id);
  for (const id of (def.hardCore || [])) if (PARTS[id] && !chosen.includes(id)) chosen.push(id);

  chosen.push(...takeStoryWeighted(softPool.filter((id) => !chosen.includes(id)), nSoft, prnd, role));
  chosen.push(...takeStoryWeighted(hardPool.filter((id) => !chosen.includes(id)), nHard, prnd, role));
  let ranked = enforceDensityHierarchy(chosen.filter((id, i, a) => a.indexOf(id) === i));
  ranked = suppressSiblingDupes(ranked); // no near-duplicate sibling wallpaper
  return {
    chosen: ranked,
    mix,
    nSoft: ranked.filter((id) => PARTS[id]?.set === 'soft').length,
    nHard: ranked.filter((id) => PARTS[id]?.set === 'hard').length,
  };
}

/**
 * One star system: grammar → primary gesture → coordinated soft+hard extras.
 * Built around the origin with radius R, then translated to `center`.
 */
function assembleSystem({ gesture, seed, R, perf, multi = false, lang, style = 'organic', mixMode = null, center = null, maxExtra = 2, parts = null, story = null, variant = null, civSeed = null, starIndex = 0 }) {
  const def = GESTURES[gesture] || GESTURES.saddleBand;
  const mixId = mixMode && MIX_MODES[mixMode] ? mixMode : pickMixMode(seed, def.id);
  const mix = MIX_MODES[mixId];
  const storyId = story && NARRATIVE_ROLES[story] ? story : pickNarrative(seed ^ hashStr(def.id));
  const role = NARRATIVE_ROLES[storyId];
  // primary loft style follows mix (hardGestureSoftAccent → hard primary); URL style=hard still wins if already hard
  const primStyle = style === 'hard' ? 'hard' : (mix.primaryStyle || 'organic');
  const rnd = mulberry32((seed ^ hashStr(def.id) ^ hashStr('story:' + storyId)) >>> 0);
  const G = makeGrammar(def.id, seed);
  // asymmetric dominant azimuth — one side owns the silhouette (temper asym)
  const dominantAz = G.az0 + (rnd() - 0.5) * 1.2 * (role?.asym || 1.2);
  // one civ ladder: language T0, stepped down by whole φ steps for smaller systems
  const T0 = lang.T0 * PHI ** (def.tStep - phiStep(R));
  const ctx = {
    R, rnd, perf, multi: !!multi, G, lang, style: primStyle, gesture: def.id, T: ladder(T0), mix: mixId,
    armCount: G.motif === 'spiral' ? 2 : 1,
    ribCount: def.ribCount || 0,
    orbitTilt: def.orbitTilt || null,
    story: role, dominantAz,
  };
  if (variant) { ctx.compVariant = variant; ctx.glyphPart = variant.part; } // pc29a
  const prim = def.build(ctx);
  // prefer primary's own dominant if gesture authored one
  const domAz = prim.dominantAz != null ? prim.dominantAz : dominantAz;
  Object.assign(ctx, { ring: prim.ring || null, axis: prim.axis, shell: prim.shell || null, wellArm: !!prim.wellArm, dominantAz: domAz });
  // soft shells / deltas may omit a swept ring — still give accessories a frame
  if (!ctx.ring) ensureRefRing(ctx);

  let chosen; let mixInfo = { mix, nSoft: 0, nHard: 0 };
  if (parts && parts.length) {
    chosen = suppressSiblingDupes(parts.filter((id) => PARTS[id]));
  } else if (def.glyph || isGlyphGesture(def.id)) {
    // Glyph / crop-circle: wireframe purity — no plate/armor extras
    chosen = [];
    mixInfo = { mix, nSoft: 0, nHard: 0, chosen };
  } else {
    const cap = role?.maxExtra != null ? Math.min(maxExtra, role.maxExtra) : maxExtra;
    mixInfo = chooseMixedParts(def, seed, mixId, cap, storyId);
    chosen = mixInfo.chosen;
  }
  // Soft+hard stay; strip barrel-forming coax-ring + panel-wall stacks
  chosen = filterAntiSleeve(chosen, {
    primaryRings: (prim.rings && prim.rings.length) || (prim.ring && !prim.ring.virtual ? 1 : 0),
    sleeveRisk: !!prim.sleeveRisk,
    tags: def.tags || [],
  });
  mixInfo = {
    ...mixInfo,
    chosen,
    nSoft: chosen.filter((id) => PARTS[id]?.set === 'soft').length,
    nHard: chosen.filter((id) => PARTS[id]?.set === 'hard').length,
  };

  const baseGeos = cleanGeos(prim.geos);
  const idSeed = (civSeed != null ? civSeed : seed) >>> 0;
  const starI = starIndex | 0;
  baseGeos.forEach((g, k) => {
    const src = g.userData.__src;
    const sk = g.userData.__skel;
    if (src && sk) g.userData.memberId = `${idSeed}/star${starI}/${def.id}/${src.group}${src.index}/${sk.sub}`;
    else g.userData.memberId = `${idSeed}/star${starI}/${def.id}/m${k}`;
  });
  const partGeos = [];
  const partConfig = [{ id: prim.label + (ctx.kitSource === 'blender' ? '·blender' : ''), role: 'primary', count: baseGeos.length, set: primStyle === 'hard' ? 'hard' : 'soft' }];
  for (const id of chosen) {
    const built = cleanGeos(PARTS[id].build(ctx));
    built.forEach((g, k) => { g.userData.memberId = `${id}/m${k}`; });
    partGeos.push(...built);
    partConfig.push({ id, role: 'secondary', set: PARTS[id].set, count: built.length });
  }
  const sockets = collectSockets(prim);
  const instances = prim.instances || [];
  if (center) {
    for (const g of [...baseGeos, ...partGeos]) g.translate(center.x, center.y, center.z);
    for (const so of sockets) so.P.add(center);
    for (const ip of instances) ip.P.add(center);
  }
  return {
    baseGeos, partGeos, partConfig, sockets, instances, G, T: ctx.T,
    T0Civ: lang.T0 * PHI ** -phiStep(R), kitSource: ctx.kitSource, label: prim.label, axis: prim.axis,
    mix: mixId, primStyle, story: storyId, storyLabel: '', dominantAz: domAz,
  };
}

/* pc29a: companion glyph family (ring-based; no polyhedron / meridian cages) and per-companion variant. */
const COMPANION_GLYPHS = ['glyphOrrery', 'glyphGeodesic', 'glyphRadiate', 'glyphCloud'];
const COMPANION_PARTS = ['ribbon', 'deck', 'blade'];
function pickCompanionGlyph(crnd, gid0, used) {
  let pool = COMPANION_GLYPHS.filter((k) => k !== gid0 && !used.includes(k));
  if (!pool.length) pool = COMPANION_GLYPHS.filter((k) => k !== gid0);
  return pool[Math.floor(crnd() * pool.length) % pool.length];
}
function makeCompanionVariant(crnd, civSeed, i) {
  // pc29b: tilt axis in the face plane (XY), tilt 0.40-0.95 rad, uniform roll about the face normal (Z)
  const axA = crnd() * Math.PI * 2;
  const tilt = 0.40 + crnd() * 0.55;
  const roll = crnd() * Math.PI * 2;
  const tAx = new V3(Math.cos(axA), Math.sin(axA), 0);
  const q = new THREE.Quaternion().setFromAxisAngle(tAx, tilt)
    .multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 0, 1), roll));
  return {
    q, tilt: +tilt.toFixed(3),
    ringN: 2 + (crnd() < 0.45 ? 1 : 0),
    ringStart: crnd() < 0.5 ? 0 : 1,
    phase: crnd() * Math.PI * 2,
    phaseStep: 0.6 + crnd() * 1.4,
    bodyN: 2 + Math.floor(crnd() * 3),
    midN: crnd() < 0.5 ? 1 : 2,
    part: COMPANION_PARTS[((civSeed >>> 0) % 3 + i) % 3],
  };
}

/* pc29d: per-companion form (no repeat in a system) + spread full orientation. Own RNG stream per companion. */
function refineCompanionVariant(cv, frnd, usedForms, usedNormals) {
  let pool = COMPANION_FORMS.filter((f) => !usedForms.includes(f));
  if (!pool.length) pool = COMPANION_FORMS.slice();
  const form = pool[Math.floor(frnd() * pool.length) % pool.length];
  usedForms.push(form);
  let best = null; let bestSep = -1;
  for (let t = 0; t < 24; t++) {
    const th = 0.40 + frnd() * 0.50; const az = frnd() * Math.PI * 2;
    const n = new V3(Math.sin(th) * Math.cos(az), Math.sin(th) * Math.sin(az), Math.cos(th));
    let sep = Math.PI; for (const m of usedNormals) sep = Math.min(sep, Math.acos(Math.min(1, Math.abs(n.dot(m)))));
    if (sep > bestSep) { bestSep = sep; best = { n, th }; }
    if (sep >= 0.62) break;
  }
  usedNormals.push(best.n);
  const roll = frnd() * Math.PI * 2;
  cv.q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 0, 1), best.n).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 0, 1), roll));
  cv.tilt = +best.th.toFixed(3); cv.form = form; cv.fphase = frnd() * Math.PI * 2; cv.k = frnd();
  return cv;
}

/* ===================== Multi-star civilization layouts ===================== */
/**
 * Layout-FIRST constellation graph (Geometry-Nodes metaphor → JS):
 *   seed → planLayout → Graph { nodes[], edges[] } → assemble stars →
 *   buildBridge along each edge from sockets (Curve-to-Mesh / Instance-on-
 *   Edges / Merge-by-Distance as continuous trumpet flares + fuse collars).
 *
 * Graph schema:
 *   node  { center:V3, radius:number, role:'hub'|'primary'|'satellite'|'anchor' }
 *   edge  { a:number, b:number, span:'arch'|'twin'|'twist'|'catenary'|'truss'|'skin',
 *           dist:number }
 * Span type is chosen at LAYOUT time from distance + roles (not bolted on later).
 * Soft+hard modular rules stay: bridges speak civ language / φ ladder / mix.
 */
/**
 * Layout ids. Auto-pick weights (planLayout) favour COMPACT graphs so
 * multi-star civs read as clusters, never long strips / chains:
 *   single .26 · binary .16 · triangle .12 · hub .12 · scatter .10 ·
 *   kite .08 · cross .08 · twinHub .06 · chain .02 (max 3 stars, hard bend)
 * arc / vee / ladder are linear-reading → never auto-picked (URL force only,
 * and even then tightened to ~1.0–1.35 R spacing).
 * Hierarchy: hub/primary ≈ 0.78–0.92 R; companions ≈ 0.22–0.38 R; cluster pulled to center.
 */
export const LAYOUTS = ['single', 'binary', 'triangle', 'hub', 'kite', 'chain', 'arc', 'cross', 'scatter', 'vee', 'ladder', 'twinHub'];
export const NODE_ROLES = ['hub', 'primary', 'satellite', 'anchor'];
export const SPAN_TYPES = ['arch', 'twin', 'twist', 'catenary', 'truss', 'skin'];

/** Assign span type from chord length + endpoint roles (layout-time). */
function pickSpanType(rnd, dist, roleA, roleB, R, allowed) {
  const pool = (allowed && allowed.length) ? allowed : SPAN_TYPES;
  const rel = dist / Math.max(R, 1e-3);
  const hubby = roleA === 'hub' || roleB === 'hub' || roleA === 'primary' || roleB === 'primary';
  const twinHub = (roleA === 'hub' && roleB === 'hub') || (roleA === 'primary' && roleB === 'primary');
  let prefer;
  if (twinHub) prefer = ['skin', 'arch', 'twist'];
  else if (rel > 2.15) prefer = ['catenary', 'skin', 'arch'];
  else if (rel < 1.35) prefer = ['twin', 'twist', 'arch'];
  else if (hubby && rel > 1.6) prefer = ['arch', 'truss', 'twist', 'skin'];
  else prefer = ['arch', 'twist', 'catenary', 'twin', 'skin'];
  const filtered = prefer.filter((s) => pool.includes(s));
  return pick(filtered.length ? filtered : pool, rnd);
}

function edgeOf(a, b, stars, rnd, R, allowed) {
  const dist = stars[a].center.distanceTo(stars[b].center);
  const span = pickSpanType(rnd, dist, stars[a].role, stars[b].role, R, allowed);
  return { a, b, span, dist };
}

function planLayout(seed, R, force = null) {
  const rnd = mulberry32((seed ^ hashStr('layout:graph') ^ 0x2545f491) >>> 0);
  let kind = force;
  if (!kind || !LAYOUTS.includes(kind)) {
    const x = rnd();
    // compact graphs only (see LAYOUTS doc) — linear strips removed from auto
    kind = x < 0.26 ? 'single'
      : x < 0.42 ? 'binary'
      : x < 0.54 ? 'triangle'
      : x < 0.66 ? 'hub'
      : x < 0.76 ? 'scatter'
      : x < 0.84 ? 'kite'
      : x < 0.92 ? 'cross'
      : x < 0.98 ? 'twinHub'
      : 'chain';
  }
  if (kind === 'single') {
    return { kind, stars: [{ center: new V3(), radius: R, role: 'hub' }], edges: [], planeNormal: new V3(0, 1, 0) };
  }
  const plane = frameFrom(rr(rnd, 0.15, 0.65), rr(rnd, 0, TAU), rr(rnd, -0.28, 0.28));
  const planeNormal = new V3(0, 1, 0).transformDirection(plane);
  const az0 = rnd() * TAU;
  // Companions clearly SMALLER than primary/hub (φ ladder, ~0.22–0.38 R).
  const radOf = (i, n) => R * (0.22 + 0.14 / PHI ** ((i - 1) % 3)) * rr(rnd, 0.88, 1.12);
  // Primary/hub: clearly LARGER (~0.78–0.92 R) without filling the camera frame.
  const hubRad = () => R * rr(rnd, 0.78, 0.92);
  const mkEdges = (pairs) => pairs.map(([a, b]) => edgeOf(a, b, stars, rnd, R));
  // Tight constellation: pull companions CLOSER to center (~0.95–1.35 R).
  // Floor still clears bodies so they don't interpenetrate.
  const dist = (r0, ri, lo, hi) => Math.max(R * rr(rnd, lo, hi), (r0 + ri) * 1.08);

  let stars = [];
  let pairs = [];

  if (kind === 'chain') {
    // max 3 stars with a HARD bend (L / boomerang) — never a straight bar
    const N = 3;
    stars = [{ center: new V3(), radius: hubRad(), role: 'anchor' }];
    const turn = rr(rnd, 1.25, 1.85) * (rnd() < 0.5 ? -1 : 1); // 70–105° kink
    let prev = new V3();
    let az = az0;
    for (let i = 1; i < N; i++) {
      const ri = radOf(i, N);
      const step = dist(stars[i - 1].radius, ri, 1.0, 1.28);
      if (i > 1) az += turn;
      const elev = rr(rnd, -0.18, 0.18);
      const local = new V3(Math.cos(az) * step, elev * R * 0.25, Math.sin(az) * step);
      prev = prev.clone().add(local);
      stars.push({ center: prev.clone().applyMatrix4(plane), radius: ri, role: i === N - 1 ? 'anchor' : 'satellite' });
    }
    pairs = [[0, 1], [1, 2]];
    if (rnd() < 0.5) pairs.push([0, 2]); // closes into a compact triangle-ish cluster
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'arc') {
    // open crescent of 3–4 companions (no closing bridge)
    // (force-only) tightened: 3 stars, short span around the anchor
    const N = 3;
    stars = [{ center: new V3(), radius: hubRad(), role: 'anchor' }];
    const arcSpan = rr(rnd, 1.1, 1.6);
    for (let i = 1; i < N; i++) {
      const t = i / (N - 1);
      const az = az0 + (t - 0.5) * arcSpan;
      const d = R * rr(rnd, 1.0, 1.28);  // arc: tight to center
      const el = Math.sin(t * Math.PI) * rr(rnd, 0.12, 0.35);
      stars.push({
        center: new V3(Math.cos(az) * d, el * d, Math.sin(az) * d).applyMatrix4(plane),
        radius: radOf(i, N),
        role: i === N - 1 ? 'anchor' : 'satellite',
      });
    }
    pairs = [[0, 1], [0, 2]]; // spokes from the anchor, not a running strip
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'cross') {
    // hub + 4 cardinals, bridges form a cross (optional one diagonal)
    stars = [{ center: new V3(), radius: hubRad(), role: 'hub' }];
    for (let i = 0; i < 4; i++) {
      const az = az0 + i * (TAU / 4) + rr(rnd, -0.2, 0.2);
      const ri = radOf(i + 1, 5);
      const d = dist(stars[0].radius, ri, 1.0, 1.3);
      const el = rr(rnd, -0.28, 0.28);
      stars.push({
        center: new V3(Math.cos(az) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(az) * Math.cos(el) * d).applyMatrix4(plane),
        radius: ri,
        role: 'satellite',
      });
    }
    pairs = [[0, 1], [0, 2], [0, 3], [0, 4]];
    if (rnd() < 0.45) pairs.push([1, 3]); // one cross-beam
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'scatter') {
    // compact asymmetric CLUSTER: 3–5 stars around the hub (1.3–1.8 R),
    // azimuths spread all the way round so it never strings out into a line;
    // mostly hub–spoke edges + occasional nearest-neighbour rim edge.
    const N = pick([3, 3, 4], rnd); // cap — each star rebuilds full kit (was 712k tris)
    stars = [{ center: new V3(), radius: hubRad(), role: 'hub' }];
    pairs = [];
    const slots = N - 1;
    for (let i = 1; i < N; i++) {
      const az = az0 + ((i - 1) / slots) * TAU + rr(rnd, -0.45, 0.45) * (TAU / slots) * 0.5;
      const ri = radOf(i, N);
      const d = dist(stars[0].radius, ri, 1.0, 1.35); // scatter: tight cluster
      const el = rr(rnd, -0.4, 0.4);
      stars.push({
        center: new V3(Math.cos(az) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(az) * Math.cos(el) * d).applyMatrix4(plane),
        radius: ri,
        role: 'satellite',
      });
      if (i === 1 || rnd() < 0.82) pairs.push([0, i]); // hub-spoke dominant
      else {
        // nearest earlier satellite (rim edge), not blindly i-1
        let best = 1, bd = Infinity;
        for (let j = 1; j < i; j++) { const dd = stars[j].center.distanceTo(stars[i].center); if (dd < bd) { bd = dd; best = j; } }
        pairs.push([best, i]);
      }
    }
    if (N >= 4 && rnd() < 0.35) pairs.push([1, 2]); // one rim chord
    if (!pairs.length) pairs.push([0, 1]);
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'vee') {
    // open V / boomerang: 3–4 stars, no closing base bridge
    const N = rnd() < 0.55 ? 3 : 4;
    stars = [{ center: new V3(), radius: hubRad(), role: 'hub' }];
    const open = rr(rnd, 1.1, 1.7);
    for (let i = 1; i < N; i++) {
      const side = i % 2 ? 1 : -1;
      const rung = Math.ceil(i / 2);
      const az = az0 + side * open * 0.5 * rung / Math.ceil((N - 1) / 2);
      const d = R * rr(rnd, 1.0, 1.28) * (0.9 + 0.08 * rung); // vee: pull to center
      const el = rr(rnd, -0.3, 0.3) * rung;
      stars.push({
        center: new V3(Math.cos(az) * d, el * R * 0.1, Math.sin(az) * d).applyMatrix4(plane),
        radius: radOf(i, N),
        role: 'satellite',
      });
    }
    pairs = Array.from({ length: N - 1 }, (_, i) => [0, i + 1]); // spokes from hub, not a running strip
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'ladder') {
    // staggered parallel pairs (2–3 rungs) — asymmetric constellation rail
    const rungs = 2; // (force-only) max 2 rungs — 3 read as a long rail
    stars = [{ center: new V3(), radius: hubRad(), role: 'hub' }];
    pairs = [];
    const sep = R * rr(rnd, 0.95, 1.2);
    const width = R * rr(rnd, 0.85, 1.15);
    for (let r = 0; r < rungs; r++) {
      for (const side of [-1, 1]) {
        const az = az0 + (side < 0 ? 0 : Math.PI * rr(rnd, 0.85, 1.15));
        const along = (r + 1) * sep * (0.9 + 0.15 * (side > 0 ? 1 : 0)); // stagger
        const lat = side * width * 0.5 * rr(rnd, 0.85, 1.15);
        const el = rr(rnd, -0.22, 0.22);
        const c = new V3(Math.cos(az0) * along + Math.cos(az0 + Math.PI / 2) * lat,
          el * R * 0.12,
          Math.sin(az0) * along + Math.sin(az0 + Math.PI / 2) * lat).applyMatrix4(plane);
        stars.push({ center: c, radius: radOf(stars.length, rungs * 2 + 1), role: 'satellite' });
      }
      const a = 1 + r * 2; const b = a + 1;
      pairs.push([a, b]); // rung
      if (r === 0) { pairs.push([0, a]); pairs.push([0, b]); }
      else { pairs.push([a - 2, a]); pairs.push([b - 2, b]); } // rails
    }
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  if (kind === 'twinHub') {
    // two primary hubs + 1–2 shared satellites (unequal binary of systems)
    const dHub = R * rr(rnd, 1.15, 1.4); // twinHub: tighter pair
    const azH = az0 + Math.PI + rr(rnd, -0.25, 0.25);
    const elH = rr(rnd, -0.2, 0.2);
    stars = [
      { center: new V3(), radius: hubRad(), role: 'hub' },
      // secondary hub still clearly smaller than primary
      { center: new V3(Math.cos(azH) * Math.cos(elH) * dHub, Math.sin(elH) * dHub, Math.sin(azH) * Math.cos(elH) * dHub).applyMatrix4(plane), radius: R * rr(rnd, 0.42, 0.55), role: 'hub' },
    ];
    pairs = [[0, 1]];
    const nSat = rnd() < 0.55 ? 1 : 2;
    for (let i = 0; i < nSat; i++) {
      const t = rr(rnd, 0.25, 0.75);
      const mid = stars[0].center.clone().lerp(stars[1].center, t);
      const side = new V3().crossVectors(stars[1].center.clone().sub(stars[0].center).normalize(), planeNormal).normalize();
      const off = R * rr(rnd, 0.55, 0.85) * (i % 2 ? 1 : -1);
      const elev = rr(rnd, -0.35, 0.35) * R * 0.2;
      stars.push({
        center: mid.addScaledVector(side, off).addScaledVector(planeNormal, elev),
        radius: radOf(i + 2, nSat + 2) * 0.9,
        role: 'satellite',
      });
      pairs.push([0, stars.length - 1]);
      pairs.push([1, stars.length - 1]);
    }
    return { kind, stars, edges: mkEdges(pairs), planeNormal };
  }

  // classic graphs — PRIMARY/HUB large, companions small, tight to center
  const N = { binary: 2, triangle: 3, hub: rnd() < 0.55 ? 3 : 4, kite: 4 }[kind];
  stars = [{ center: new V3(), radius: hubRad(), role: kind === 'hub' || kind === 'binary' ? 'hub' : 'primary' }];
  const spread = kind === 'binary' ? [0]
    : kind === 'triangle' ? [0, rr(rnd, 0.85, 1.45)] // asymmetric triangle angle
    : Array.from({ length: N - 1 }, (_, i) => (i / (N - 1)) * TAU * rr(rnd, 0.85, 1.05) + rr(rnd, -0.25, 0.25));
  for (let i = 1; i < N; i++) {
    const az = az0 + spread[(i - 1) % spread.length] + rr(rnd, -0.25, 0.25);
    const ri = radOf(i, N); // clearly smaller than hub
    const d = kind === 'binary' ? dist(stars[0].radius, ri, 1.05, 1.32) : dist(stars[0].radius, ri, 1.0, 1.3);
    const el = rr(rnd, -0.28, 0.28);
    const center = new V3(Math.cos(az) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(az) * Math.cos(el) * d).applyMatrix4(plane);
    stars.push({ center, radius: ri, role: 'satellite' });
  }
  pairs = kind === 'binary' ? [[0, 1]]
    : kind === 'triangle' ? [[0, 1], [1, 2], [2, 0]]
    : kind === 'hub' ? stars.slice(1).map((_, i) => [0, i + 1])
    : [[0, 1], [0, 2], [0, 3], [1, 2]];
  // kite: optional skip one hub spoke for asymmetry
  if (kind === 'kite' && rnd() < 0.3) pairs.splice(rnd() < 0.5 ? 1 : 2, 1);
  return { kind, stars, edges: mkEdges(pairs), planeNormal };
}

export const BRIDGE_STYLES = SPAN_TYPES;

/**
 * Hermite / cubic path that LEAVES along socket A normal and ARRIVES along
 * socket B normal (continuous sweep into structure — no harsh seams).
 * Inset pulls endpoints slightly into each body (Merge-by-Distance metaphor).
 */
function hermiteBridgePts(p0, n0, p1, n1, span, { n = 48, sway = 0, side = null, bow = null, handle = 0.42 } = {}) {
  // Long socket-aligned handles → continuous sweep into structure (no kink at socket)
  const dir = p1.clone().sub(p0).normalize();
  const leave = n0.clone().multiplyScalar(0.92).addScaledVector(dir, 0.08).normalize();
  const arrive = n1.clone().multiplyScalar(0.92).addScaledVector(dir, -0.08).normalize(); // outward at B
  const h = span * handle;
  const c0 = p0.clone().addScaledVector(leave, h).add(bow || new V3());
  const c1 = p1.clone().addScaledVector(arrive, h).add(bow || new V3());
  const pts = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n; const u = 1 - t;
    const P = p0.clone().multiplyScalar(u * u * u)
      .addScaledVector(c0, 3 * u * u * t)
      .addScaledVector(c1, 3 * u * t * t)
      .addScaledVector(p1, t * t * t);
    if (side && sway) P.addScaledVector(side, sway * Math.sin(Math.PI * t) * Math.sin(TAU * t));
    pts.push(P);
  }
  return pts;
}

/**
 * Smooth trumpet section: fat at BOTH anchors (pow 4–5 flare), slim mid-span.
 * Soft mode breathes; hard mode keeps a gentler power for armor loft.
 */
function makeAnchorSec(rnd, hard) {
  const br = breath(rnd, hard ? 0.04 : 0.1);
  // Floor mid-span thickness so bridges never collapse to cable/stick silhouettes
  return hard
    ? (t) => (0.58 + 0.62 * Math.pow(Math.abs(2 * t - 1), 2.6)) * br(t)
    : (t) => 1.55 * (0.52 + 0.72 * Math.pow(Math.abs(2 * t - 1), 4.8)) * br(t);
}

/**
 * Living bridge between two systems: socket → socket.
 * Continuous Hermite leave/arrive along socket normals, trumpet roots that
 * FUSE into each system (no bolted sticks). Styles:
 *   arch      one flowing arch, gently twisting along the span
 *   twin      two lens blades bowing apart, merging at the anchors
 *   twist     two ribbons braided around each other (living double band)
 *   catenary  wing-deck draped under gravity + thin counter-arch tendril
 *   truss     proper truss WEB (chord + diagonals) with trumpet members
 *   skin      soft membrane / draped skin loft (wide continuous ribbon)
 * Returns { geos, instances, sockets, span }.
 *
 * Tripo note: each bridge member is a clean modular piece lofted along the
 * edge curve (bendModule / sweepPath). Downstream Tripo refine should keep
 * socket-aligned ends; see deformComponentAlongEdge sketch below.
 */
function buildBridge(ctx, A, B, style, nrm, usedA, usedB) {
  const { rnd, T } = ctx;
  const dir = B.center.clone().sub(A.center).normalize();
  const sA = takeSocket(A, dir, usedA);
  const sB = takeSocket(B, dir.clone().negate(), usedB);
  // Deep inset into bodies so loft reads grown-into (Merge-by-Distance metaphor)
  // Shallow inset only — deep inset into star body looked like a spike into the core
  const insetA = Math.min(A.radius * 0.03, Math.max(A.radius * 0.01, sA.P.distanceTo(A.center) * 0.04));
  const insetB = Math.min(B.radius * 0.03, Math.max(B.radius * 0.01, sB.P.distanceTo(B.center) * 0.04));
  const p0 = sA.P.clone().addScaledVector(sA.N, -insetA);
  const p1 = sB.P.clone().addScaledVector(sB.N, -insetB);
  const span = Math.max(p0.distanceTo(p1), 1e-3);
  const side = new V3().crossVectors(dir, nrm);
  if (side.lengthSq() < 1e-8) side.copy(anyPerp(dir));
  side.normalize();
  const upN = new V3().crossVectors(side, dir).normalize();
  const sway = span * rr(rnd, 0.015, 0.045) * (rnd() < 0.5 ? 1 : -1);
  const cubic = (bow, n = tessSegs(ctx, 48, 12), swayK = 1) => hermiteBridgePts(p0, sA.N, p1, sB.N, span, {
    n, sway: sway * swayK, side, bow, handle: 0.44,
  });
  const hard = ctx.style === 'hard';
  const anchorSec = makeAnchorSec(rnd, hard);
  // Organic bridges = ONE continuous deformed component (Tripo-ready);
  // hard keeps Fibonacci modular rhythm. Soft+hard civ rules unchanged.
  const contMods = hard ? (ctx.multi || ctx.perf ? 2 : 3) : 1;
  const geos = []; const paths = [];
  // Early tess cut — bridges dominate multi-star polycount.
  const bridgeSegs = tessSegs(ctx, hard ? 110 : 140, ctx.multi ? 18 : 28);
  const run = (pts, opts) => {
    const path = curvePath(pts, opts.up);
    const mods = opts.modules != null ? opts.modules : (ctx.perf || ctx.multi ? Math.min(contMods, hard ? 2 : 1) : contMods);
    geos.push(...sweepPath(ctx, path, {
      segs: bridgeSegs, pinch: hard ? 0.018 : 0.012,
      ...opts, modules: mods,
    }).geos);
    paths.push({ path, sec: opts.section, up: opts.up });
  };
  // Streamwise root flare (civ language) — slender along span, mild socket hug.
  // Replaces fat fuse sleeves / cube clamps that read as 大坨 brick lumps.
  // Skip in perf — costly extra sweeps for little silhouette gain on multi-star.
  const fuseSleeve = (pts, sec0) => {
    if (ctx.perf || pts.length < 4) return;
    const n = pts.length - 1;
    const near = Math.max(5, Math.floor(n * 0.22)); // longer streamwise, not a fat collar
    for (const [slice, flip] of [[pts.slice(0, near + 1), false], [pts.slice(n - near), true]]) {
      const local = flip ? slice.slice().reverse() : slice;
      run(local, {
        modules: 1,
        ...ctx.lang.major, // ribbon/deck/blade — match civ, no box clamp kit
        up: () => upN,
        section: (t) => {
          // mild streamwise thicken toward socket; stay thin vs old 1.35×1.45 fat sleeve
          const u = flip ? t : (1 - t);
          const k = 1.02 + 0.38 * Math.pow(1 - u, 1.6);
          const [a, b] = sec0(0.02, 'A');
          return [a * k * 1.06, b * k * 1.1];
        },
      });
    }
  };

  if (style === 'twin') {
    // Two blades that MERGE at both anchors (amp→0) — continuous organism, not split sticks
    const tw = rr(rnd, 0.2, 0.45);
    const amp = span * rr(rnd, 0.1, 0.15);
    const spine = cubic(upN.clone().multiplyScalar(span * 0.05), 72);
    for (const sg of [-1, 1]) {
      const pts = spine.map((P, k) => {
        const t = k / (spine.length - 1);
        const merge = Math.pow(Math.sin(Math.PI * t), 1.25); // 0 at ends
        return P.clone()
          .addScaledVector(side, sg * amp * merge)
          .addScaledVector(upN, span * 0.03 * merge * sg * 0.3);
      });
      const sec = (t, kind) => { const k = anchorSec(t) * taper(t, 0.05, 0.5); return knuckle(kind, T[0] * PHI * k, T[0] * PHI ** 2 * k); };
      run(pts, {
        ...ctx.lang.major,
        up: (t) => upN.clone().multiplyScalar(Math.cos(sg * tw * Math.sin(Math.PI * t))).addScaledVector(side, Math.sin(sg * tw * Math.sin(Math.PI * t))),
        section: sec,
      });
      if (sg === 1) fuseSleeve(pts, sec);
    }
  } else if (style === 'twist') {
    if (hard) {
      const r0 = rr(rnd, 0, Math.PI);
      const secH = (t, kind) => { const k = anchorSec(t) * taper(t, 0.045, 0.5); return knuckle(kind, T[0] * PHI ** 2.4 * k, T[0] * k); };
      const ptsH = cubic(upN.clone().multiplyScalar(span * rr(rnd, 0.1, 0.18) * (rnd() < 0.5 ? 1 : -1)));
      run(ptsH, {
        ...ctx.lang.major,
        up: (t) => upN.clone().multiplyScalar(Math.cos(r0 + Math.PI * t)).addScaledVector(side, Math.sin(r0 + Math.PI * t)),
        section: secH,
      });
      fuseSleeve(ptsH, secH);
    } else {
      // braided double band: strands orbit spine, MERGE at both roots (amp→0)
      const spine = cubic(upN.clone().multiplyScalar(span * rr(rnd, 0.1, 0.18) * (rnd() < 0.5 ? 1 : -1)), 72);
      const turns = rr(rnd, 0.5, 0.8); const ph0 = rnd() * TAU;
      const amp = span * rr(rnd, 0.05, 0.085);
      let fused = false;
      for (const off of [0, Math.PI]) {
        const offs = []; const pts = spine.map((P, k) => {
          const t = k / (spine.length - 1);
          const ph = ph0 + off + TAU * turns * t;
          const o = upN.clone().multiplyScalar(Math.cos(ph)).addScaledVector(side, Math.sin(ph));
          offs.push(o);
          return P.clone().addScaledVector(o, amp * Math.pow(Math.sin(Math.PI * t), 1.55));
        });
        const sec = (t, kind) => { const k = anchorSec(t) * taper(t, 0.04, 0.5); return knuckle(kind, T[0] * 0.95 * k, T[0] * PHI ** 2.3 * k); };
        run(pts, {
          ...ctx.lang.major,
          up: (t) => { const x = t * (offs.length - 1); const i = Math.min(offs.length - 2, Math.floor(x)); return offs[i].clone().lerp(offs[i + 1], x - i); },
          section: sec,
        });
        if (!fused) { fuseSleeve(pts, sec); fused = true; }
      }
    }
  } else if (style === 'catenary') {
    const secC = (t, kind) => { const k = anchorSec(t) * taper(t, 0.04, 0.5); const sa = T[0] * 1.2 * k; const sb = T[0] * PHI ** 2.8 * k * (0.85 + 0.15 * Math.cos(TAU * t)); return kind === 'B' ? [sa * 1.2, sb * 0.92] : [sa, sb]; };
    const ptsC = cubic(upN.clone().multiplyScalar(-span * rr(rnd, 0.14, 0.22)));
    run(ptsC, { ...ctx.lang.major, up: () => upN, section: secC });
    fuseSleeve(ptsC, secC);
    run(cubic(upN.clone().multiplyScalar(span * rr(rnd, 0.18, 0.26)), 48, -0.5), {
      modules: 1, profile: 'oct', up: () => side,
      section: (t) => { const k = 0.45 + 0.8 * Math.pow(Math.abs(2 * t - 1), 3.8); return [T[2] * k, T[2] * k]; },
    });
  } else if (style === 'truss') {
    // Truss WEB as deformed major-language members (trumpet chords + living diagonals)
    const rise = span * rr(rnd, 0.1, 0.16);
    const top = cubic(upN.clone().multiplyScalar(rise), 48, 0.3);
    const bot = cubic(upN.clone().multiplyScalar(-rise * 0.55), 48, -0.2);
    const chordSec = (t, kind) => { const k = anchorSec(t) * taper(t, 0.055, 0.48); return knuckle(kind, T[0] * 0.9 * k, T[0] * PHI * k); };
    run(top, { ...ctx.lang.major, up: () => upN, section: chordSec });
    run(bot, { ...ctx.lang.major, up: () => upN, section: chordSec });
    fuseSleeve(top, chordSec);
    const nBay = hard ? 4 : 3;
    for (let i = 1; i < nBay; i++) {
      const t0 = i / nBay;
      const t1 = Math.min(1, (i + 0.45) / nBay);
      const ia = Math.min(top.length - 1, Math.floor(t0 * (top.length - 1)));
      const ib = Math.min(bot.length - 1, Math.floor(t1 * (bot.length - 1)));
      const ic = Math.min(bot.length - 1, Math.floor(t0 * (bot.length - 1)));
      const id = Math.min(top.length - 1, Math.floor(t1 * (top.length - 1)));
      // thicker trumpet diagonals — proper members, not hairline sticks
      geos.push(member(top[ia], bot[ib], T[0] * 0.55, { bow: side.clone().multiplyScalar(span * 0.02 * (i % 2 ? 1 : -1)), segs: 12, endScale: 1.55 }));
      geos.push(member(bot[ic], top[id], T[0] * 0.5, { bow: side.clone().multiplyScalar(span * 0.015 * (i % 2 ? -1 : 1)), segs: 12, endScale: 1.5 }));
    }
  } else if (style === 'skin') {
    // Soft continuous membrane: ONE wide deformed deck component + soft veil
    const sag = -span * rr(rnd, 0.09, 0.17);
    const main = cubic(upN.clone().multiplyScalar(sag).addScaledVector(side, span * rr(rnd, -0.03, 0.03)), 80, 0.35);
    const secS = (t, kind) => {
      const k = anchorSec(t) * taper(t, 0.07, 0.4);
      const wide = 1.25 + 0.7 * Math.pow(Math.sin(Math.PI * t), 0.65);
      return knuckle(kind, T[0] * 0.5 * k, T[0] * PHI ** 3.25 * k * wide);
    };
    run(main, {
      ...ctx.lang.major, modules: hard ? 5 : 1, profile: hard ? ctx.lang.major.profile : 'deck',
      up: (t) => upN.clone().multiplyScalar(Math.cos(0.12 * Math.sin(Math.PI * t))).addScaledVector(side, 0.18 * Math.sin(Math.PI * t)),
      section: secS,
    });
    fuseSleeve(main, secS);
    if (!hard) {
      for (const sg of [-1, 1]) {
        const veil = cubic(
          upN.clone().multiplyScalar(sag * 0.65).addScaledVector(side, sg * span * rr(rnd, 0.05, 0.09)),
          48, 0.55 * sg,
        );
        run(veil, {
          modules: 1, profile: 'oct', up: () => upN,
          section: (t) => { const k = 0.35 + 0.95 * Math.pow(Math.abs(2 * t - 1), 4.0); return [T[2] * 0.75 * k, T[2] * 1.2 * k]; },
        });
      }
    }
  } else {
    // arch — single continuous deformed component (organic) / modular hard
    const tw = hard ? 0 : rr(rnd, 0.28, 0.6) * (rnd() < 0.5 ? 1 : -1);
    const ptsA = cubic(upN.clone().multiplyScalar(span * rr(rnd, 0.12, 0.22) * (rnd() < 0.5 ? 1 : -1)).addScaledVector(side, span * rr(rnd, -0.07, 0.07)));
    const secA = (t, kind) => { const k = anchorSec(t) * taper(t, 0.045, 0.5); return knuckle(kind, T[0] * PHI * 1.3 * k, T[0] * PHI * 1.75 * k); };
    run(ptsA, {
      ...ctx.lang.major,
      up: (t) => upN.clone().multiplyScalar(Math.cos(tw * Math.sin(Math.PI * t))).addScaledVector(side, Math.sin(tw * Math.sin(Math.PI * t))),
      section: secA,
    });
    fuseSleeve(ptsA, secA);
  }

  // No instanced clamp cubes / fat fuse pods at anchors — those read as floating
  // brick slabs (大坨cube). Socket glue is the slender streamwise flare above.
  const instances = [];
  return { geos, instances, sockets: [sA.kind, sB.kind], span: style };
}

/**
 * Tripo component-deform sketch (socket-aligned continuous loft):
 * Warp a kit / procedural module along a layout-graph edge so Tripo receives
 * clean modular pieces that still read as one organism.
 *
 * Pipeline:
 *   1. edge → hermiteBridgePts (socket N leave/arrive)
 *   2. curvePath → frameAt(s)  (GN: Curve to Mesh frames)
 *   3. bendModule(mod, frameAt, section) with trumpet section(s)
 *   4. optional: multiple modules along Fibonacci spans (sweepPath)
 *
 * Prefer deforming base components (band/deck/blade) over unique one-offs so
 * Tripo refine stays modular; non-conflicting multi-star = shared language +
 * φ ladder + socket normals, not boolean unions.
 */
export function deformComponentAlongEdge(mod, p0, n0, p1, n1, section, { segs = 48, handle = 0.44 } = {}) {
  const span = Math.max(p0.distanceTo(p1), 1e-3);
  const pts = hermiteBridgePts(p0, n0, p1, n1, span, { n: segs, handle });
  const path = curvePath(pts, () => anyPerp(p1.clone().sub(p0).normalize()));
  // Default trumpet: fat at both sockets → Tripo sees a grown member, not a stick
  const sec = section || ((u) => {
    const k = 0.45 + 0.85 * Math.pow(Math.abs(2 * u - 1), 4.5);
    return [k, k * 1.15];
  });
  return bendModule(mod, (u) => ({ ...path.frameAt(u), len: span / segs }), sec, { s0: 0, span: path.length, plen: path.length, closed: false, crown: 'y', kind: 1 });
}

/** Build a Tripo-ready straight procedural module for a language profile. */
export function makeBridgeModule(profile = 'band', segs = 8) {
  return straightModule(profile, segs);
}


/**
 * Warp a catalog clay component along a layout-graph edge (Tripo authoring path).
 * Does not alter default buildBridge silhouette — call explicitly when swapping
 * modular clay onto an edge. See docs/tripo-component-pipeline.md.
 */
export function deformCatalogComponent(id, p0, n0, p1, n1, section, opts = {}) {
  const clay = buildClayComponent(id);
  const meta = COMPONENT_CATALOG[id];
  const segs = opts.segs ?? 48;
  // stretch guard from catalog metadata (world span vs rest L)
  const span = Math.max(p0.distanceTo(p1), 1e-3);
  const ratio = span / Math.max(clay.L, 1e-4);
  if (meta?.deform) {
    const { stretchMin, stretchMax } = meta.deform;
    if (ratio < stretchMin * 0.5 || ratio > stretchMax * 1.5) {
      console.warn('[kitbash] deformCatalogComponent stretch out of soft range', id, ratio.toFixed(2));
    }
  }
  return deformComponentAlongEdge(clay, p0, n0, p1, n1, section, { segs, handle: opts.handle });
}

export {
  COMPONENT_CATALOG,
  COMPONENT_IDS,
  buildClayComponent,
  componentForSpan,
  componentForArmor,
  catalogMeta,
};



/**
 * LAYOUT-FIRST: constellation graph → per-star gesture systems → smooth bridges.
 * opts: seed, genre ('free'|tag), gesture (force primary of star 0), layout
 * (force graph kind), parts (force secondaries of star 0), perf, radius.
 * `starType` is accepted for back-compat and mapped to a genre bias.
 */
const LEGACY_GENRE = { neutron: 'shell', quasar: 'disc', blackhole: 'disc', dyson: 'cage', pulsar: 'free' };
export const STYLES = ['organic', 'hard'];
export function assemble({ seed = 1, genre = null, gesture = null, layout = null, language = null, style = 'organic', mixMode = null, starType = null, parts = null, perf = false, radius = 8, story = null } = {}) {
  GLYPHSEG.stats = glyphSegStats0(); // GLYPHSEG
  if (!STYLES.includes(style)) style = 'organic';
  const R = radius;
  const g = genre || (starType && LEGACY_GENRE[starType]) || 'free';
  const plan = planLayout(seed, R, layout);
  // ONE narrative role for the whole civilization (emotion / story)
  const storyId = story && NARRATIVE_ROLES[story] ? story : pickNarrative(seed);
  const gid0 = gesture && GESTURES[gesture] ? gesture : pickGesture(seed, { genre: g, story: storyId });
  const langId = language && LANGUAGES[language] ? language : pickLanguage(seed, gid0);
  const lang = LANGUAGES[langId];
  // one mix mode for the whole civ (coordinated soft+hard)
  const mixId = mixMode && MIX_MODES[mixMode] ? mixMode : pickMixMode(seed, gid0);
  const baseGeos = []; const partGeos = []; const parts_ = []; const stars = []; const systems = [];
  const instances = [];
  const used = [];
  let G0 = null; let T0 = null; let kitSource = 'procedural'; let primStyle0 = 'organic';
  const compForms = []; const compNormals = []; // pc29d
  plan.stars.forEach((st, i) => {
    const sSeed = i === 0 ? seed : (Math.imul(seed ^ 0x9e3779b9, i + 1) + i * 0x632be5ab) >>> 0;
    // companions prefer gestures not yet used → visibly different systems (same story)
    // Glyph civs: ALL stars share the same ritual motif (coordinated φ grammar).
    // Multi non-glyph: still prefer glyph companions for compact ritual cluster.
    let gid; let variant = null;
    const crnd = i ? mulberry32((sSeed ^ hashStr('pc29:companion')) >>> 0) : null; // pc29a
    if (i === 0) gid = gid0;
    else if (isGlyphGesture(gid0)) gid = pickCompanionGlyph(crnd, gid0, used); // pc29a: distinct glyph per companion
    else {
      gid = pickGesture(sSeed, { genre: g, exclude: used, story: storyId });
      // Compact multi: if companion rolled glyph, upgrade hub-relative scale already set
    }
    if (i && isGlyphGesture(gid) && !COMPANION_GLYPHS.includes(gid)) gid = pickCompanionGlyph(crnd, gid0, used); // pc29a: no soccer/latlong cages on companions
    used.push(gid);
    if (i && isGlyphGesture(gid)) variant = makeCompanionVariant(crnd, seed, i); // pc29a
    if (variant) refineCompanionVariant(variant, mulberry32((sSeed ^ hashStr('pc29d:form')) >>> 0), compForms, compNormals); // pc29d
    const isMulti = plan.stars.length > 1;
    const sys = assembleSystem({
      gesture: gid, seed: sSeed, R: st.radius, perf, multi: isMulti, lang, style, mixMode: mixId,
      center: i ? st.center : null,
      // Multi: fewer secondary parts at build time (poly + clutter).
      maxExtra: isMulti ? (perf ? 0 : 0) : (perf ? 1 : 2), parts: i === 0 ? parts : null,
      story: storyId,
      variant,
      civSeed: seed, starIndex: i,
    });
    baseGeos.push(...sys.baseGeos); partGeos.push(...sys.partGeos); instances.push(...sys.instances);
    systems.push({ center: st.center, radius: st.radius, sockets: sys.sockets, used: [] });
    parts_.push(...sys.partConfig.map((p) => (plan.stars.length > 1 ? { ...p, star: i } : p)));
    if (sys.kitSource === 'blender') kitSource = 'blender';
    if (i === 0) { G0 = sys.G; T0 = sys.T; systems[0].T0Civ = sys.T0Civ; primStyle0 = sys.primStyle; }
    stars.push({ center: st.center.toArray().map((v) => +v.toFixed(3)), radius: +st.radius.toFixed(3), role: st.role || (i === 0 ? 'hub' : 'satellite'), gesture: gid, label: GESTURES[gid].label, sockets: sys.sockets.length, mix: sys.mix, story: sys.story, ...(variant ? { form: `${gid}/${variant.form}/${variant.part}/t${variant.tilt}` } : {}) });
  });

  const bridges = [];
  if (plan.edges.length) {
    const brnd = mulberry32((seed ^ hashStr('layout:bridges')) >>> 0);
    // bridges speak the civ language: same major kit/section, same φ ladder as star 0
    // bridges follow civ mix: hardGestureSoftAccent → hard bridge loft
    const bridgeStyle = style === 'hard' ? 'hard' : (MIX_MODES[mixId]?.primaryStyle || 'organic');
    const bctx = { R, rnd: brnd, perf, multi: plan.stars.length > 1, lang, style: bridgeStyle, T: ladder(systems[0].T0Civ), kitSource: null };
    const allowed = lang.bridges;
    // Multi-star (and perf): spanning subset of edges — bridges dominate tris.
    let edgeList = plan.edges;
    if (plan.stars.length > 1 && edgeList.length > plan.stars.length - 1) {
      edgeList = [...edgeList].sort((a, b) => (a.dist || 0) - (b.dist || 0));
      const keep = Math.max(plan.stars.length - 1, Math.ceil(edgeList.length * (perf ? 0.45 : 0.6)));
      edgeList = edgeList.slice(0, keep);
    }
    // pc12b: glyph civ — NO hub-crossing bridges (bury star).
    if (isGlyphGesture(gid0)) {
      edgeList = [];
    }
    for (const e of edgeList) {
      // layout-FIRST: prefer edge.span from the graph; fall back within language pool
      let span = e.span;
      if (!allowed.includes(span)) span = pick(allowed, brnd);
      // Multi/perf: avoid twin/twist (double-strand) — use arch/skin/truss when available
      if ((perf || plan.stars.length > 1) && (span === 'twin' || span === 'twist')) {
        const cheap = allowed.find((s) => s === 'arch' || s === 'skin' || s === 'catenary' || s === 'truss') || allowed[0];
        span = cheap;
      }
      let br;
      if (isGlyphGesture(gid0)) {
        // NO skel.spine loft: center→center ribbon through stars reads as a phallic spike.
        // Socket-to-socket civ arch/skin/truss only (ring/arc/blade silhouette).
        const cheap = allowed.find((s) => s === 'arch' || s === 'skin' || s === 'catenary' || s === 'truss') || allowed[0];
        span = cheap;
        br = buildBridge(bctx, systems[e.a], systems[e.b], span, plan.planeNormal, systems[e.a].used, systems[e.b].used);
      } else {
        br = buildBridge(bctx, systems[e.a], systems[e.b], span, plan.planeNormal, systems[e.a].used, systems[e.b].used);
      }
      const built = cleanGeos(br.geos);
      built.forEach((g, k) => { g.userData.memberId = `bridge${e.a}_${e.b}/m${k}`; });
      baseGeos.push(...built);
      instances.push(...br.instances);
      bridges.push({
        from: e.a, to: e.b, style: span, span, dist: +e.dist.toFixed(3),
        roles: `${plan.stars[e.a].role}-${plan.stars[e.b].role}`,
        count: built.length, sockets: br.sockets.join('/'),
      });
    }
    if (bctx.kitSource === 'blender') kitSource = 'blender';
    parts_.push({ id: 'bridges', role: 'bridge', count: bridges.reduce((p, q) => p + q.count, 0) });
  }

  return {
    baseGeos,
    partGeos,
    instances,
    voidGeos: [],
    mask: null,
    config: {
      seed,
      perf,
      radius: R,
      genre: g,
      language: langId,
      style,
      mix: mixId,
      mixLabel: MIX_MODES[mixId]?.label || mixId,
      story: storyId,
      storyLabel: '', // form temper is silent in UI — emotion from silhouette
      mood: '',
      primStyle: primStyle0,
      layout: plan.kind,
      gesture: stars[0].gesture,
      primary: stars.map((s) => s.gesture).join('+'),
      graph: {
        nodes: stars.map((s, i) => ({ i, role: s.role, radius: s.radius, center: s.center, gesture: s.gesture })),
        edges: bridges.map((b) => ({ a: b.from, b: b.to, span: b.span || b.style, dist: b.dist, roles: b.roles })),
      },
      stars,
      bridges,
      grammar: { ...G0, az0: +G0.az0.toFixed(3) },
      thickness: T0.map((t) => +t.toFixed(3)),
      parts: parts_,
      softParts: parts_.filter((p) => p.role === 'secondary' && p.set === 'soft').map((p) => p.id),
      hardParts: parts_.filter((p) => p.role === 'secondary' && p.set === 'hard').map((p) => p.id),
      instances: instances.length,
      members: baseGeos.length + partGeos.length,
      emission: EMISSION_ENABLED,
      kitSource,
    },
  };
}

/* ---- deprecated aliases (old star-type API; no longer drives shape) ---- */
export const BASES = GESTURES;
export const PRESETS = GESTURES;
export const STAR_TYPES = GESTURE_IDS;

/* ===================== Public API ===================== */

/**
 * @param {{ radius?: number, seed?: number, perfMode?: boolean, genre?: string,
 *           gesture?: string|null, layout?: string|null }} [opts]
 */

function planStarsCount(cfg) {
  return Math.max(1, cfg?.stars?.length || cfg?.graph?.nodes?.length || 1);
}


/** pc19: hull stays MeshStandard #000 m0 r1, but RECEIVES the star: subtle grey wrap-diffuse
 *  + backlit grazing rim, falloff with distance. View-space (instancing / DoubleSide safe). */
function attachStarRimCatch(mat, { pinSeed = 1, glow = null, farOnly = false } = {}) {
  const ud = {
    uStarPos: { value: new THREE.Vector3(0, 0, 0) },
    uRimStr: { value: 1.0 },
    uRimCol: { value: new THREE.Color(0.86, 0.85, 0.83) }, // near-neutral grey (star tint set by main)
    uStarFallR: { value: 8.0 },
    uDiffAmt: { value: 0.0 }, // star diffuse off; glow_px on black matte
    // Fix A: with city glow attached, kill neutral fresnel rim (RED white edge bands).
    // Hull silhouette goes darker; sodium-gold lamps become the edge language.
    uRimAmt: { value: glow ? 0.0 : 0.220 },
    uPinSeed: { value: (pinSeed >>> 0) * 0.000001 + 0.13 },
  };
  mat.userData.starRim = ud;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, ud);
    if (glow) Object.assign(shader.uniforms, glow);
    if (glow) {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${GLOW_VS}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\n${GLOW_VS_BODY}`);
      const glowFs = farOnly ? GLOW_FS_FAR : GLOW_FS;
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${glowFs}`);
    }
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform vec3 uStarPos;
uniform float uRimStr;
uniform vec3 uRimCol;
uniform float uStarFallR;
uniform float uDiffAmt;
uniform float uRimAmt;`,
      )
      .replace(
        '#include <opaque_fragment>',
        `// pc19: star-lit black hull (grey form + rim). v5 city glow is added after the rim, still under bloom 0.97.
{
  vec3 Pv = -vViewPosition;
  vec3 Nv = normalize(normal);
  vec3 Sv = (viewMatrix * vec4(uStarPos, 1.0)).xyz;
  vec3 toL = Sv - Pv;
  float dL = length(toL);
  vec3 Lv = toL / max(dL, 1e-4);
  vec3 Vv = normalize(vViewPosition);
  float ndl = dot(Nv, Lv);
  float wrap = clamp((ndl + 0.20) / 1.20, 0.0, 1.0);
  float diff = wrap * wrap;
  float nv = clamp(dot(Nv, Vv), 0.0, 1.0);
  float fres = pow(1.0 - nv, 3.5);
  float behind = clamp(dot(-Vv, Lv) * 0.5 + 0.5, 0.0, 1.0); // star behind the hull => rim
  float rim = fres * (0.30 + 0.70 * behind) * smoothstep(-0.35, 0.25, ndl);
  float q = dL / max(uStarFallR, 1e-3);
  float fall = 1.0 / (1.0 + q * q * 1.6);
  outgoingLight += uRimCol * (diff * uDiffAmt + rim * uRimAmt) * fall * uRimStr;
  ${glow ? 'outgoingLight += glowV5(vGlowObjP);' : ''}
}
#include <opaque_fragment>`,
      );
    mat.userData.starRimShader = shader;
  };
  mat.customProgramCacheKey = () => glow ? (farOnly ? 'starRimCatch:pc19:glow5pxT4eAntiStampfar' : 'starRimCatch:pc19:glow5pxT4eAntiStamp') : 'starRimCatch:pc19';
  mat.needsUpdate = true;
  return mat;
}


/** Bake a GLB's meshes into one BufferGeometry in PART space (no re-centre). Cache by URL. */
const _partGeoCache = new Map();
const _partGeoPending = new Map(); // pcJwst14: dedupe concurrent loads of the same GLB
function loadPartGeometry(url) {
  if (_partGeoCache.has(url)) return Promise.resolve(_partGeoCache.get(url));
  if (_partGeoPending.has(url)) return _partGeoPending.get(url);
  const pr = loadPartGeometry0(url);
  _partGeoPending.set(url, pr);
  pr.finally(() => _partGeoPending.delete(url)).catch(() => {});
  return pr;
}
function loadPartGeometry0(url) {
  return new Promise((resolve, reject) => {
    makeGltfLoader().load(url, (gltf) => {
      try {
        const geos = [];
        gltf.scene.updateMatrixWorld(true);
        gltf.scene.traverse((ch) => {
          if (!ch.isMesh || !ch.geometry) return;
          const g = ch.geometry.clone();
          g.applyMatrix4(ch.matrixWorld);
          // drop materials — caller assigns starRim mat
          geos.push(g);
        });
        let out;
        if (!geos.length) out = new THREE.BufferGeometry();
        else if (geos.length === 1) out = geos[0];
        else {
          out = mergeGeometries(geos);
          geos.forEach((g) => { try { g.dispose(); } catch (_) {} });
        }
        if (!out.attributes.normal) out.computeVertexNormals();
        _partGeoCache.set(url, out);
        resolve(out);
      } catch (err) { reject(err); }
    }, undefined, reject);
  });
}

function bboxCentreOfGeo(geo) {
  if (!geo.boundingBox) geo.computeBoundingBox();
  const bb = geo.boundingBox;
  if (!bb) return new V3(0, 0, 0);
  return new V3().addVectors(bb.min, bb.max).multiplyScalar(0.5);
}

function countTris(geo) {
  if (!geo) return 0;
  const idx = geo.index;
  if (idx) return (idx.count / 3) | 0;
  const pos = geo.attributes.position;
  return pos ? ((pos.count / 3) | 0) : 0;
}

const BOX_LAMP_FS = `
float bxHash2(vec2 p){
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float bxNoise2(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = bxHash2(i);
  float b = bxHash2(i + vec2(1.0, 0.0));
  float c = bxHash2(i + vec2(0.0, 1.0));
  float d = bxHash2(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float bxFbm2(vec2 p){
  float a = 0.5;
  float acc = 0.0;
  float t = 0.0;
  for (int k = 0; k < 4; k++) {
    acc += a * bxNoise2(p);
    t += a;
    p = p * 2.07 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return acc / t;
}
vec3 bxHsv(vec3 c){
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}
float bxLamps(vec2 uv, float scale){
  vec2 q = uv * scale;
  // fwidth only widens the dots. It must not rescale the lattice:
  // floor(q / fwidth) crawled across the faces even with the camera held.
  float px = max(length(fwidth(q)), 1e-4);
  float acc = 0.0;
  vec2 offs[2];
  offs[0] = vec2(0.0);
  offs[1] = vec2(0.37, 0.17);
  float scs[2];
  scs[0] = 1.0;
  scs[1] = 1.618;
  for (int k = 0; k < 2; k++) {
    vec2 qq = q * scs[k] + offs[k] * scale;
    vec2 id = floor(qq);
    vec2 f = fract(qq) - 0.5;
    float h = bxHash2(id + float(k) * 19.0);
    float jx = bxHash2(id + vec2(3.1, 1.7));
    float jy = bxHash2(id + vec2(8.2, 4.4));
    float on = step(0.40, h);
    vec2 jitter = vec2(jx, jy) - 0.5;
    float d = length(f - jitter * 0.62);
    float rad = 0.012 + 0.08 * pow(jx, 7.0);
    float amp = on * (0.28 + 2.6 * pow(h, 12.0));
    float sg = max(rad, px * 0.42);
    acc += amp * (rad * rad) / (sg * sg) * exp(-0.5 * (d * d) / (sg * sg));
    float dashH = bxHash2(id + vec2(2.2, 6.6));
    float across = (k == 0) ? (f.y - (jy - 0.5) * 0.25) : (f.x - (jx - 0.5) * 0.25);
    float along = (k == 0) ? f.x : f.y;
    float sg2 = max(0.008, px * 0.35);
    float dash = step(0.80, dashH) * exp(-0.5 * pow(across / sg2, 2.0)) * smoothstep(0.42, 0.08, abs(along));
    acc += dash * 0.35 * on;
  }
  float cell = 1.0;
  vec2 sid = floor(q / cell);
  vec2 sf = fract(q / cell) - 0.5;
  float sh = bxHash2(sid + vec2(5.5, 2.2));
  float block = bxHash2(floor(sid / 7.0) + vec2(2.0, 9.0));
  float son = step(0.91, sh) * step(0.35, block);
  float srad = 0.18 + 0.34 * pow(bxHash2(sid + vec2(1.3, 8.8)), 5.0);
  float sd = length(sf);
  float speck = son * (0.7 + 2.4 * pow(sh, 6.0)) * exp(-0.5 * (sd * sd) / (srad * srad));
  float tb = smoothstep(0.50, 1.7, px);
  return mix(acc, speck, tb);
}
float bxMacro2(vec2 uv){
  float n = bxFbm2(uv * 1.35 + vec2(4.0, 1.2));
  float m = bxFbm2(uv * 0.28 + vec2(19.0, 7.0));
  float district = smoothstep(0.40, 0.68, n);
  float region = smoothstep(0.32, 0.78, m);
  return district * (0.12 + 0.88 * region);
}
vec3 bxW(vec3 N){
  vec3 n = normalize(N);
  vec3 w = pow(max(abs(n), vec3(1e-4)), vec3(4.0));
  return w / max(w.x + w.y + w.z, 1e-4);
}
float bxBoxLamps(vec3 P, vec3 N){
  vec3 w = bxW(N);
  return bxLamps(P.yz, 116.0) * w.x + bxLamps(P.xz, 116.0) * w.y + bxLamps(P.xy, 116.0) * w.z;
}
float bxBoxMacro(vec3 P, vec3 N){
  vec3 w = bxW(N);
  return bxMacro2(P.yz) * w.x + bxMacro2(P.xz) * w.y + bxMacro2(P.xy) * w.z;
}
vec3 glowV5(vec3 Pw){
  // Object space (vObjP / vObjN). The argument is ignored so a view-space
  // position cannot be passed in. No time uniform.
  vec3 P = vObjP;
  vec3 N = vObjN;
  float micro = bxBoxLamps(P, N);
  float dens = bxBoxMacro(P, N);
  float lit = micro * dens;
  vec3 warm = vec3(1.0, 0.7014, 0.4445); // sodium-gold, hue jitter 0
  vec3 col = warm * lit * 2.4;
  return min(col, vec3(0.90));
}
`;

export function createProceduralMegastructure(opts = {}) {
  const R = opts.radius ?? 8;
  let genre = opts.genre && GENRES[opts.genre] ? opts.genre : (opts.starType && LEGACY_GENRE[opts.starType]) || 'free';
  let gesture = opts.gesture && GESTURES[opts.gesture] ? opts.gesture : null;
  let layout = opts.layout && LAYOUTS.includes(opts.layout) ? opts.layout : null;
  let language = opts.language && LANGUAGES[opts.language] ? opts.language : null;
  let style = STYLES.includes(opts.style) ? opts.style : 'organic';
  let mixMode = opts.mixMode && MIX_MODES[opts.mixMode] ? opts.mixMode : null;
  let story = opts.story && NARRATIVE_ROLES[opts.story] ? opts.story : null;
  let seed = opts.seed != null ? (opts.seed >>> 0) : ((Math.random() * 0xffffffff) >>> 0);
  let perfMode = !!opts.perfMode;
  let partMode = opts.partMode === 'tripo' ? 'tripo' : 'greybox';
  const tripoOpts = opts.tripo || {};
  const tripoManifest = tripoOpts.manifest || null;
  const tripoBase = tripoOpts.base || '/tripo/';

  const group = new THREE.Group();
  group.name = 'ProceduralMegastructure';

  // LIT MeshStandard — FULL BLACK matte (metalness0/roughness1). Silhouette only;
  // nebula owns color via absorption veil. No gunmetal mid-tone, no specular bleach.
  // FrontSide; toneMapped false → OutputPass ACES once.
  let glowU = null;
  const refreshGlow = () => {
    if (!EMISSION_ENABLED) return;
    const next = glowAssets(THREE, seed).uniforms;
    if (!glowU) { glowU = next; return; }
    for (const k of ['uGlowP', 'uGlowPrim', 'uGlowBin', 'uGlowFar']) { try { glowU[k].value.dispose(); } catch (_) {} glowU[k].value = next[k].value; }
    glowU.uGlowN.value = next.uGlowN.value; glowU.uGlowSeam.value = next.uGlowSeam.value; glowU.uGlowFarScale.value = next.uGlowFarScale.value;
    if (next.uGlowHubN && glowU.uGlowHubN) { glowU.uGlowHubN.value = next.uGlowHubN.value; glowU.uGlowHubs.value = next.uGlowHubs.value; }
    if (next.uGlowAtlasOff && glowU.uGlowAtlasOff) glowU.uGlowAtlasOff.value = next.uGlowAtlasOff.value;
    if (next.uGlowAtlasM && glowU.uGlowAtlasM) glowU.uGlowAtlasM.value = next.uGlowAtlasM.value;
  };
  // Preview: black matte megastructure lit only by the star. No fill, no shine, no emissive.
  // Emissive v5 stays in this file and is not bound.
  // Normals are recomputed only when a mesh has no normal attribute.
  // Stage A: black matte MeshStandard + locked glow_px (emissive-v5). Star diffuse off (uDiffAmt 0).
  const CLAY = false;
  refreshGlow();
  // Black matte megastructure. No fill light, no exposure lift, no emissive map.
  // The star (uStarPos, synced each frame) is the only light on the 巨构: wrap diffuse, no satin gloss, no rim, no fill.
  // Black matte albedo stays. Near-star rings do not use this material.
  const clayMat = () => {
    const starRim = {
      uStarPos: { value: new THREE.Vector3(0, 0, 0) },
      uRimCol: { value: new THREE.Color(0.86, 0.85, 0.83) },
      uRimStr: { value: 1.0 },
      uStarFallR: { value: 8.0 },
      uDiffAmt: { value: 0.0 }, // star diffuse off; glow stays in lamps
    };
    const m = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      toneMapped: false,
      uniforms: starRim,
      vertexShader: [
        'varying vec3 vN;',
        'varying vec3 vPv;',
        'varying vec3 vObjP;',
        'varying vec3 vObjN;',
        'void main() {',
        '  vec3 gP = position;',
        '  vec3 gN = normal;',
        '  #ifdef USE_INSTANCING',
        '    gP = (instanceMatrix * vec4(gP, 1.0)).xyz;',
        '    gN = mat3(instanceMatrix) * gN;',
        '  #endif',
        '  vObjP = gP;',
        '  vObjN = gN;',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vPv = mv.xyz;',
        '  vN = normalize(mat3(modelViewMatrix) * normal);',
        '  gl_Position = projectionMatrix * mv;',
        '}',
      ].join('\n'),
      fragmentShader: [
        'varying vec3 vN;',
        'varying vec3 vPv;',
        'varying vec3 vObjP;',
        'varying vec3 vObjN;',
        BOX_LAMP_FS,
        'uniform vec3 uStarPos;',
        'uniform vec3 uRimCol;',
        'uniform float uRimStr;',
        'uniform float uStarFallR;',
        'uniform float uDiffAmt;',
        'void main() {',
        '  vec3 N = normalize(vN);',
        '  if (!gl_FrontFacing) N = -N;',
        '  vec3 Sv = (viewMatrix * vec4(uStarPos, 1.0)).xyz;',
        '  vec3 toL = Sv - vPv;',
        '  float dL = length(toL);',
        '  vec3 Lv = toL / max(dL, 1e-4);',
        '  float ndl = dot(N, Lv);',
        '  float wrap = clamp((ndl + 0.20) / 1.20, 0.0, 1.0);',
        '  float diff = wrap * wrap;',
        '  float q = dL / max(uStarFallR, 1e-3);',
        '  float fall = 1.0 / (1.0 + q * q * 1.6);',
        '  vec3 lamps = glowV5(vObjP);',
        '  gl_FragColor = vec4(uRimCol * diff * uDiffAmt * fall * uRimStr + lamps, 1.0);',
        '}',
      ].join('\n'),
    });
    m.userData.starRim = m.uniforms;
    return m;
  };
  const matOpts = {
    color: 0x000000, metalness: 0.0, roughness: 1.0, emissive: 0x000000,
    envMap: null, envMapIntensity: 0,
    depthWrite: true, depthTest: true, side: THREE.DoubleSide, // pc19
    toneMapped: false,
  };
  const matFar = CLAY
    ? clayMat()
    : attachStarRimCatch(new THREE.MeshStandardMaterial(matOpts), { pinSeed: seed, glow: glowU, farOnly: false });
  const matNear = CLAY || !glowU ? null : attachStarRimCatch(new THREE.MeshStandardMaterial(matOpts), { pinSeed: seed, glow: glowU, farOnly: false });
  let mat = matFar;
  let glowLodNear = false;
  const partMat = CLAY
    ? clayMat()
    : attachStarRimCatch(new THREE.MeshStandardMaterial({
    color: 0x000000, metalness: 0.0, roughness: 1.0, emissive: 0x000000,
    envMap: null, envMapIntensity: 0,
    depthWrite: true, depthTest: true, side: THREE.DoubleSide, // pc19
    toneMapped: false,
  }), { pinSeed: (seed ^ 0xa5a5a5a5) >>> 0, glow: glowU, farOnly: false });

  let lastConfig = null;
  const ownedGeos = [];
  const listeners = new Set();
  const partsListeners = new Set();
  const orbitGroup = new THREE.Group();
  orbitGroup.name = 'NearStarOrbit';
  const partsGroup = new THREE.Group();
  partsGroup.name = 'TripoParts';
  /** @type {Map<string, {name:string, memberId:string, pivot:THREE.Vector3, entry:any, slot:THREE.Group, grey:THREE.Mesh, tripo:THREE.Mesh, loaded:boolean, loading:boolean, tris:number, greyTris:number}>} */
  const partSlots = new Map();

  function clearGroup() {
    while (group.children.length) group.remove(group.children[group.children.length - 1]);
    while (orbitGroup.children.length) {
      const ch = orbitGroup.children[orbitGroup.children.length - 1];
      orbitGroup.remove(ch);
    }
    while (partsGroup.children.length) {
      const ch = partsGroup.children[partsGroup.children.length - 1];
      partsGroup.remove(ch);
    }
    partSlots.clear();
    for (const g of ownedGeos) { try { g.dispose(); } catch (_) {} }
    ownedGeos.length = 0;
  }

  function manifestMembersForSeed(s) {
    const out = new Map(); // memberId -> {name, entry}
    const parts = tripoManifest?.parts;
    if (!parts) return out;
    for (const [name, entry] of Object.entries(parts)) {
      if (!entry || entry.kind !== 'member') continue; // orbit rings stay procedural (no Tripo swap)
      if (entry.seed != null && (entry.seed >>> 0) !== (s >>> 0)) continue;
      if (!entry.member_id) continue;
      out.set(entry.member_id, { name, entry });
    }
    return out;
  }

  function applyPartVisibility() {
    const showTripo = partMode === 'tripo';
    for (const slot of partSlots.values()) {
      if (slot.grey) slot.grey.visible = !showTripo;
      if (slot.tripo) slot.tripo.visible = showTripo && slot.loaded;
      // if Tripo requested but not loaded yet, keep greybox visible as fallback
      if (showTripo && !slot.loaded && slot.grey) slot.grey.visible = true;
    }
  }

  function notifyParts() {
    for (const fn of partsListeners) {
      try { fn(getPartSlots()); } catch (_) {}
    }
  }

  function ensureTripoLoaded(slot) {
    if (slot.loaded || slot.loading) return;
    const url = slot.entry.glb || `${tripoBase}${slot.name}.glb`;
    slot.loading = true;
    loadPartGeometry(url).then((geo) => {
      if (!partSlots.has(slot.name) || partSlots.get(slot.name) !== slot) return; // rebuild raced
      // clone from cache so rebuilds don't share a disposed buffer
      const cloned = geo.clone();
      if (!cloned.attributes.normal) cloned.computeVertexNormals();
      ownedGeos.push(cloned);
      slot.tripo.geometry = cloned;
      slot.tris = countTris(cloned);
      slot.loaded = true;
      slot.loading = false;
      // bbox warn vs generator_export space.glb_bbox when present
      try {
        cloned.computeBoundingBox();
        const bb = cloned.boundingBox;
        const ref = slot.entry.glb_bbox;
        if (bb && ref?.size) {
          const sx = bb.max.x - bb.min.x, sy = bb.max.y - bb.min.y, sz = bb.max.z - bb.min.z;
          const err = Math.max(
            Math.abs(sx - ref.size[0]) / Math.max(1e-6, ref.size[0]),
            Math.abs(sy - ref.size[1]) / Math.max(1e-6, ref.size[1]),
            Math.abs(sz - ref.size[2]) / Math.max(1e-6, ref.size[2]),
          );
          if (err > 0.02) console.warn(`[tripo] bbox >2% for ${slot.name}: rel=${(err * 100).toFixed(2)}%`);
        }
      } catch (_) {}
      applyPartVisibility();
      notifyParts();
    }).catch((err) => {
      slot.loading = false;
      console.warn(`[tripo] failed to load ${url}`, err);
      notifyParts();
    });
  }

  function buildPartSlots(pulled) {
    // pulled: [{geo, name, entry, memberId}]
    for (const item of pulled) {
      const pivotArr = item.entry.pivot_world || [0, 0, 0];
      const pivot = new V3(pivotArr[0], pivotArr[1], pivotArr[2]);
      if (!perfMode) {
        const c = bboxCentreOfGeo(item.geo);
        const d = c.distanceTo(pivot);
        if (d > 1e-3) console.assert(d <= 1e-3, `[tripo] pivot drift ${item.name}: ${d}`);
      }
      const slot = new THREE.Group();
      slot.name = item.name;
      slot.position.copy(pivot);
      const greyGeo = item.geo.clone();
      greyGeo.translate(-pivot.x, -pivot.y, -pivot.z);
      ownedGeos.push(greyGeo);
      try { item.geo.dispose(); } catch (_) {}
      const grey = new THREE.Mesh(greyGeo, mat);
      grey.name = `${item.name}/greybox`;
      grey.frustumCulled = false;
      const tripo = new THREE.Mesh(new THREE.BufferGeometry(), mat);
      tripo.name = `${item.name}/tripo`;
      tripo.frustumCulled = false;
      tripo.visible = false;
      slot.add(grey);
      slot.add(tripo);
      partsGroup.add(slot);
      const rec = {
        name: item.name, memberId: item.memberId, pivot, entry: item.entry,
        slot, grey, tripo, loaded: false, loading: false,
        tris: 0, greyTris: countTris(greyGeo),
      };
      partSlots.set(item.name, rec);
      if (partMode === 'tripo') ensureTripoLoaded(rec);
    }
    if (partsGroup.children.length) group.add(partsGroup);
    applyPartVisibility();
  }

  function getPartSlots() {
    return [...partSlots.values()].map((s) => ({
      name: s.name, memberId: s.memberId, loaded: s.loaded, loading: s.loading,
      tris: s.tris, greyTris: s.greyTris, kind: s.entry?.kind || 'member',
    }));
  }

  function placeOrbitMesh(mesh, t) {
    const o = mesh.userData.orbit;
    if (!o) return;
    if (o.centered) {
      // Ring systems sit on the star; slow rotate about their orbital axis.
      mesh.position.set(0, 0, 0);
      const a = o.phase + t * o.speed;
      mesh.rotation.set(o.spinX, a + o.spinY, o.spinZ + t * o.spin);
      return;
    }
    const a = o.phase + t * o.speed;
    const x0 = o.radius * Math.cos(a);
    const z0 = o.radius * Math.sin(a);
    const cI = Math.cos(o.incl), sI = Math.sin(o.incl);
    const cO = Math.cos(o.raan), sO = Math.sin(o.raan);
    const y1 = -z0 * sI;
    const z1 = z0 * cI;
    mesh.position.set(x0 * cO - z1 * sO, y1, x0 * sO + z1 * cO);
    mesh.rotation.set(o.spinX + t * o.spin, o.spinY + t * o.spin * 0.7, o.spinZ + t * o.spin * 1.3);
  }

  function rebuildOrbit() {
    // pc13: 1–2 VERY subtle thin DARK rings near star — secondary debris, not competing glow circles.
    // Distinct material language from main megastructure (no rim catch / no bloom bait).
    const rnd = mulberry32((seed ^ 0x0b17a55d) >>> 0);
    // Near-star rings stay unlit. The megastructure takes the star light; these do not.
    const debrisMat = new THREE.MeshStandardMaterial({
      color: 0x000000, metalness: 0.0, roughness: 1.0, emissive: 0x000000,
      envMap: null, envMapIntensity: 0,
      depthWrite: true, depthTest: true, side: THREE.DoubleSide,
      toneMapped: false,
    });
    mat.userData.orbitDebrisMat = debrisMat;
    const n = 1 + (rnd() < 0.12 ? 1 : 0); // pc13c almost always 1
    for (let i = 0; i < n; i++) {
      const id = 'ring';
      const orbitR = R * (0.055 + rnd() * 0.07); // 0.055–0.125R
      const tube = R * (0.0026 + rnd() * 0.0014); // pc19f: >=~1px, no dotted alias ring
      const geo = new THREE.TorusGeometry(orbitR, tube, 4, perfMode ? 32 : 48);
      ownedGeos.push(geo);
      const mesh = new THREE.Mesh(geo, debrisMat);
      mesh.name = `orbit_${id}_${i}`;
      mesh.frustumCulled = false;
      mesh.renderOrder = -1; // under main decks / dens veil
      mesh.layers.set(5); // pc25f: NEAR_STAR_LAYER - visible (camera enables 5) but excluded from flare hull-depth + raycasts
      const incl = (rnd() - 0.5) * 0.28;
      const raan = rnd() * Math.PI * 2;
      mesh.userData.orbit = {
        radius: 0,
        incl,
        raan,
        phase: rnd() * Math.PI * 2,
        speed: (0.012 + rnd() * 0.022) * (rnd() < 0.5 ? 1 : -1), // slower
        spin: 0.006 + rnd() * 0.012,
        spinX: incl,
        spinY: 0,
        spinZ: raan,
        centered: true,
      };
      placeOrbitMesh(mesh, 0);
      orbitGroup.add(mesh);
    }
    group.add(orbitGroup);
  }

  let builtWithKit = false;
  function rebuild() {
    builtWithKit = KIT.status === 'ready' || KIT.status === 'failed';
    refreshGlow();
    clearGroup();
    const { baseGeos, partGeos, instances, config } = assemble({ seed, genre, gesture, layout, language, style, mixMode, story, perf: perfMode, radius: R });
    lastConfig = config;
    // attribute instancing: one InstancedMesh per kit module
    const byMod = new Map();
    for (const ip of instances) { if (!byMod.has(ip.module)) byMod.set(ip.module, []); byMod.get(ip.module).push(ip); }
    const M = new THREE.Matrix4();
    for (const [name, list] of byMod) {
      const { geo, kit } = instanceGeometry(name);
      // C3: kit Instances without bendModule aPath/aSec are non-glow (kind=0).
      // Stub zeros only so the shader links; do NOT fake city lamps on them.
      // Use black matte without star-rim/glow so they stay dark (no RED rim on debris).
      let instMat = mat;
      if (glowU && !geo.getAttribute('aPath')) {
        const nv = geo.attributes.position.count;
        geo.setAttribute('aPath', new THREE.BufferAttribute(new Float32Array(nv), 1));
        geo.setAttribute('aSec', new THREE.BufferAttribute(new Float32Array(nv * 4), 4));
        geo.setAttribute('aTile', new THREE.BufferAttribute(new Float32Array(nv * 2), 2));
        geo.setAttribute('aFace', new THREE.BufferAttribute(new Float32Array(nv * 2), 2));
        if (!mat.userData.nonGlowStubMat) {
          mat.userData.nonGlowStubMat = new THREE.MeshStandardMaterial({
            color: 0x000000, metalness: 0.0, roughness: 1.0, emissive: 0x000000,
            envMap: null, envMapIntensity: 0, side: THREE.DoubleSide, toneMapped: false,
          });
        }
        instMat = mat.userData.nonGlowStubMat;
      }
      const im = new THREE.InstancedMesh(geo, instMat, list.length);
      list.forEach((ip, i) => im.setMatrixAt(i, M.compose(ip.P, ip.q, ip.s)));
      im.instanceMatrix.needsUpdate = true;
      im.name = `Instances_${name}${kit ? '·blender' : ''}`;
      im.frustumCulled = false;
      group.add(im);
    }
    // Pull manifest members out of the Primary merge into per-part slots (pivot-stable).
    const want = manifestMembersForSeed(seed);
    const pulled = [];
    const keepBase = [];
    if (want.size) {
      for (const g of baseGeos) {
        const mid = g.userData?.memberId;
        const hit = mid && want.get(mid);
        if (hit) pulled.push({ geo: g, name: hit.name, entry: hit.entry, memberId: mid });
        else keepBase.push(g);
      }
    } else {
      keepBase.push(...baseGeos);
    }
    const multiBuild = planStarsCount(config) > 1;
    for (const [geos, material, name] of [[keepBase, mat, 'Primary'], [partGeos, partMat, 'Secondary']]) {
      if (!geos.length) continue;
      // merge + weld + simplify at build time (esp. multi kitbash)
      const ratio = multiBuild || perfMode ? 0.38 : 0.55;
      const merged = mergeGeosClean(geos);
      geos.forEach((g) => g.dispose());
      ownedGeos.push(merged);
      const mesh = new THREE.Mesh(merged, material);
      mesh.name = name;
      group.add(mesh);
    }
    if (pulled.length) buildPartSlots(pulled);
    rebuildOrbit(); // near-star rings stay procedural — never swapped to Tripo
    for (const fn of listeners) fn(config);
    notifyParts();
  }

  rebuild();
  // perf (studio-claim): the kit arriving AFTER a build rebuilds once (organic too: hub instances use the kit) — this used to
  // happen only through the redundant setPerfMode() rebuild after the nebula load
  const onKit = () => { if (!builtWithKit) rebuild(); };
  LIVE.add(onKit);
  loadKitModules();

  return {
    group,
    material: mat,
    setPerfMode(on) { if (!!on === perfMode) return; perfMode = !!on; rebuild(); }, // perf: no rebuild when unchanged (was a 2nd full build per page load)
    setGenre(id) { genre = GENRES[id] ? id : 'free'; rebuild(); },
    setGesture(id) { gesture = id && GESTURES[id] ? id : null; rebuild(); },
    setLayout(id) { layout = id && LAYOUTS.includes(id) ? id : null; rebuild(); },
    setLanguage(id) { language = id && LANGUAGES[id] ? id : null; rebuild(); },
    setStyle(id) { style = STYLES.includes(id) ? id : 'organic'; rebuild(); },
    setMixMode(id) { mixMode = id && MIX_MODES[id] ? id : null; rebuild(); },
    setStory(id) { story = id && NARRATIVE_ROLES[id] ? id : null; rebuild(); },
    /** @deprecated star types no longer lock shape; mapped to a genre bias */
    setStarType(type) { genre = LEGACY_GENRE[type] || 'free'; rebuild(); },
    reroll(newSeed) {
      seed = newSeed != null ? (newSeed >>> 0) : ((Math.random() * 0xffffffff) >>> 0);
      rebuild();
      return seed;
    },
    updateOrbit(t, cam) {
      for (const ch of orbitGroup.children) placeOrbitMesh(ch, t);
      if (glowU) glowU.uGlowTime.value = t;
      if (glowU && matNear && cam) {
        const fov = ((cam.fov || 50) * Math.PI) / 180;
        const gap = Math.max(0.4, cam.position.length() - R);
        const px = (typeof window !== 'undefined' && window.innerHeight) || 270;
        const f = (2 * gap * Math.tan(fov / 2)) / Math.max(1, px);
        const wantNear = glowLodNear ? f < 0.032 : f < 0.016;
        if (wantNear !== glowLodNear) {
          const prev = glowLodNear ? matNear : matFar;
          glowLodNear = wantNear; mat = wantNear ? matNear : matFar;
          group.traverse((o) => { if (o.material === prev) o.material = mat; });
        }
      }
    },
    onRebuild(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    getConfig() {
      return { ...(lastConfig || { seed, perf: perfMode, radius: R, parts: [], stars: [] }) };
    },
    /** Toggle greybox ⇄ Tripo child visibility. No rebuild → camera/framing unchanged. */
    setPartMode(mode) {
      partMode = mode === 'tripo' ? 'tripo' : 'greybox';
      if (partMode === 'tripo') {
        for (const s of partSlots.values()) ensureTripoLoaded(s);
      }
      applyPartVisibility();
      notifyParts();
      return partMode;
    },
    getPartMode() { return partMode; },
    getPartSlots,
    onPartsLoaded(fn) { partsListeners.add(fn); return () => partsListeners.delete(fn); },
    dispose() {
      LIVE.delete(onKit);
      listeners.clear();
      partsListeners.clear();
      clearGroup();
      [mat, partMat].forEach((m) => m.dispose());
    },
  };
}
