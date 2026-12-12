/**
 * Kiosk wallpaper cache: rendered telescope wallpapers on local disk, keyed by seed,
 * so a civ is rendered once and every later visit (carousel, dossier, download) reuses
 * the file. Server-only (node:fs).
 *
 * Location: WALLPAPER_DIR, else `<PGLITE_DATA_DIR>/../wallpapers`, else `<cwd>/data/wallpapers`.
 */
import { promises as fs } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { getSql } from "@/lib/db";

export type WallKind = "full" | "thumb";
const MAX_BYTES: Record<WallKind, number> = { full: 24 * 1024 * 1024, thumb: 1024 * 1024 };

export function wallpaperDir(): string {
  const env = process.env;
  if (env.WALLPAPER_DIR?.trim()) return resolve(env.WALLPAPER_DIR.trim());
  const pg = env.PGLITE_DATA_DIR?.trim();
  if (pg && pg !== "memory") return join(dirname(resolve(pg)), "wallpapers");
  return join(process.cwd(), "data", "wallpapers");
}

/**
 * On-disk render version: bump when the wallpaper look changes so older renders are never served
 * (URLs stay /api/wallpaper/<seed>[.thumb].jpg; old files are simply ignored).
 * jwst1 = CHUNK 8 JWST-style press image (pre-chunk-8 telescope renders had no suffix).
 */
const WALL_VERSION = "hero2";  // richer starfield + faint sky nebula + galaxies
const fileOf = (seed: number, kind: WallKind) =>
  join(wallpaperDir(), `${seed >>> 0}.${WALL_VERSION}${kind === "thumb" ? ".thumb" : ""}.jpg`);

/** "123.jpg" | "123.thumb.jpg" → { seed, kind } */
export function parseWallFile(name: string): { seed: number; kind: WallKind } | null {
  const m = /^(\d{1,10})(\.thumb)?\.jpg$/.exec(name);
  if (!m) return null;
  const seed = Number(m[1]);
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) return null;
  return { seed, kind: m[2] ? "thumb" : "full" };
}

export async function readWallpaper(seed: number, kind: WallKind): Promise<Uint8Array<ArrayBuffer> | null> {
  try {
    return new Uint8Array(await fs.readFile(fileOf(seed, kind)));
  } catch {
    return null;
  }
}

async function isLiveClaim(seed: number): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql<{ n: number }>`select count(*)::int as n from claims where seed = ${seed >>> 0} and gen_version = 2 and status = 'live'`;
  return Number(rows[0]?.n ?? 0) > 0;
}

export async function writeWallpaper(seed: number, kind: WallKind, bytes: Uint8Array): Promise<"ok" | "bad" | "unknown"> {
  if (bytes.byteLength < 64 || bytes.byteLength > MAX_BYTES[kind]) return "bad";
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return "bad"; // JPEG SOI
  if (!(await isLiveClaim(seed))) return "unknown";
  const dir = wallpaperDir();
  await fs.mkdir(dir, { recursive: true });
  const dest = fileOf(seed, kind);
  const tmp = `${dest}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, bytes);
  await fs.rename(tmp, dest);
  return "ok";
}
