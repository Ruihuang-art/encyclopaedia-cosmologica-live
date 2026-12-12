import { arrivalOffset, BY_ID, OVERVIEW, type Vec3 } from "@/lib/civilizations";

export const SHOW_DECODE_AT = 18;
export const SHOW_ENTER_AT = 28;
/** First jump off Earth (戴森球开场 ends). */
export const SHOW_MOVE_AT = 54;
/** First civilization arrival (双恒星 · 猎户). Kept name for callers. */
export const SHOW_ORION_AT = 70;
/** Cosmic-storm / 宇宙边缘 segment start (17:27). */
export const SHOW_EDGE_AT = 17 * 60 + 27;
/** Camera pullback to full panorama begins (19:00). Storm glitch runs until this beat. */
export const SHOW_PULLBACK_AT = 19 * 60;
/** Pullback reaches full panorama; UI close sequence starts here (19:56). */
export const SHOW_PANORAMA_AT = 19 * 60 + 56;
/** Intentional storm HUD interference from edge arrival through pullback start. */
export const SHOW_STORM_GLITCH_SEC = SHOW_PULLBACK_AT - SHOW_EDGE_AT;
/** Peripheral ship HUD close length. Soft, layered, not a snap. */
export const SHOW_CLOSE_SEC = 11;
/** Close starts once panorama is held (19:56), not a fixed offset from duration. */
export const SHOW_CLOSE_AT = SHOW_PANORAMA_AT;
/** Full guided tour length: panorama + close (20:07). */
export const SHOW_DURATION = SHOW_CLOSE_AT + SHOW_CLOSE_SEC;
/** Blast doors begin retracting this many seconds into the close sequence. */
export const SHOW_CLOSE_DOOR_DELAY = 4.2;
export const SHOW_CLOSE_DOOR_SEC = 5.2;

export const SHOW_STORY: { t: number; text: string }[] = [
  { t: 0, text: "公元 3000 年。" },
  { t: 3.4, text: "地球建成戴森球，踏入卡尔达肖夫二级文明。" },
  { t: 7.2, text: "随后，一份来自地外文明的礼物抵达——" },
  { t: 10.8, text: "《宇宙百科全书》。" },
  { t: 14.2, text: "其上记载宇宙中高级文明的坐标，以及建造暗物质飞船、前往这些文明的图纸。" },
];

export type ShowBeat = {
  t: number;
  until: number;
  from: string;
  to: string;
  kind: "hold" | "fly";
  label: string;
};

/**
 * Guided cinema voyage — user timeline 2026-10-24 + 2026-10-28 ending:
 * 0:00–0:54 戴森球开场 · … · 17:27 宇宙风暴/边缘 · 故障至 19:00 ·
 * 19:00–19:56 拉远至全景 · 19:56 关闭 UI → 纯黑
 */
export const SHOW_BEATS: ShowBeat[] = [
  { t: 0, until: 54, from: "sol", to: "sol", kind: "hold", label: "戴森球开场" },
  { t: 54, until: 70, from: "sol", to: "orion-watch", kind: "fly", label: "第一次跃迁" },
  { t: 70, until: 4 * 60 + 9, from: "orion-watch", to: "orion-watch", kind: "hold", label: "双恒星文明" },
  { t: 4 * 60 + 9, until: 4 * 60 + 24, from: "orion-watch", to: "zhenghe", kind: "fly", label: "第二次跃迁" },
  { t: 4 * 60 + 24, until: 7 * 60 + 24, from: "zhenghe", to: "zhenghe", kind: "hold", label: "中子星文明" },
  { t: 7 * 60 + 24, until: 7 * 60 + 40, from: "zhenghe", to: "dyson-bloom", kind: "fly", label: "第三次跃迁" },
  { t: 7 * 60 + 40, until: 10 * 60 + 37, from: "dyson-bloom", to: "dyson-bloom", kind: "hold", label: "多恒星文明" },
  { t: 10 * 60 + 37, until: 10 * 60 + 52, from: "dyson-bloom", to: "heliosyne", kind: "fly", label: "第四次跃迁" },
  { t: 10 * 60 + 52, until: 13 * 60 + 52, from: "heliosyne", to: "heliosyne", kind: "hold", label: "星链文明" },
  { t: 13 * 60 + 52, until: 14 * 60 + 7, from: "heliosyne", to: "andromeda-shore", kind: "fly", label: "第五次跃迁" },
  { t: 14 * 60 + 7, until: 17 * 60 + 12, from: "andromeda-shore", to: "andromeda-shore", kind: "hold", label: "类星体文明" },
  { t: 17 * 60 + 12, until: SHOW_EDGE_AT, from: "andromeda-shore", to: "void-rim", kind: "fly", label: "第六次跃迁" },
  { t: SHOW_EDGE_AT, until: SHOW_PULLBACK_AT, from: "void-rim", to: "void-rim", kind: "hold", label: "宇宙风暴 · 边缘" },
  { t: SHOW_PULLBACK_AT, until: SHOW_PANORAMA_AT, from: "void-rim", to: "void-rim", kind: "hold", label: "拉远全景" },
  { t: SHOW_PANORAMA_AT, until: SHOW_DURATION, from: "void-rim", to: "void-rim", kind: "hold", label: "全景" },
];

/** Chapter markers for the cinema dock (hairline ticks + seek chips). */
export const SHOW_CHAPTERS: { t: number; label: string; short: string }[] = [
  { t: 0, label: "戴森球开场", short: "开场" },
  { t: SHOW_MOVE_AT, label: "第一次跃迁", short: "起航" },
  { t: SHOW_ORION_AT, label: "双恒星文明", short: "双恒星" },
  { t: 4 * 60 + 24, label: "中子星文明", short: "中子星" },
  { t: 7 * 60 + 40, label: "多恒星文明", short: "多恒星" },
  { t: 10 * 60 + 52, label: "星链文明", short: "星链" },
  { t: 14 * 60 + 7, label: "类星体文明", short: "类星体" },
  { t: SHOW_EDGE_AT, label: "宇宙风暴 · 边缘", short: "边缘" },
  { t: SHOW_PULLBACK_AT, label: "拉远全景", short: "拉远" },
  { t: SHOW_PANORAMA_AT, label: "全景 · 收场", short: "全景" },
];

export function beatAt(time: number): ShowBeat {
  const t = Math.max(0, Math.min(SHOW_DURATION, time));
  for (let i = SHOW_BEATS.length - 1; i >= 0; i--) {
    const b = SHOW_BEATS[i]!;
    if (t >= b.t) return b;
  }
  return SHOW_BEATS[0]!;
}

export function storyIndex(time: number) {
  let i = 0;
  for (let k = 0; k < SHOW_STORY.length; k++) {
    if (time >= SHOW_STORY[k]!.t) i = k;
  }
  return i;
}

function lerp(a: Vec3, b: Vec3, u: number): Vec3 {
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
}

function arcMid(from: Vec3, to: Vec3): Vec3 {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const dist = Math.hypot(dx, dy, dz);
  const mid: Vec3 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2];
  if (dist < 0.0001) return mid;
  const ux = dx / dist;
  const uy = dy / dist;
  const uz = dz / dist;
  const up: Vec3 = Math.abs(uy) > 0.92 ? [1, 0, 0] : [0, 1, 0];
  let ox = uy * up[2] - uz * up[1];
  let oy = uz * up[0] - ux * up[2];
  let oz = ux * up[1] - uy * up[0];
  const ol = Math.hypot(ox, oy, oz) || 1;
  const s = Math.min(32, Math.max(8, dist * 0.2));
  return [mid[0] + (ox / ol) * s, mid[1] + (oy / ol) * s, mid[2] + (oz / ol) * s];
}

function bezier(from: Vec3, mid: Vec3, to: Vec3, e: number): Vec3 {
  const mt = 1 - e;
  return [
    mt * mt * from[0] + 2 * mt * e * mid[0] + e * e * to[0],
    mt * mt * from[1] + 2 * mt * e * mid[1] + e * e * to[1],
    mt * mt * from[2] + 2 * mt * e * mid[2] + e * e * to[2],
  ];
}

function camOf(id: string): Vec3 {
  const civ = BY_ID[id];
  if (!civ) return [26, 34, 102];
  return arrivalOffset(civ);
}

function lookOf(id: string): Vec3 {
  return BY_ID[id]?.position ?? [0, 0, 0];
}

/** Soft hold drift so long station beats do not feel frozen. Deterministic on t. */
function holdDrift(id: string, t: number, u: number): { cam: Vec3; look: Vec3 } {
  const base = camOf(id);
  const look = lookOf(id);
  const span = 18 + (hashId(id) % 9);
  const a = t * (0.045 + (hashId(id) % 5) * 0.004);
  const wobble = 0.35 + 0.25 * Math.sin(u * Math.PI);
  return {
    cam: [
      base[0] + Math.sin(a) * span * 0.012 * wobble,
      base[1] + Math.cos(a * 0.87) * span * 0.008 * wobble,
      base[2] + Math.sin(a * 0.61 + 1.1) * span * 0.01 * wobble,
    ],
    look,
  };
}

function hashId(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function sampleShow(time: number): {
  cam: Vec3;
  look: Vec3;
  id: string;
  kind: "hold" | "fly";
  progress: number;
  label: string;
} {
  // 19:00–19:56: pull camera from void-rim arrival out to OVERVIEW (full panorama),
  // then hold. Keep civ id on void-rim so ship HUD never unmounts mid-outro.
  if (time >= SHOW_PULLBACK_AT) {
    const span = Math.max(0.001, SHOW_PANORAMA_AT - SHOW_PULLBACK_AT);
    const u = Math.max(0, Math.min(1, (time - SHOW_PULLBACK_AT) / span));
    const e = u * u * (3 - 2 * u);
    const a = camOf("void-rim");
    const b: Vec3 = [OVERVIEW.position[0], OVERVIEW.position[1], OVERVIEW.position[2]];
    const lookA = lookOf("void-rim");
    const lookB: Vec3 = [OVERVIEW.target[0], OVERVIEW.target[1], OVERVIEW.target[2]];
    const pulling = time < SHOW_PANORAMA_AT;
    return {
      cam: pulling ? bezier(a, arcMid(a, b), b, e) : b,
      look: pulling ? lerp(lookA, lookB, e) : lookB,
      id: "void-rim",
      kind: "hold",
      progress: pulling ? u : 1,
      label: pulling ? "拉远全景" : "全景",
    };
  }
  const beat = beatAt(time);
  const span = Math.max(0.001, beat.until - beat.t);
  const u = Math.max(0, Math.min(1, (time - beat.t) / span));
  if (beat.kind === "hold") {
    // Opening (pre-enter) stays locked on Earth; after enter, long holds get a hair of drift.
    if (time < SHOW_ENTER_AT || beat.to === "sol") {
      return {
        cam: camOf(beat.to),
        look: lookOf(beat.to),
        id: beat.to,
        kind: "hold",
        progress: u,
        label: beat.label,
      };
    }
    const drifted = holdDrift(beat.to, time, u);
    return {
      cam: drifted.cam,
      look: drifted.look,
      id: beat.to,
      kind: "hold",
      progress: u,
      label: beat.label,
    };
  }
  const e = u * u * (3 - 2 * u);
  const a = camOf(beat.from);
  const b = camOf(beat.to);
  return {
    cam: bezier(a, arcMid(a, b), b, e),
    look: lerp(lookOf(beat.from), lookOf(beat.to), e),
    id: beat.to,
    kind: "fly",
    progress: u,
    label: beat.label,
  };
}

/** Dock clock: MM:SS */
export function formatShowClock(t: number) {
  const s = Math.max(0, Math.floor(t));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/** Bus micro-clock: MM:SS.f */
export function formatShowTime(t: number) {
  const s = Math.max(0, t);
  const m = Math.floor(s / 60);
  const r = s - m * 60;
  const whole = Math.floor(r);
  const frac = Math.floor((r - whole) * 10);
  return `${String(m).padStart(2, "0")}:${String(whole).padStart(2, "0")}.${frac}`;
}

const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟꛈꛉꛊꛋᛪᚡᚤᛩΔΛΞΦΨΩЖЮѢ";

export function decodeAt(text: string, elapsedSec: number, scramble = 0.82, char = 0.08) {
  const chars = Array.from(text);
  if (elapsedSec < scramble) {
    const tick = Math.floor(elapsedSec * 28);
    return chars
      .map((ch, i) => (ch === " " || ch === "·" || ch === "《" || ch === "》" ? ch : GLYPHS[(tick + i * 11) % GLYPHS.length]!))
      .join("");
  }
  const resolved = Math.min(chars.length, Math.floor((elapsedSec - scramble) / char) + 1);
  const tick = Math.floor(elapsedSec * 28);
  return chars
    .map((ch, i) => {
      if (ch === " " || ch === "·" || ch === "《" || ch === "》") return ch;
      if (i < resolved) return ch;
      return GLYPHS[(tick + i * 11) % GLYPHS.length]!;
    })
    .join("");
}
