// civgen golden fingerprints. `node scripts/civgen-golden.mjs [--v2] --write` regenerates
// src/lib/civgen/v<n>/golden.json (ONLY when deliberately creating that version's freeze).
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadCivgen } from "./civgen-bundle.mjs";

export const GOLDEN_SEEDS = [1, 777, 778, 20261006, 1422602126, 3029827731, 4095591191, 0xdeadbeef];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const goldenPath = (v = 2) => path.join(root, `src/lib/civgen/v${v}/golden.json`);
export const GOLDEN_PATH = goldenPath(2);

function geoHash(r) {
  const h = createHash("sha1");
  let verts = 0;
  for (const g of [...r.baseGeos, ...r.partGeos]) {
    for (const name of ["position", "normal"]) {
      const a = g.attributes[name]?.array;
      if (!a) continue;
      const q = new Int32Array(a.length);
      for (let i = 0; i < a.length; i++) q[i] = Math.round(a[i] * 1e4);
      h.update(Buffer.from(q.buffer));
      if (name === "position") verts += a.length / 3;
    }
    if (g.index) h.update(Buffer.from(new Uint32Array(g.index.array).buffer));
  }
  for (const inst of r.instances || []) h.update(JSON.stringify(inst, (k, v) => (typeof v === "number" ? Math.round(v * 1e4) : v)));
  return { geo: h.digest("hex").slice(0, 16), verts };
}

export async function computeGolden(version = 2) {
  const C = await loadCivgen(version);
  const slotsHash = createHash("sha1")
    .update(C.catalogSlots().map((p) => p.map((v) => Math.round(v * 1e4)).join(",")).join(";"))
    .digest("hex")
    .slice(0, 16);
  const seeds = {};
  for (const seed of GOLDEN_SEEDS) {
    const civ = C.deriveCiv(seed);
    const r = C.assemble({ seed, perf: false });
    const meta = createHash("sha1").update(JSON.stringify(civ)).digest("hex").slice(0, 16);
    seeds[seed] = { code: civ.code, name: civ.name.zh, latin: civ.name.latin, gesture: civ.render.gesture, layout: civ.render.layout, descriptors: civ.descriptors, meta, ...geoHash(r) };
  }
  return { version, slots: slotsHash, seeds };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const v = 2;
  const g = await computeGolden(v);
  if (process.argv.includes("--write")) {
    fs.writeFileSync(goldenPath(v), JSON.stringify(g, null, 2) + "\n");
    console.log("wrote", goldenPath(v));
  } else console.log(JSON.stringify(g, null, 2));
}
