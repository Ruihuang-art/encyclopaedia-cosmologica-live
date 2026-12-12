/** Internal deep-link code `CV2-XXXXXXX`: Crockford base32 of the uint32 seed (7 chars, reversible). FROZEN. */
const ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

export function encodeCode(seed: number, version = 2): string {
  let n = seed >>> 0;
  let s = "";
  for (let i = 0; i < 7; i++) {
    s = ALPHA[n & 31] + s;
    n = Math.floor(n / 32);
  }
  return `CV${version}-${s}`;
}

export function decodeCode(code: string): { version: number; seed: number } | null {
  const m = /^CV(\d+)-([0-9A-Za-z]{7})$/.exec(code.trim().toUpperCase().replace(/\s+/g, ""));
  if (!m) return null;
  let n = 0;
  for (const raw of m[2]!) {
    const ch = raw === "O" ? "0" : raw === "I" || raw === "L" ? "1" : raw;
    const v = ALPHA.indexOf(ch);
    if (v < 0) return null;
    n = n * 32 + v;
  }
  if (n > 0xffffffff) return null;
  return { version: Number(m[1]), seed: n >>> 0 };
}
