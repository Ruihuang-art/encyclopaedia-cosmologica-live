/**
 * Studio kiosk config.
 *
 * Tripo credit (sponsor mockup): a hairline line 「3D 模型由 Tripo 生成」 whose word `word`
 * ("Tripo") is the highlighted entry point (amber + pulse) that opens the Tripo card (name, one-line description, official site + an
 * offline QR code of it, generated in the browser by the bundled `qrcode` lib — no network).
 * `show: false` hides line and card. No official logo asset yet → text wordmark.
 * Official site checked 2026-10-06: https://www.tripo3d.ai (Tripo AI 3D model generator).
 * 2026-10-25 kiosk build: credit UI closed (`show: false`) — badge + TripoCard hidden for floor exhibit.
 */
export const TRIPO_CREDIT = {
  show: false,
  line: "3D 模型由 Tripo 生成",
  /** the highlighted, clickable word inside `line` */
  word: "Tripo",
  name: "Tripo",
  nameSub: "TRIPO AI",
  description: "AI 一键生成 3D 模型",
  url: "https://www.tripo3d.ai",
  urlLabel: "www.tripo3d.ai",
  /** the card closes itself after this long without a touch */
  idleCloseMs: 20000,
} as const;

/**
 * Archive-card QR (ui17, replaces the ui12 wallpaper QR): at archive time the kiosk composes ONE
 * designed portrait archive-card image (archiveCardImage.ts) and stores it per claim; the on-map
 * archive card shows 扫码保存你的档案卡 with a QR of cardQrUrl(code) = `${origin}${path(code)}` once
 * the image is stored (档案卡生成中 meanwhile). origin null → window.location.origin (works through
 * the :3081 preview tunnel); set a fixed public origin when the kiosk itself runs on localhost.
 */
export const CARD_QR = {
  enabled: true,
  origin: null as string | null,
  path: (code: string) => `/api/card/${code}.jpg`,
};
export function cardQrUrl(code: string): string {
  const o = CARD_QR.origin ?? (typeof window !== "undefined" ? window.location.origin : "");
  return `${o.replace(/\/$/, "")}${CARD_QR.path(code)}`;
}

/**
 * Nebula render quality per screen (救援's quality build "pc29q", ?quality=perf|full). Only applies to
 * pc29q pages; claims archived under pc28 always load the frozen /civ/demo-pc28/ build (no switch).
 * Kiosk: create, attract carousel, and 进入观测 are all full raymarch. perf stays available
 * (?quality=perf / setDemoQuality) but is no longer the carousel or view default.
 *
 * Full carousel volume is paid for by thinning the backdrop map while attract is up
 * (ATTRACT_MAP_DPR, no cinematic composer, capped frame rate, no second warm civ).
 * Create / 进入观测 still pause the map. Do not turn Additive glow or HalfFloat back on here.
 */
export const CREATE_NEBULA_QUALITY: "perf" | "full" = "full";
export const CAROUSEL_NEBULA_QUALITY: "perf" | "full" = "full";
export const VIEW_NEBULA_QUALITY: "perf" | "full" = "full";

/**
 * Device-pixel scale of the backdrop star map while the attract carousel is on screen
 * with a live full nebula. `?mapdpr=` still overrides (QA). 1 = unlocked map.
 * Combined with the attract frame cap + composer off in GalaxyCanvas.
 */
export const ATTRACT_MAP_DPR = 0.55;

/**
 * GLYPHSEG (kit-tripo): glyph rings / companion-form members tiled with Tripo segment units
 * (public/kitbash/segments/, installed by tools/kit-swap/kit_swap.mjs --segment) instead of one
 * procedural loft. ON since 2026-10-08 (Nono approved, preview studio shows the Tripo band A by default;
 * deck/band_B are still greybox placeholders). true → every 3D civ page gets &glyphseg=1; false → the loft
 * everywhere. Per page the demo also honours ?glyphseg=1 / ?glyphseg=lo directly. Missing units → loft.
 */
export const GLYPH_SEGMENTS = true;
