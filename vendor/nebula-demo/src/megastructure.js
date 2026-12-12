/**
 * Megastructure entry — thin wrapper over the free-gesture kitbash system.
 * Kept so existing imports (`./megastructure.js`) keep working.
 */
export {
  createProceduralMegastructure,
  assemble,
  pickGesture,
  GESTURES,
  GESTURE_IDS,
  GENRES,
  GENRE_IDS,
  LANGUAGES,
  LANGUAGE_IDS,
  ORGANIC,
  STYLES,
  pickLanguage,
  LAYOUTS,
  BRIDGE_STYLES,
  SECTIONS,
  PARTS,
  PART_IDS,
  // deprecated aliases (star types no longer drive shape)
  BASES,
  PRESETS,
  STAR_TYPES,
} from './kitbash.js';
