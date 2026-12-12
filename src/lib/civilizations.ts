import { mapLite } from "@/lib/map-lite";
export type Kardashev = "I" | "II" | "III" | "ref";

export type Vec3 = [number, number, number];

export type Civilization = {
  id: string;
  nameZh: string;
  nameEn: string;
  type: Kardashev;
  arm: string;
  position: Vec3;
  coords: { l: string; b: string; dist: string };
  links: string[];
  status: "观测中" | "已建档" | "参考点" | "未分级";
};

/**
 * 3D spherical-helix placement — civilizations sit in volume, not a flat disk.
 * `elev` is latitude in radians (~±1.1).
 */
export function spiral(arm: number, t: number, elev = 0): Vec3 {
  const theta = t * 4.05 * Math.PI + (arm * Math.PI) / 2;
  const r = 16 + t * 50;
  const phi = elev * 0.92 + Math.sin(t * Math.PI * 2.2 + arm * 1.3) * 0.32;
  const c = Math.cos(phi);
  return [
    Math.cos(theta) * r * c,
    Math.sin(phi) * r,
    Math.sin(theta) * r * c,
  ];
}

export const ARMS = ["银核", "猎户臂", "人马臂", "英仙臂", "盾牌臂", "河外"] as const;

export const CELESTIAL_RADIUS = 82;

export const CIVILIZATIONS: Civilization[] = [
  {
    id: "sol",
    nameZh: "太阳 · 地球",
    nameEn: "Sol / Terra",
    type: "ref",
    arm: "猎户臂",
    position: spiral(0, 0.46, 0.18),
    coords: { l: "000.0°", b: "+00.0°", dist: "0 ly" },
    links: ["orion-watch", "ecliptic", "crab"],
    status: "参考点",
  },
  {
    id: "heliosyne",
    nameZh: "天核织网",
    nameEn: "Heliosyne",
    type: "III",
    arm: "银核",
    position: [0, 2.4, 0],
    coords: { l: "000.0°", b: "+00.1°", dist: "26.0 kly" },
    links: ["dyson-bloom", "taiji-shell", "sagittarius-post"],
    status: "观测中",
  },
  {
    id: "dyson-bloom",
    nameZh: "戴森花序",
    nameEn: "Dyson Inflorescence",
    type: "II",
    arm: "人马臂",
    position: spiral(1, 0.28, 0.55),
    coords: { l: "012.4°", b: "+01.2°", dist: "18.6 kly" },
    links: ["heliosyne", "taiji-shell", "lyra-chord"],
    status: "观测中",
  },
  {
    id: "taiji-shell",
    nameZh: "太极壳",
    nameEn: "Taiji Shell",
    type: "II",
    arm: "银核",
    position: spiral(2, 0.16, -0.42),
    coords: { l: "351.8°", b: "−00.4°", dist: "8.2 kly" },
    links: ["heliosyne", "dyson-bloom", "ecliptic"],
    status: "已建档",
  },
  {
    id: "ecliptic",
    nameZh: "黄道共生体",
    nameEn: "Ecliptic Symbiont",
    type: "II",
    arm: "猎户臂",
    position: spiral(0, 0.32, 0.48),
    coords: { l: "086.2°", b: "+02.1°", dist: "11.4 kly" },
    links: ["sol", "zhenghe", "taiji-shell"],
    status: "观测中",
  },
  {
    id: "zhenghe",
    nameZh: "郑和锚地",
    nameEn: "Zheng He Anchorage",
    type: "II",
    arm: "猎户臂",
    position: spiral(0, 0.58, 0.72),
    coords: { l: "174.0°", b: "+03.6°", dist: "21.9 kly" },
    links: ["ecliptic", "orion-watch", "andromeda-shore"],
    status: "已建档",
  },
  {
    id: "fomalhaut",
    nameZh: "北落师门环",
    nameEn: "Fomalhaut Ring",
    type: "II",
    arm: "盾牌臂",
    position: spiral(3, 0.34, -0.78),
    coords: { l: "020.5°", b: "−21.0°", dist: "25 ly" },
    links: ["carina-garden", "centaurus-bridge"],
    status: "观测中",
  },
  {
    id: "lyra-chord",
    nameZh: "织女弦",
    nameEn: "Lyra Chord",
    type: "II",
    arm: "英仙臂",
    position: spiral(2, 0.4, 0.38),
    coords: { l: "062.7°", b: "+19.4°", dist: "25.3 ly" },
    links: ["dyson-bloom", "perseus-beacon", "cygnus-stream"],
    status: "观测中",
  },
  {
    id: "betelgeuse",
    nameZh: "参宿炉",
    nameEn: "Betelgeuse Furnace",
    type: "II",
    arm: "猎户臂",
    position: spiral(0, 0.22, 0.95),
    coords: { l: "199.8°", b: "−08.9°", dist: "548 ly" },
    links: ["orion-watch", "ecliptic"],
    status: "已建档",
  },
  {
    id: "orion-watch",
    nameZh: "猎户前哨",
    nameEn: "Orion Watch",
    type: "I",
    arm: "猎户臂",
    position: spiral(0, 0.5, 0.12),
    coords: { l: "209.0°", b: "−19.4°", dist: "1.3 kly" },
    links: ["sol", "zhenghe", "betelgeuse", "crab"],
    status: "已建档",
  },
  {
    id: "perseus-beacon",
    nameZh: "英仙灯塔",
    nameEn: "Perseus Beacon",
    type: "I",
    arm: "英仙臂",
    position: spiral(2, 0.62, -0.52),
    coords: { l: "134.7°", b: "−02.2°", dist: "7.9 kly" },
    links: ["lyra-chord", "cygnus-stream"],
    status: "观测中",
  },
  {
    id: "sagittarius-post",
    nameZh: "人马驿",
    nameEn: "Sagittarius Post",
    type: "I",
    arm: "人马臂",
    position: spiral(1, 0.52, 0.22),
    coords: { l: "000.8°", b: "−00.1°", dist: "6.5 kly" },
    links: ["heliosyne", "carina-garden"],
    status: "观测中",
  },
  {
    id: "carina-garden",
    nameZh: "船底座花园",
    nameEn: "Carina Garden",
    type: "I",
    arm: "盾牌臂",
    position: spiral(3, 0.56, 0.62),
    coords: { l: "287.4°", b: "−00.6°", dist: "7.5 kly" },
    links: ["fomalhaut", "sagittarius-post", "centaurus-bridge"],
    status: "已建档",
  },
  {
    id: "cygnus-stream",
    nameZh: "天鹅溪",
    nameEn: "Cygnus Stream",
    type: "I",
    arm: "英仙臂",
    position: spiral(2, 0.74, 0.88),
    coords: { l: "075.8°", b: "+01.0°", dist: "5.2 kly" },
    links: ["lyra-chord", "perseus-beacon"],
    status: "观测中",
  },
  {
    id: "crab",
    nameZh: "蟹云观测所",
    nameEn: "Crab Observatory",
    type: "I",
    arm: "猎户臂",
    position: spiral(0, 0.38, -0.58),
    coords: { l: "184.6°", b: "−05.8°", dist: "6.5 kly" },
    links: ["sol", "orion-watch"],
    status: "已建档",
  },
  {
    id: "centaurus-bridge",
    nameZh: "半人马桥",
    nameEn: "Centaurus Bridge",
    type: "I",
    arm: "盾牌臂",
    position: spiral(3, 0.7, -0.28),
    coords: { l: "315.8°", b: "+14.2°", dist: "4.3 ly" },
    links: ["fomalhaut", "carina-garden"],
    status: "已建档",
  },
  {
    id: "virgo-domain",
    nameZh: "室女域",
    nameEn: "Virgo Domain",
    type: "I",
    arm: "人马臂",
    position: spiral(1, 0.78, 1.05),
    coords: { l: "283.8°", b: "+74.5°", dist: "54 Mly" },
    links: ["andromeda-shore"],
    status: "已建档",
  },
  {
    id: "andromeda-shore",
    nameZh: "仙女岸",
    nameEn: "Andromeda Shore",
    type: "II",
    arm: "河外",
    position: [24.6, 16.8, -41.2],
    coords: { l: "121.2°", b: "−21.6°", dist: "2.54 Mly" },
    links: ["zhenghe", "virgo-domain", "dragons", "void-rim"],
    status: "观测中",
  },
  {
    id: "dragons",
    nameZh: "此处有龙",
    nameEn: "Here Be Dragons",
    type: "III",
    arm: "河外",
    position: [-54, 34, 52],
    coords: { l: "—", b: "—", dist: "未测" },
    links: ["andromeda-shore"],
    status: "未分级",
  },
  {
    id: "void-rim",
    nameZh: "宇宙边缘",
    nameEn: "Celestial Rim",
    type: "III",
    arm: "河外",
    position: [48.4, 22.0, -69.5],
    coords: { l: "128.6°", b: "−26.4°", dist: "∞" },
    links: ["andromeda-shore", "dragons"],
    status: "未分级",
  },
];

export type DossierFile = {
  image?: string;
  video?: string;
  poster?: string;
  world: string;
  rows: { k: string; v: string }[];
  alien?: boolean;
};

const ALIEN: Record<string, string> = {
  A: "ᚨ",
  B: "ᛒ",
  C: "ᚲ",
  D: "ᛞ",
  E: "ᛖ",
  F: "ᚠ",
  G: "ᚷ",
  H: "ᚺ",
  I: "ᛁ",
  J: "ᛃ",
  K: "ᚲ",
  L: "ᛚ",
  M: "ᛗ",
  N: "ᚾ",
  O: "ᛟ",
  P: "ᛈ",
  Q: "ᛩ",
  R: "ᚱ",
  S: "ᛊ",
  T: "ᛏ",
  U: "ᚢ",
  V: "ᚡ",
  W: "ᚹ",
  X: "ᛪ",
  Y: "ᚤ",
  Z: "ᛉ",
};

export function toAlien(src: string) {
  return src.replace(/[A-Za-z]+/g, (word) => {
    if (["cm", "g", "s", "ago", "e"].includes(word.toLowerCase())) return word;
    return word
      .split("")
      .map((ch) => ALIEN[ch.toUpperCase()] ?? ch)
      .join("");
  });
}

export const DOSSIERS: Record<string, DossierFile> = {
  sol: {
    image: "/dyson-earth.jpg",
    video: "/dyson-earth.mp4",
    poster: "/dyson-earth.jpg",
    world: "SOL.TERRA.II",
    rows: [
      { k: "TYPE", v: "II · 戴森 91%" },
      { k: "MASS", v: "5.97e27 g" },
      { k: "ORB", v: "1.50e13 cm" },
      { k: "AGE", v: "1.44e17 s" },
    ],
  },
  "orion-watch": {
    image: "/dossiers/orion-watch.jpg",
    video: "/dossiers/orion-watch.mp4",
    poster: "/dossiers/orion-watch.jpg",
    alien: true,
    world: toAlien("ORI.WATCH.7"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("I · SHELL 7") },
      { k: toAlien("MASS"), v: "2.21e29 g" },
      { k: toAlien("ORB"), v: "4.18e14 cm" },
      { k: toAlien("AGE"), v: "3.08e17 s" },
    ],
  },
  zhenghe: {
    image: "/dossiers/zhenghe.jpg",
    video: "/dossiers/zhenghe.mp4",
    poster: "/dossiers/zhenghe.jpg",
    alien: true,
    world: toAlien("ZH.ANCH.21"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("II · HARBOR") },
      { k: toAlien("MASS"), v: "1.04e31 g" },
      { k: toAlien("ORB"), v: "9.02e15 cm" },
      { k: toAlien("AGE"), v: "2.61e17 s" },
    ],
  },
  "dyson-bloom": {
    image: "/dossiers/dyson-bloom.jpg",
    video: "/dossiers/dyson-bloom.mp4",
    poster: "/dossiers/dyson-bloom.jpg",
    alien: true,
    world: toAlien("DYS.BLOOM.4"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("II · BLOOM") },
      { k: toAlien("MASS"), v: "4.60e32 g" },
      { k: toAlien("SPAN"), v: "2.15e16 cm" },
      { k: toAlien("AGE"), v: "5.20e16 s" },
    ],
  },
  betelgeuse: {
    video: "/dossiers/betelgeuse.mp4",
    poster: "/dossiers/betelgeuse.jpg",
    alien: true,
    world: toAlien("BET.CRUST.9"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("II · CRUST") },
      { k: toAlien("MASS"), v: "8.40e31 g" },
      { k: toAlien("SPAN"), v: "1.12e16 cm" },
      { k: toAlien("AGE"), v: "4.55e16 s" },
    ],
  },
  "taiji-shell": {
    video: "/dossiers/taiji-shell.mp4",
    poster: "/dossiers/taiji-shell.jpg",
    alien: true,
    world: toAlien("TAI.SHELL.1"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("II · ORRERY") },
      { k: toAlien("MASS"), v: "6.12e32 g" },
      { k: toAlien("SPAN"), v: "3.80e16 cm" },
      { k: toAlien("AGE"), v: "9.14e16 s" },
    ],
  },
  "centaurus-bridge": {
    video: "/dossiers/centaurus-bridge.mp4",
    poster: "/dossiers/centaurus-bridge.jpg",
    alien: true,
    world: toAlien("CEN.GATE.03"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("I · GATE") },
      { k: toAlien("MASS"), v: "2.07e28 g" },
      { k: toAlien("SPAN"), v: "4.40e14 cm" },
      { k: toAlien("AGE"), v: "1.88e16 s" },
    ],
  },
  "carina-garden": {
    video: "/dossiers/carina-garden.mp4",
    poster: "/dossiers/carina-garden.jpg",
    alien: true,
    world: toAlien("CAR.CITY.5"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("I · CITY") },
      { k: toAlien("MASS"), v: "3.55e29 g" },
      { k: toAlien("SPAN"), v: "8.20e15 cm" },
      { k: toAlien("AGE"), v: "6.40e16 s" },
    ],
  },
  "virgo-domain": {
    video: "/dossiers/virgo-domain.mp4",
    poster: "/dossiers/virgo-domain.jpg",
    alien: true,
    world: toAlien("VIR.FLEET.8"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("I · FLEET") },
      { k: toAlien("MASS"), v: "1.19e30 g" },
      { k: toAlien("SPAN"), v: "2.64e16 cm" },
      { k: toAlien("AGE"), v: "7.02e16 s" },
    ],
  },
  /* Text-only voyage stops (no thumbnail media — tour UI dropped main-axis thumbs). */
  heliosyne: {
    alien: true,
    world: toAlien("HEL.WEB.III"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("III · STARLINK") },
      { k: toAlien("NODES"), v: "1.4e6" },
      { k: toAlien("SPAN"), v: "2.60e17 cm" },
      { k: toAlien("AGE"), v: "8.10e16 s" },
    ],
  },
  "andromeda-shore": {
    alien: true,
    world: toAlien("AND.SHORE.Q"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("II · QUASAR") },
      { k: toAlien("FLUX"), v: "9.2e12 Lsun" },
      { k: toAlien("SPAN"), v: "2.54e24 cm" },
      { k: toAlien("AGE"), v: "1.10e17 s" },
    ],
  },
  "void-rim": {
    alien: true,
    world: toAlien("VOID.RIM.∞"),
    rows: [
      { k: toAlien("TYPE"), v: toAlien("III · EDGE") },
      { k: toAlien("STORM"), v: "ACTIVE" },
      { k: toAlien("SPAN"), v: "∞" },
      { k: toAlien("STATUS"), v: toAlien("UNCLASSIFIED") },
    ],
  },
};


export const BY_ID: Record<string, Civilization> = Object.fromEntries(
  CIVILIZATIONS.map((c) => [c.id, c]),
);

/**
 * 远航航线：地球 → 五个文明坐标 → 宇宙边缘
 */
export const VOYAGE_PATH = [
  "sol",
  "orion-watch",
  "zhenghe",
  "dyson-bloom",
  "heliosyne",
  "andromeda-shore",
  "void-rim",
] as const;

export const VOYAGE_SHORT: Record<string, string> = {
  sol: "地球",
  "orion-watch": "猎户",
  zhenghe: "郑和",
  "dyson-bloom": "戴森",
  heliosyne: "天核",
  "andromeda-shore": "仙女",
  "void-rim": "边缘",
};

export type VoyageId = (typeof VOYAGE_PATH)[number];

export const VOYAGE_SET = new Set<string>(VOYAGE_PATH);

export function isVoyageId(id: string): id is VoyageId {
  return VOYAGE_SET.has(id);
}

export function voyageIndex(id: string): number {
  return VOYAGE_PATH.indexOf(id as VoyageId);
}

export function coordNo(c: Pick<Civilization, "id" | "nameZh" | "coords">) {
  const i = voyageIndex(c.id);
  if (i === 0 || i === VOYAGE_PATH.length - 1) return c.nameZh;
  return `L ${c.coords.l} · B ${c.coords.b}`;
}

export function voyageCivs(): Civilization[] {
  return VOYAGE_PATH.map((id) => BY_ID[id]).filter(Boolean);
}

export function nextVoyage(id: string, dir: 1 | -1): Civilization | null {
  const i = voyageIndex(id);
  if (i < 0) return null;
  const j = i + dir;
  if (j < 0 || j >= VOYAGE_PATH.length) return null;
  return BY_ID[VOYAGE_PATH[j]!] ?? null;
}

export const VOYAGE_HOPS: [string, string][] = VOYAGE_PATH.slice(0, -1).map((id, i) => [
  id,
  VOYAGE_PATH[i + 1]!,
]);

export function isVoyageHop(a: string, b: string): boolean {
  return VOYAGE_HOPS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

export const TYPE_LABEL: Record<Kardashev, string> = {
  I: "Kardashev I",
  II: "Kardashev II",
  III: "Kardashev III",
  ref: "参考坐标",
};

export const TYPE_SHORT: Record<Kardashev, string> = {
  I: "I",
  II: "II",
  III: "III",
  ref: "SOL",
};

export function typeScale(type: Kardashev): number {
  if (type === "III") return 1.7;
  if (type === "II") return 1.15;
  if (type === "ref") return 0.78;
  return 0.88;
}

export function arrivalOffset(civ: Civilization): Vec3 {
  const [x, y, z] = civ.position;
  const r = Math.hypot(x, y, z) || 1;
  const dist = 12 + typeScale(civ.type) * 3.8;
  if (civ.id === "heliosyne") return [18, 12, 26];
  if (civ.id === "void-rim") return [62, 34, -52];
  return [x + (x / r) * dist + 2.4, y + (y / r) * dist * 0.45 + 4.2, z + (z / r) * dist + 3.1];
}

export const OVERVIEW = {
  position: [26, 34, 102] as Vec3,
  target: [6, 8, -10] as Vec3,
};

export function neighborsOf(id: string): Civilization[] {
  const civ = BY_ID[id];
  if (!civ) return [];
  return civ.links.map((lid) => BY_ID[lid]).filter(Boolean);
}

export function nextInCatalog(id: string, dir: 1 | -1): Civilization {
  const i = CIVILIZATIONS.findIndex((c) => c.id === id);
  const n = CIVILIZATIONS.length;
  return CIVILIZATIONS[(i + dir + n) % n]!;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function qualityTier(): "low" | "high" | "cinema" {
  if (typeof window === "undefined") return "low";
  if (mapLite.on) return "low"; // studio kiosk: quiet, cheap background map
  if (window.location.pathname.startsWith("/cinema")) return "cinema";
  const mobile = window.innerWidth < 720 || window.devicePixelRatio > 2.2;
  return mobile ? "low" : "high";
}
