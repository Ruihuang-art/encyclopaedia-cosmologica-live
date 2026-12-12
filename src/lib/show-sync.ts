import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { SHOW_DURATION } from "@/lib/show";

export const pushShowClock = createServerFn({ method: "POST" })
  .validator(z.object({ t: z.number(), playing: z.boolean() }))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const t = Math.max(0, Math.min(SHOW_DURATION, data.t));
    await sql`
      insert into show_clock (id, show_t, playing, written_at)
      values (1, ${t}, ${data.playing}, now())
      on conflict (id) do update
      set show_t = ${t}, playing = ${data.playing}, written_at = now()
    `;
    return { ok: true as const };
  });

export const pullShowClock = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{ show_t: number; playing: boolean; lag_ms: number }>`
    select show_t, playing,
           extract(epoch from (now() - written_at)) * 1000 as lag_ms
    from show_clock
    where id = 1
  `;
  const row = rows[0];
  if (!row) return { t: 0, playing: false, lag_ms: 99_000, live: false };
  return {
    t: Number(row.show_t),
    playing: Boolean(row.playing),
    lag_ms: Number(row.lag_ms),
    live: Number(row.lag_ms) < 4000,
  };
});
