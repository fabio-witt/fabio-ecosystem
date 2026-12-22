-- New courses: Marathi, Punjabi, Tamil (src/features/learn/content/december-2026-af.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Marathi', '🇮🇳', 'mr'), ('Punjabi', '🇮🇳', 'pa'), ('Tamil', '🇮🇳', 'ta')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('mr-start0', 'mr'), ('mr1', 'mr'), ('mr2', 'mr'), ('mr3', 'mr'), ('mr4', 'mr'), ('mr5', 'mr'), ('mr6', 'mr'), ('mr7', 'mr'), ('mr8', 'mr'), ('mr9', 'mr'), ('mr10', 'mr'), ('mr-exam-A1', 'mr'), ('pa-start0', 'pa'), ('pa1', 'pa'), ('pa2', 'pa'), ('pa3', 'pa'), ('pa4', 'pa'), ('pa5', 'pa'), ('pa6', 'pa'), ('pa7', 'pa'), ('pa8', 'pa'), ('pa9', 'pa'), ('pa10', 'pa'), ('pa-exam-A1', 'pa'), ('ta-start0', 'ta'), ('ta1', 'ta'), ('ta2', 'ta'), ('ta3', 'ta'), ('ta4', 'ta'), ('ta5', 'ta'), ('ta6', 'ta'), ('ta7', 'ta'), ('ta8', 'ta'), ('ta9', 'ta'), ('ta10', 'ta'), ('ta-exam-A1', 'ta')
on conflict (id) do nothing;
