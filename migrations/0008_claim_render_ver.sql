-- CHUNK 14: render (猪 demo build) version each claim was archived under, so an archived civ is
-- always re-rendered with its own build and never silently changes when his demo is updated.
-- Every claim that exists before this migration was created under release-pc28.
alter table claims add column if not exists render_ver text not null default 'pc28';
