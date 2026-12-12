/**
 * Optional departure notice for one archive card.
 * The claims row stores seed, slot, and coordinates only — there is no email
 * column, and adding one would be a schema change. A typed address is kept
 * here, beside that record (same seed + galactic coordinates), and is never sent.
 */
const KEY = "glory.archive-notify.v1";

export type ArchiveNotify = {
  code: string;
  seed: number;
  l: string;
  b: string;
  dist: string;
  email: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Quiet check only. Empty is not an email and is not an error. */
export function looksLikeEmail(raw: string): boolean {
  const t = raw.trim();
  return t.length > 0 && t.length <= 254 && EMAIL.test(t);
}

function readAll(): Record<string, ArchiveNotify> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== "object") return {};
    return v as Record<string, ArchiveNotify>;
  } catch {
    return {};
  }
}

function writeAll(all: Record<string, ArchiveNotify>) {
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

/** Keep a valid address with this archive. Returns false if it was not stored. */
export function rememberArchiveNotify(entry: ArchiveNotify): boolean {
  if (typeof window === "undefined") return false;
  const email = entry.email.trim();
  if (!looksLikeEmail(email)) return false;
  try {
    const all = readAll();
    all[entry.code] = { ...entry, email };
    writeAll(all);
    return true;
  } catch {
    return false;
  }
}

export function clearArchiveNotify(code: string) {
  if (typeof window === "undefined") return;
  try {
    const all = readAll();
    if (!all[code]) return;
    delete all[code];
    writeAll(all);
  } catch {
    /* private mode: the field still works, nothing is sent */
  }
}
