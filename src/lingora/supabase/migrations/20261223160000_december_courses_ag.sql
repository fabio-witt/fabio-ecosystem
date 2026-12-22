-- New courses: Gujarati, Telugu, Kannada (src/features/learn/content/december-2026-ag.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Gujarati', '🇮🇳', 'gu'), ('Telugu', '🇮🇳', 'te'), ('Kannada', '🇮🇳', 'kn')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('gu-start0', 'gu'), ('gu1', 'gu'), ('gu2', 'gu'), ('gu3', 'gu'), ('gu4', 'gu'), ('gu5', 'gu'), ('gu6', 'gu'), ('gu7', 'gu'), ('gu8', 'gu'), ('gu9', 'gu'), ('gu10', 'gu'), ('gu-exam-A1', 'gu'), ('te-start0', 'te'), ('te1', 'te'), ('te2', 'te'), ('te3', 'te'), ('te4', 'te'), ('te5', 'te'), ('te6', 'te'), ('te7', 'te'), ('te8', 'te'), ('te9', 'te'), ('te10', 'te'), ('te-exam-A1', 'te'), ('kn-start0', 'kn'), ('kn1', 'kn'), ('kn2', 'kn'), ('kn3', 'kn'), ('kn4', 'kn'), ('kn5', 'kn'), ('kn6', 'kn'), ('kn7', 'kn'), ('kn8', 'kn'), ('kn9', 'kn'), ('kn10', 'kn'), ('kn-exam-A1', 'kn')
on conflict (id) do nothing;
