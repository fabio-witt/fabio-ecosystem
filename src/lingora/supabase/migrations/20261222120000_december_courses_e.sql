-- New courses: Hebrew, Hindi, Estonian (src/features/learn/content/december-2026-e.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Hebrew', '🇮🇱', 'he'), ('Hindi', '🇮🇳', 'hi'), ('Estonian', '🇪🇪', 'et')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('he-start0', 'he'), ('he1', 'he'), ('he2', 'he'), ('he3', 'he'), ('he4', 'he'), ('he5', 'he'), ('he6', 'he'), ('he7', 'he'), ('he8', 'he'), ('he9', 'he'), ('he10', 'he'), ('he-exam-A1', 'he'), ('hi-start0', 'hi'), ('hi1', 'hi'), ('hi2', 'hi'), ('hi3', 'hi'), ('hi4', 'hi'), ('hi5', 'hi'), ('hi6', 'hi'), ('hi7', 'hi'), ('hi8', 'hi'), ('hi9', 'hi'), ('hi10', 'hi'), ('hi-exam-A1', 'hi'), ('et-start0', 'et'), ('et1', 'et'), ('et2', 'et'), ('et3', 'et'), ('et4', 'et'), ('et5', 'et'), ('et6', 'et'), ('et7', 'et'), ('et8', 'et'), ('et9', 'et'), ('et10', 'et'), ('et-exam-A1', 'et')
on conflict (id) do nothing;
