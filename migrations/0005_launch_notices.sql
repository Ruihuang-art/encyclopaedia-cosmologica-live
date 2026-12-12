create table if not exists launch_notices (
  id           text primary key,
  archive_code text not null,
  email        text not null,
  created_at   timestamptz not null default now()
);

create index if not exists launch_notices_code_idx on launch_notices (archive_code);
