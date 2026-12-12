-- Studio redesign (studio-claim): visitors generate + claim an alien civilization.
-- Per claim we store ONLY the generator version, seed, map slot, optional
-- nickname, time and status; everything else is derived from the seed by
-- src/lib/civgen/v<gen_version>.
create table if not exists claims (
  code        text primary key,                 -- CV1-XXXXXXX (reversible from seed)
  gen_version smallint not null,
  seed        bigint   not null check (seed >= 0 and seed <= 4294967295),
  slot        integer  not null check (slot >= 0),
  nickname    text     not null default '',
  status      text     not null default 'live', -- live | hidden
  created_at  timestamptz not null default now(),
  unique (gen_version, seed),
  unique (slot)
);
create index if not exists claims_created_idx on claims (created_at desc);

-- The old 寄语 (messages) system is retired: drop its data and tables.
drop table if exists launch_notices;
drop table if exists archives;
