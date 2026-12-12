create table if not exists archives (
  code       text primary key,
  title      text not null,
  ktype      text not null,
  x          double precision not null,
  y          double precision not null,
  z          double precision not null,
  gal_l      text not null,
  gal_b      text not null,
  dist       text not null,
  seed       integer not null unique,
  blurb      text not null default '',
  world      text not null,
  row_a_k    text not null,
  row_a_v    text not null,
  row_b_k    text not null,
  row_b_v    text not null,
  row_c_k    text not null,
  row_c_v    text not null,
  created_at timestamptz not null default now()
);

create index if not exists archives_created_idx on archives (created_at desc);
create index if not exists archives_title_idx on archives (title);

insert into archives (
  code, title, ktype, x, y, z, gal_l, gal_b, dist, seed, blurb, world,
  row_a_k, row_a_v, row_b_k, row_b_v, row_c_k, row_c_v
) values
  ('EG-4N2K', '镜海驿', 'II', 22.4, 8.1, -31.2, '118.4°', '+12.1°', '2.04e3 ly', 41, '潮汐锁定的玻璃海，轨道上有十二座天线花。', 'ᛗᛁᚱ.ᚺᚨᚱ.41', 'TYPE', 'II · MIRROR', 'MASS', '4.11e30 g', 'AGE', '2.90e17 s'),
  ('EG-9C7P', '尘环寺', 'I', -18.6, 14.2, 27.8, '204.7°', '−8.6°', '8.11e2 ly', 128, '环带尘埃被编成经文，每隔一公转重写一次。', 'ᛞᚢᛊ.ᛏᛖᛗ.128', 'TYPE', 'I · RING', 'MASS', '9.02e28 g', 'AGE', '1.17e17 s'),
  ('EG-2H8R', '冷铸庭', 'II', 41.2, -6.4, 12.5, '041.9°', '+33.0°', '6.48e3 ly', 256, '恒星被抽成细丝，在庭院里缓慢冷却。', 'ᚲᛟᛚ.ᚠᛟᚱ.256', 'TYPE', 'II · FORGE', 'MASS', '1.55e31 g', 'AGE', '4.02e17 s'),
  ('EG-7L3W', '蓝隙', 'III', -52.0, 21.8, -44.1, '311.2°', '−19.4°', '1.10e5 ly', 512, '星系间隙被当成国境，航道本身即是文明。', 'ᛒᛚᚢ.ᚷᚨᛈ.512', 'TYPE', 'III · RIFT', 'MASS', '—', 'AGE', '8.80e17 s'),
  ('EG-5Q1M', '余烬港', 'I', 9.8, -19.4, 16.7, '087.3°', '+4.8°', '3.31e2 ly', 777, '死去的红超巨星内部，仍有人在停泊。', 'ᛖᛗᛒ.ᛞᛟᚲ.777', 'TYPE', 'I · EMBER', 'MASS', '2.40e29 g', 'AGE', '6.14e16 s'),
  ('EG-8T6A', '织光所', 'II', -33.5, 4.2, -22.9, '166.0°', '−27.1°', '4.90e3 ly', 1024, '把星光编成可携带的织物，出口到暗侧。', 'ᚹᛖᚡ.ᛚᚢᛗ.1024', 'TYPE', 'II · LOOM', 'MASS', '7.77e30 g', 'AGE', '3.33e17 s')
on conflict (code) do nothing;
