import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { decodeCode, encodeCode } from "@/lib/civgen/v2/code";
import { pickFreeSlot, SLOT_COUNT } from "@/lib/civgen/v2/slots";

/** civgen v2 (= 猪's own generate flow) is the only generator in the product path. */
const CIVGEN_VERSION = 2;
/** 猪 demo build new claims are archived under (see pigDemo.ts RENDER_VER; old rows = 'pc28'). */
const RENDER_VER = "pc29q";

/** What a claim row is: nothing else is stored — the civ itself is derived from `seed`. */
export type Claim = {
  code: string;
  genVersion: number;
  /** demo build the civ was archived under ("pc28" | "pc29q"); the viewer loads that build */
  renderVer: string;
  seed: number;
  slot: number;
  nickname: string;
  createdAt: string;
};

type Row = {
  code: string;
  gen_version: number;
  render_ver?: string | null;
  seed: number;
  slot: number;
  nickname: string;
  created_at: string | Date;
};

const toClaim = (r: Row): Claim => ({
  code: r.code,
  genVersion: Number(r.gen_version),
  renderVer: r.render_ver || "pc28",
  seed: Number(r.seed) >>> 0,
  slot: Number(r.slot),
  nickname: r.nickname ?? "",
  createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
});

const Seed = z.number().int().min(0).max(0xffffffff);
const Nickname = z
  .string()
  .trim()
  .max(12)
  .refine((s) => !/@|https?:|www\.|\.com/i.test(s), "invalid")
  .optional();

/** A listed claim (the map draws every discovered civ with one uniform marker). */
export type ClaimListItem = Claim;

/** All live claims (map + carousel). Tiny rows; the client derives the rest. */
export const listClaims = createServerFn({ method: "GET" }).handler(
  async (): Promise<ClaimListItem[]> => {
    const sql = await getSql();
    const rows = await sql<Row>`
    select code, gen_version, render_ver, seed, slot, nickname, created_at
    from claims where status = 'live' and gen_version = ${CIVGEN_VERSION} order by created_at asc limit ${SLOT_COUNT}`;
    return rows.map(toClaim);
  },
);

export const getClaimByCode = createServerFn({ method: "GET" })
  .validator((d: { code: string }) => z.object({ code: z.string().max(24) }).parse(d))
  .handler(async ({ data }): Promise<Claim | null> => {
    const dec = decodeCode(data.code);
    if (!dec) return null;
    const sql = await getSql();
    const rows = await sql<Row>`
      select code, gen_version, render_ver, seed, slot, nickname, created_at from claims
      where gen_version = ${CIVGEN_VERSION} and seed = ${dec.seed} and status = 'live' limit 1`;
    return rows[0] ? toClaim(rows[0]) : null;
  });

export type ClaimResult = { ok: true; claim: Claim } | { ok: false; reason: "taken" | "full" };

/**
 * Record a discovery: unique per (gen_version, seed) and per map slot. The slot
 * is independent of the civ: the one the visitor was shown (drawn client-side
 * from a separate random stream) if still free, else another random free slot.
 */
export const claimSeed = createServerFn({ method: "POST" })
  .validator((d: { seed: number; slot?: number; nickname?: string }) =>
    z
      .object({
        seed: Seed,
        slot: z
          .number()
          .int()
          .min(0)
          .max(SLOT_COUNT - 1)
          .optional(),
        nickname: Nickname,
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<ClaimResult> => {
    const sql = await getSql();
    const seed = data.seed >>> 0;
    const code = encodeCode(seed, CIVGEN_VERSION);
    for (let attempt = 0; attempt < 4; attempt++) {
      const dup = await sql<{ n: number }>`
        select count(*)::int as n from claims where gen_version = ${CIVGEN_VERSION} and seed = ${seed}`;
      if (dup[0]?.n) return { ok: false, reason: "taken" };
      const taken = new Set(
        (await sql<{ slot: number }>`select slot from claims`).map((r) => Number(r.slot)),
      );
      const slot = data.slot != null && !taken.has(data.slot) ? data.slot : pickFreeSlot(taken);
      if (slot == null) return { ok: false, reason: "full" };
      const rows = await sql<Row>`
        insert into claims (code, gen_version, render_ver, seed, slot, nickname)
        values (${code}, ${CIVGEN_VERSION}, ${RENDER_VER}, ${seed}, ${slot}, ${data.nickname ?? ""})
        on conflict do nothing
        returning code, gen_version, render_ver, seed, slot, nickname, created_at`;
      if (rows[0]) return { ok: true, claim: toClaim(rows[0]) };
      // lost a race on slot or seed — loop re-checks
    }
    return { ok: false, reason: "taken" };
  });

/**
 * Signature step after 建立档案: the claim is already saved (anonymous); this sets the
 * discoverer nickname once — only on a still-anonymous claim, within SIGN_WINDOW_MIN of creation.
 */
const SIGN_WINDOW_MIN = 15;
export const signClaim = createServerFn({ method: "POST" })
  .validator((d: { code: string; nickname: string }) =>
    z
      .object({
        code: z.string().regex(/^CV2-[0-9A-Z]{7}$/),
        nickname: z
          .string()
          .trim()
          .min(1)
          .max(12)
          .refine((s) => !/@|https?:|www\.|\.com/i.test(s), "invalid"),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<{ ok: true; claim: Claim } | { ok: false }> => {
    const sql = await getSql();
    const rows = await sql<Row>`
      update claims set nickname = ${data.nickname}
      where code = ${data.code} and gen_version = ${CIVGEN_VERSION} and nickname = ''
        and created_at > now() - make_interval(mins => ${SIGN_WINDOW_MIN})
      returning code, gen_version, render_ver, seed, slot, nickname, created_at`;
    return rows[0] ? { ok: true, claim: toClaim(rows[0]) } : { ok: false };
  });
