-- New courses: Twi, Tok Pisin, Fijian (src/features/learn/content/december-2026-y.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Twi', '🇬🇭', 'tw'), ('Tok Pisin', '🇵🇬', 'tpi'), ('Fijian', '🇫🇯', 'fj')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('tw-start0', 'tw'), ('tw1', 'tw'), ('tw2', 'tw'), ('tw3', 'tw'), ('tw4', 'tw'), ('tw5', 'tw'), ('tw6', 'tw'), ('tw7', 'tw'), ('tw8', 'tw'), ('tw9', 'tw'), ('tw10', 'tw'), ('tw-exam-A1', 'tw'), ('tpi-start0', 'tpi'), ('tpi1', 'tpi'), ('tpi2', 'tpi'), ('tpi3', 'tpi'), ('tpi4', 'tpi'), ('tpi5', 'tpi'), ('tpi6', 'tpi'), ('tpi7', 'tpi'), ('tpi8', 'tpi'), ('tpi9', 'tpi'), ('tpi10', 'tpi'), ('tpi-exam-A1', 'tpi'), ('fj-start0', 'fj'), ('fj1', 'fj'), ('fj2', 'fj'), ('fj3', 'fj'), ('fj4', 'fj'), ('fj5', 'fj'), ('fj6', 'fj'), ('fj7', 'fj'), ('fj8', 'fj'), ('fj9', 'fj'), ('fj10', 'fj'), ('fj-exam-A1', 'fj')
on conflict (id) do nothing;
