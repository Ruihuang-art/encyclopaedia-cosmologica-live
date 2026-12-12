import { mulberry32, toAlien, type Vec3 } from "@/lib/civilizations";
import { siteUrl } from "@/lib/site";
import { catalogSlot, slotCoords } from "@/lib/catalog-slots";

export type ArchiveRecord = {
  code: string;
  title: string;
  author: string;
  message: string;
  ktype: "I" | "II" | "III";
  x: number;
  y: number;
  z: number;
  gal_l: string;
  gal_b: string;
  dist: string;
  seed: number;
  blurb: string;
  world: string;
  row_a_k: string;
  row_a_v: string;
  row_b_k: string;
  row_b_v: string;
  row_c_k: string;
  row_c_v: string;
  created_at?: string;
  seq?: number;
  image?: string;
};

export type ArchiveCard = ArchiveRecord & { position: Vec3 };

export function asCard(row: ArchiveRecord): ArchiveCard {
  return { ...row, position: [row.x, row.y, row.z] };
}

const ALPHA = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function mintCode(seed: number): string {
  const rng = mulberry32(seed ^ 0x9e3779b9);
  let s = "EG-";
  for (let i = 0; i < 4; i++) s += ALPHA[Math.floor(rng() * ALPHA.length)]!;
  return s;
}

export function parseArchiveCode(raw: string): string | null {
  const t = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (/^EG-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}$/.test(t)) return t;
  return null;
}

function pickType(seed: number): "I" | "II" | "III" {
  const r = mulberry32(seed + 17)();
  if (r > 0.92) return "III";
  if (r > 0.45) return "II";
  return "I";
}

export function composeArchive(seed: number, author: string, message: string): ArchiveRecord {
  const pos = catalogSlot(seed);
  const coords = slotCoords(pos);
  const ktype = pickType(seed);
  const rng = mulberry32(seed + 99);
  const mass = (10 ** (28 + rng() * 4)).toExponential(2).replace("e+", "e");
  const age = (10 ** (16 + rng() * 2)).toExponential(2).replace("e+", "e");
  const worldKey = `ARC.${seed.toString(16).toUpperCase()}`;
  const code = mintCode(seed);
  return {
    code,
    title: code,
    author,
    message,
    ktype,
    x: pos[0],
    y: pos[1],
    z: pos[2],
    gal_l: coords.l,
    gal_b: coords.b,
    dist: coords.dist,
    seed,
    blurb: message,
    world: toAlien(worldKey),
    row_a_k: toAlien("TYPE"),
    row_a_v: toAlien(`${ktype} · NODE`),
    row_b_k: toAlien("MASS"),
    row_b_v: `${mass} g`,
    row_c_k: toAlien("AGE"),
    row_c_v: `${age} s`,
  };
}

export function entryNo(seq?: number): string {
  return seq ? `no.${seq}` : "";
}

export function archiveUrl(code: string): string {
  return siteUrl(`/?eg=${code}`);
}

const GENERATED_TITLES = new Set(["镜海驿", "尘环寺", "冷铸庭", "蓝隙", "余烬港", "织光所"]);

export function personName(row: { author?: string; title?: string }): string {
  const a = row.author?.trim() ?? "";
  if (!a || a.startsWith("EG-") || GENERATED_TITLES.has(a)) return "";
  return a;
}

export function displayAuthor(row: { author?: string; title?: string }): string {
  return personName(row) || "佚名";
}
