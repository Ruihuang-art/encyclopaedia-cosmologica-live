import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { computeGolden, GOLDEN_PATH } from "./civgen-golden.mjs";
import { loadCivgen } from "./civgen-bundle.mjs";

test("civgen v2 output matches frozen golden fingerprints", async () => {
  const want = JSON.parse(fs.readFileSync(GOLDEN_PATH, "utf8"));
  const got = await computeGolden();
  assert.deepEqual(got, want);
});

test("deep-link code round-trips the seed", async () => {
  const C = await loadCivgen();
  for (const s of [0, 1, 777, 0x7fffffff, 0xffffffff, 3029827731]) {
    const code = C.encodeCode(s);
    assert.match(code, /^CV2-[0-9A-Z]{7}$/);
    assert.deepEqual(C.decodeCode(code), { version: 2, seed: s });
    assert.deepEqual(C.decodeCode(code.toLowerCase()), { version: 2, seed: s });
  }
  assert.equal(C.decodeCode("CV2-ZZZZZZZ"), null); // > uint32
});

test("v2 = 猪's flow: no icon kind, no seed-derived slot, no look-alike filter", async () => {
  const C = await loadCivgen();
  for (const s of [1, 777, 3029827731]) {
    const c = C.deriveCiv(s);
    assert.equal(c.version, 2);
    for (const k of ["iconKind", "preferredSlot", "family"]) assert.equal(k in c, false);
  }
  assert.equal(typeof C.nextCandidate, "undefined");
  assert.equal(typeof C.preferredSlot, "undefined");
  const taken = new Set([0, 1, 2]);
  let k = 0;
  const seq = [0, 1, 2, 3].map((v) => v / 5000);
  assert.equal(C.pickFreeSlot(taken, () => seq[k++ % seq.length]), 3);
  assert.ok(Number.isInteger(C.nextSeed(new Set())));
});
