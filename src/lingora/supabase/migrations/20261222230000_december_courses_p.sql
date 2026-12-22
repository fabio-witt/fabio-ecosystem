-- New courses: Tajik, Nepali, Yoruba (src/features/learn/content/december-2026-p.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Tajik', '🇹🇯', 'tg'), ('Nepali', '🇳🇵', 'ne'), ('Yoruba', '🇳🇬', 'yo')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('tg-start0', 'tg'), ('tg1', 'tg'), ('tg2', 'tg'), ('tg3', 'tg'), ('tg4', 'tg'), ('tg5', 'tg'), ('tg6', 'tg'), ('tg7', 'tg'), ('tg8', 'tg'), ('tg9', 'tg'), ('tg10', 'tg'), ('tg-exam-A1', 'tg'), ('ne-start0', 'ne'), ('ne1', 'ne'), ('ne2', 'ne'), ('ne3', 'ne'), ('ne4', 'ne'), ('ne5', 'ne'), ('ne6', 'ne'), ('ne7', 'ne'), ('ne8', 'ne'), ('ne9', 'ne'), ('ne10', 'ne'), ('ne-exam-A1', 'ne'), ('yo-start0', 'yo'), ('yo1', 'yo'), ('yo2', 'yo'), ('yo3', 'yo'), ('yo4', 'yo'), ('yo5', 'yo'), ('yo6', 'yo'), ('yo7', 'yo'), ('yo8', 'yo'), ('yo9', 'yo'), ('yo10', 'yo'), ('yo-exam-A1', 'yo')
on conflict (id) do nothing;
