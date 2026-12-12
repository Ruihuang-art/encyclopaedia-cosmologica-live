alter table archives add column if not exists author text not null default '';
alter table archives add column if not exists message text not null default '';

update archives
set author = title,
    message = blurb,
    title = code
where author = '' and title is not null and title <> code;
