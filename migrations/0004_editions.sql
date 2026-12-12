alter table archives add column if not exists source text not null default 'manual';
alter table archives add column if not exists external_id text not null default '';
alter table archives add column if not exists prompt text not null default '';

create unique index if not exists archives_source_ext
  on archives (source, external_id)
  where external_id <> '';

create table if not exists show_clock (
  id int primary key,
  show_t double precision not null default 0,
  playing boolean not null default true,
  written_at timestamptz not null default now()
);

insert into show_clock (id, show_t, playing)
values (1, 0, true)
on conflict (id) do nothing;
