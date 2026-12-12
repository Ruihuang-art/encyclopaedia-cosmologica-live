/**
 * civgen v2 — FROZEN once shipped. v2 = 猪's own generate flow, unmodified.
 *
 * What his demo does on 随机/reroll: `uiSeed = (Math.random() * 0xffffffff) >>> 0`,
 * genre 'free', layout null (seed decides), style 'organic', then
 * `procedural.reroll(seed)` + `applyCivLooks(seed)` — every form his kitbash can
 * make (organic shells, ribbons, glyph forms, multi-star layouts…) and his
 * palettes. v2 adds NOTHING on top: no mapping to the site's map-icon kinds, no
 * look-alike reroll filter, and no coordinate derived from the seed (the map
 * slot is chosen independently at discovery time from a separate random
 * stream and stored; see `pickFreeSlot`).
 *
 * The render itself is 猪's own demo page (public/civ/demo) with `?seed=` only.
 * `./vendor` is a verbatim snapshot of 猪's src (see vendor/SNAPSHOT.sha1), used
 * here only to read his picks for the dossier descriptors; the live render is his
 * own demo page (public/civ/demo, see README).
 *
 * Fields below are read-only descriptors of what his generator picked for the
 * seed (same calls, same order as kitbash.assemble()), used for the dossier.
 */
import * as KB from "./vendor/kitbash.js";
import * as SL from "./vendor/star-looks.js";
import * as NB from "./vendor/nebula.js";
import { encodeCode } from "./code";
import { nameFor, type CivName } from "./names";

export const CIVGEN_VERSION = 2 as const;

type Rgb = [number, number, number];
const { planLayout, pickGesture, pickNarrative, pickLanguage, pickMixMode, LANGUAGES, MIX_MODES } = KB as unknown as {
  planLayout: (seed: number, R: number, force: null) => { kind: string };
  pickGesture: (seed: number, o: { genre: string; story: string }) => string;
  pickNarrative: (seed: number) => string;
  pickLanguage: (seed: number, gesture: string) => string;
  pickMixMode: (seed: number, gesture: string) => string;
  LANGUAGES: Record<string, { label: string }>;
  MIX_MODES: Record<string, { label: string }>;
};
const { pickStarLook, STAR_LOOKS } = SL as unknown as {
  pickStarLook: (seed: number) => string;
  STAR_LOOKS: Record<string, { warmth: number; label?: string }>;
};
const { pickNebulaLook, pickNebulaPalette, NEBULA_PALETTES } = NB as unknown as {
  pickNebulaLook: (seed: number) => string;
  pickNebulaPalette: (seed: number, starLook: { warmth: number } | null | undefined) => string;
  NEBULA_PALETTES: Record<string, { p0: Rgb; p1: Rgb; p2: Rgb; p3: Rgb; warm: number }>;
};

export type CivRenderParams = {
  layout: string;
  gesture: string;
  language: string;
  mix: string;
  story: string;
  starLook: string;
  nebulaLook: string;
  nebulaPalette: string;
};
export type CivPalette = { id: string; colors: [string, string, string, string]; warm: number };
/** 猪's own words for what was generated (his UI chip titles / kitbash labels). */
export type CivDescriptors = { layout: string; language: string; mix: string; star: string };

export type Civ = {
  version: number;
  seed: number;
  code: string;
  name: CivName;
  palette: CivPalette;
  render: CivRenderParams;
  descriptors: CivDescriptors;
};

const RADIUS = 8;
/** Layout chip titles from 猪's index.html (chips without a title show their id). */
const LAYOUT_TITLES: Record<string, string> = {
  single: "单星",
  binary: "双星",
  triangle: "三星",
  hub: "中心辐射",
  kite: "四边形",
};

const hex = (c: number[]) =>
  "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");

/** Display-only: 猪's labels for a set of render params. */
export function describe(r: CivRenderParams): CivDescriptors {
  return {
    layout: LAYOUT_TITLES[r.layout] ?? r.layout,
    language: LANGUAGES[r.language]?.label ?? r.language,
    mix: MIX_MODES[r.mix]?.label ?? r.mix,
    star: (STAR_LOOKS[r.starLook]?.label ?? r.starLook).toUpperCase(),
  };
}

const cache = new Map<number, Civ>();

export function deriveCiv(seedIn: number): Civ {
  const seed = seedIn >>> 0;
  const hit = cache.get(seed);
  if (hit) return hit;
  const story = pickNarrative(seed);
  const gesture = pickGesture(seed, { genre: "free", story });
  const language = pickLanguage(seed, gesture);
  const mix = pickMixMode(seed, gesture);
  const layout = planLayout(seed, RADIUS, null).kind;
  const starLook = pickStarLook(seed);
  const nebulaLook = pickNebulaLook(seed);
  const nebulaPalette = pickNebulaPalette(seed, STAR_LOOKS[starLook]);
  const P = NEBULA_PALETTES[nebulaPalette] ?? NEBULA_PALETTES.oil!;
  const render = { layout, gesture, language, mix, story, starLook, nebulaLook, nebulaPalette };
  const civ: Civ = {
    version: CIVGEN_VERSION,
    seed,
    code: encodeCode(seed, CIVGEN_VERSION),
    name: nameFor(seed),
    palette: { id: nebulaPalette, colors: [hex(P.p0), hex(P.p1), hex(P.p2), hex(P.p3)], warm: P.warm },
    render,
    descriptors: describe(render),
  };
  if (cache.size > 512) cache.clear();
  cache.set(seed, civ);
  return civ;
}

/** 猪's reroll seed, verbatim: `(Math.random() * 0xffffffff) >>> 0`. */
export function randomSeed(): number {
  return (Math.random() * 0xffffffff) >>> 0;
}

/** Next exploration seed: 猪's reroll; only an exact duplicate seed is redrawn. */
export function nextSeed(exclude: { has(seed: number): boolean }): number {
  let s = randomSeed();
  for (let i = 0; i < 16 && exclude.has(s); i++) s = randomSeed();
  return s;
}

export { encodeCode, decodeCode } from "./code";
export { nameFor } from "./names";
export { SLOT_COUNT, catalogSlots, slotCoords, pickFreeSlot } from "./slots";
