/**
 * Archive-card images (ui17): one designed portrait JPEG per claim, composed in the kiosk browser at
 * archive time (render capture + coordinates + logo + discoverer) and stored here, keyed by the
 * claim code. Served same-origin at /api/card/<code>.jpg — the archive card's QR encodes that URL.
 * Location: <wallpaperDir()>/cards. Server-only (node:fs).
 */
import { promises as fs } from "node:fs";
import { join } from "node:path";
import { getSql } from "@/lib/db";
import { wallpaperDir } from "@/lib/wallpaper-store.server";

const MAX_BYTES = 12 * 1024 * 1024;
const CODE = /^CV2-[0-9A-Z]{7}$/;
export const cardDir = () => join(wallpaperDir(), "cards");
const fileOf = (code: string) => join(cardDir(), `${code}.jpg`);

/** "CV2-XXXXXXX.jpg" → code */
export function parseCardFile(name: string): string | null {
  const m = /^(CV2-[0-9A-Z]{7})\.jpg$/.exec(name);
  return m && CODE.test(m[1]!) ? m[1]! : null;
}

export async function readCard(code: string): Promise<Uint8Array<ArrayBuffer> | null> {
  try {
    return new Uint8Array(await fs.readFile(fileOf(code)));
  } catch {
    return null;
  }
}

async function isLiveCode(code: string): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql<{
    n: number;
  }>`select count(*)::int as n from claims where code = ${code} and status = 'live'`;
  return Number(rows[0]?.n ?? 0) > 0;
}

export async function writeCard(
  code: string,
  bytes: Uint8Array,
): Promise<"ok" | "bad" | "unknown"> {
  if (bytes.byteLength < 64 || bytes.byteLength > MAX_BYTES) return "bad";
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return "bad"; // JPEG SOI
  if (!(await isLiveCode(code))) return "unknown";
  await fs.mkdir(cardDir(), { recursive: true });
  const dest = fileOf(code);
  const tmp = `${dest}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, bytes);
  await fs.rename(tmp, dest);
  return "ok";
}
