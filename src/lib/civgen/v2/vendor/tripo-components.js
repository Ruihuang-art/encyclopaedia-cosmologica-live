// @ts-nocheck — verbatim snapshot of 猪's pc29q-jwst16 (2026-10-07). See civgen/v2/README.md
/**
 * Tripo-ready deformable component catalog (clay rest-pose pieces).
 * ---------------------------------------------------------------------------
 * Rest pose convention (matches kitbash bendModule / Blender modules.glb):
 *   x ∈ [0, L]  along path / edge
 *   y ∈ [-a, a] section axis "a" (height / axial)
 *   z ∈ [-b, b] section axis "b" (thickness / radial)
 *
 * Runtime: layout-graph edge → hermite leave/arrive → bendModule / sweepPath
 * (see kitbash.js deformComponentAlongEdge + buildBridge). These clay pieces
 * are the modular DNA Tripo should refine — not unique one-off meshes.
 *
 * Does NOT import kitbash (avoids cycles). kitbash may import this catalog.
 */

import * as THREE from 'three';

const PHI = (1 + Math.sqrt(5)) / 2;
const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Superellipse soft / hard profile in (y,z) at unit scale. */
function profilePts(kind, sides = 16) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const th = (i / sides) * TAU;
    let cy = Math.cos(th); let cz = Math.sin(th);
    if (kind === 'deck') {
      // cambered crown, flatter belly (ship-hull deck)
      const pow = 2.4;
      cy = Math.sign(cy) * Math.pow(Math.abs(cy), 2 / pow);
      cz = Math.sign(cz) * Math.pow(Math.abs(cz), 2 / (pow * 1.15));
      if (cy > 0) cy *= 1.08; else cy *= 0.92;
    } else if (kind === 'blade') {
      const pow = 1.6;
      cy = Math.sign(cy) * Math.pow(Math.abs(cy), 2 / pow);
      cz = Math.sign(cz) * Math.pow(Math.abs(cz), 2 / (pow * 0.85));
    } else if (kind === 'ribbon') {
      const pow = 3.2;
      cy = Math.sign(cy) * Math.pow(Math.abs(cy), 2 / pow) * 0.85;
      cz = Math.sign(cz) * Math.pow(Math.abs(cz), 2 / (pow * 1.3));
    } else if (kind === 'plate') {
      // flat plate with soft lips
      cy *= 0.35 + 0.65 * Math.pow(Math.abs(Math.cos(th)), 0.35);
      cz *= 0.15 + 0.85 * Math.pow(Math.abs(Math.sin(th)), 0.55);
    } else if (kind === 'shell') {
      // soft shell gore — fuller mid, rolled edges
      const pow = 2.8;
      cy = Math.sign(cy) * Math.pow(Math.abs(cy), 2 / pow) * (1.05 + 0.08 * Math.cos(2 * th));
      cz = Math.sign(cz) * Math.pow(Math.abs(cz), 2 / (pow * 1.1));
    }
    pts.push([cy, cz]);
  }
  return pts;
}

/**
 * Extrude a named profile along x ∈ [0,L] with optional end trumpets / mid slim.
 * Returns { geo, L, a, b } compatible with kitbash bendModule.
 */
function extrudeClay({
  name, profile = 'ribbon', L = 1, a = 0.12, b = 0.05,
  segs = 20, sides = 16, endScale = 1, midScale = 1, caps = true,
} = {}) {
  const ring = profilePts(profile, sides);
  const nS = segs; const nP = ring.length;
  const pos = []; const nor = []; const idx = [];
  const stations = [];
  for (let i = 0; i <= nS; i++) {
    const u = i / nS;
    const flare = endScale + (1 - endScale) * Math.sin(Math.PI * u);
    const mid = midScale + (1 - midScale) * (1 - Math.sin(Math.PI * u));
    const sc = flare * mid;
    stations.push({ x: u * L, sc });
  }
  // positions + approximate normals
  for (let i = 0; i <= nS; i++) {
    const { x, sc } = stations[i];
    for (let j = 0; j < nP; j++) {
      const [cy, cz] = ring[j];
      const y = cy * a * sc; const z = cz * b * sc;
      pos.push(x, y, z);
      // radial-ish normal in yz
      const nl = Math.hypot(cy, cz) || 1;
      nor.push(0, cy / nl, cz / nl);
    }
  }
  const row = (i) => i * nP;
  for (let i = 0; i < nS; i++) {
    for (let j = 0; j < nP; j++) {
      const j1 = (j + 1) % nP;
      const a0 = row(i) + j; const a1 = row(i) + j1;
      const b0 = row(i + 1) + j; const b1 = row(i + 1) + j1;
      idx.push(a0, b0, b1, a0, b1, a1);
    }
  }
  if (caps) {
    // simple fan caps at ends (flat)
    const c0 = pos.length / 3;
    pos.push(0, 0, 0); nor.push(-1, 0, 0);
    const c1 = pos.length / 3;
    pos.push(L, 0, 0); nor.push(1, 0, 0);
    for (let j = 0; j < nP; j++) {
      const j1 = (j + 1) % nP;
      idx.push(c0, row(0) + j1, row(0) + j);
      idx.push(c1, row(nS) + j, row(nS) + j1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.name = name;
  return { geo, L, a, b, name };
}

/** Flat chamfered hull plate (box with slight camber via scaled deck profile). */
function clayHullPlate() {
  return extrudeClay({
    name: 'clay_hullPlate', profile: 'plate', L: 1, a: 0.14, b: 0.035,
    segs: 18, sides: 20, endScale: 0.92, midScale: 1.05,
  });
}

/** Rib panel — taller a, thinner b, slight mid knuckle. */
function clayRibPanel() {
  return extrudeClay({
    name: 'clay_ribPanel', profile: 'blade', L: 1, a: 0.18, b: 0.045,
    segs: 22, sides: 18, endScale: 0.75, midScale: 1.12,
  });
}

/** Soft shell gore — ribbon/shell family, rolled fuller section. */
function claySoftShell() {
  return extrudeClay({
    name: 'clay_softShell', profile: 'shell', L: 1, a: 0.16, b: 0.08,
    segs: 24, sides: 22, endScale: 0.7, midScale: 1.18,
  });
}

/** Bridge member — trumpet-capable span (fat ends, slim mid) for layout edges. */
function clayBridgeMember() {
  return extrudeClay({
    name: 'clay_bridgeMember', profile: 'deck', L: 1, a: 0.12, b: 0.07,
    segs: 28, sides: 20, endScale: 1.45, midScale: 0.72,
  });
}

/**
 * Catalog metadata for bend / stretch / sockets / Tripo refine.
 * layoutEdgeRoles: which SPAN_TYPES / buildBridge styles prefer this piece.
 * kitbashPart: nearest existing PART id (coordination, not a rename).
 */
export const COMPONENT_CATALOG = {
  hullPlate: {
    id: 'hullPlate',
    label: '船体板',
    role: 'surface',
    set: 'hard',
    family: 'deck',
    kitbashPart: 'destroyerPlates',
    deform: {
      bendAxis: 'x',
      stretchMin: 0.5,
      stretchMax: 2.6,
      sectionAxes: ['y', 'z'],
      allowTwist: 0.35,
      jointPinch: 0.018,
    },
    sockets: {
      a: { at: [0, 0, 0], N: [-1, 0, 0], kind: 'plate', inset: 0.04 },
      b: { at: [1, 0, 0], N: [1, 0, 0], kind: 'plate', inset: 0.04 },
    },
    layoutEdgeRoles: ['arch', 'twin', 'skin'],
    tripo: {
      clayOnly: true,
      keepEnds: true,
      refineStyle: 'sci-fi hard-surface hull plating, chamfered panels, no neon',
      avoid: 'props, HUD, lights-as-geometry, text',
    },
    buildClay: clayHullPlate,
  },
  ribPanel: {
    id: 'ribPanel',
    label: '脊肋镶板',
    role: 'surface',
    set: 'soft',
    family: 'blade',
    kitbashPart: 'ribPanels',
    deform: {
      bendAxis: 'x',
      stretchMin: 0.55,
      stretchMax: 2.2,
      sectionAxes: ['y', 'z'],
      allowTwist: 0.55,
      jointPinch: 0.022,
    },
    sockets: {
      a: { at: [0, 0, 0], N: [-1, 0, 0], kind: 'rib', inset: 0.05 },
      b: { at: [1, 0, 0], N: [1, 0, 0], kind: 'rib', inset: 0.05 },
    },
    layoutEdgeRoles: ['arch', 'truss', 'twist'],
    tripo: {
      clayOnly: true,
      keepEnds: true,
      refineStyle: 'sci-fi structural rib panel, soft bevel, heat-shield tile rhythm',
      avoid: 'fabric skirts, neon sticks, bamboo spines',
    },
    buildClay: clayRibPanel,
  },
  softShell: {
    id: 'softShell',
    label: '软壳片',
    role: 'surface',
    set: 'soft',
    family: 'ribbon',
    kitbashPart: 'counterShell',
    deform: {
      bendAxis: 'x',
      stretchMin: 0.6,
      stretchMax: 3.0,
      sectionAxes: ['y', 'z'],
      allowTwist: 0.85,
      jointPinch: 0.03,
    },
    sockets: {
      a: { at: [0, 0, 0], N: [-1, 0, 0], kind: 'rim', inset: 0.06 },
      b: { at: [1, 0, 0], N: [1, 0, 0], kind: 'rim', inset: 0.06 },
    },
    layoutEdgeRoles: ['skin', 'catenary', 'arch'],
    tripo: {
      clayOnly: true,
      keepEnds: true,
      refineStyle: 'organic sci-fi soft shell gore, Ma Yansong / Hadid flowing mass',
      avoid: 'hard greeble clutter, emissive neon, bolted seams',
    },
    buildClay: claySoftShell,
  },
  bridgeMember: {
    id: 'bridgeMember',
    label: '桥跨构件',
    role: 'line',
    set: 'soft',
    family: 'deck',
    kitbashPart: null, // owned by layout-graph buildBridge, not PARTS
    deform: {
      bendAxis: 'x',
      stretchMin: 0.7,
      stretchMax: 4.0,
      sectionAxes: ['y', 'z'],
      allowTwist: 0.65,
      jointPinch: 0.028,
      trumpetEnds: true,
    },
    sockets: {
      a: { at: [0, 0, 0], N: [-1, 0, 0], kind: 'bridge', inset: 0.08 },
      b: { at: [1, 0, 0], N: [1, 0, 0], kind: 'bridge', inset: 0.08 },
    },
    layoutEdgeRoles: ['arch', 'twin', 'twist', 'catenary', 'truss', 'skin'],
    tripo: {
      clayOnly: true,
      keepEnds: true,
      refineStyle: 'sci-fi megastructure bridge member, trumpet fuse into sockets, continuous loft',
      avoid: 'thin bolted sticks, chain-link, cables as sole structure',
    },
    buildClay: clayBridgeMember,
  },
};

export const COMPONENT_IDS = Object.keys(COMPONENT_CATALOG);

/** Build rest-pose clay module for a catalog id. */
export function buildClayComponent(id) {
  const c = COMPONENT_CATALOG[id];
  if (!c) throw new Error(`Unknown component: ${id}`);
  return c.buildClay();
}

/** JSON-serializable metadata (no functions) for export / Tripo sidecar. */
export function catalogMeta() {
  const out = {};
  for (const id of COMPONENT_IDS) {
    const c = COMPONENT_CATALOG[id];
    out[id] = {
      id: c.id, label: c.label, role: c.role, set: c.set, family: c.family,
      kitbashPart: c.kitbashPart,
      deform: c.deform, sockets: c.sockets,
      layoutEdgeRoles: c.layoutEdgeRoles, tripo: c.tripo,
    };
  }
  return out;
}

/**
 * Map a layout-graph span type → preferred deformable component id.
 * Coordinates with kitbash SPAN_TYPES / buildBridge without replacing them.
 */
export function componentForSpan(span) {
  const map = {
    arch: 'bridgeMember',
    twin: 'bridgeMember',
    twist: 'ribPanel',
    catenary: 'softShell',
    truss: 'ribPanel',
    skin: 'softShell',
  };
  return map[span] || 'bridgeMember';
}

/** Pick surface plate accent for hard/soft mix (armor vs soft hull). */
export function componentForArmor(set = 'hard') {
  return set === 'hard' ? 'hullPlate' : 'softShell';
}

export { clayHullPlate, clayRibPanel, claySoftShell, clayBridgeMember, extrudeClay };
