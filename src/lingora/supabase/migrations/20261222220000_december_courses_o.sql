-- New courses: Mongolian, Amharic, Kyrgyz (src/features/learn/content/december-2026-o.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Mongolian', '🇲🇳', 'mn'), ('Amharic', '🇪🇹', 'am'), ('Kyrgyz', '🇰🇬', 'ky')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('mn-start0', 'mn'), ('mn1', 'mn'), ('mn2', 'mn'), ('mn3', 'mn'), ('mn4', 'mn'), ('mn5', 'mn'), ('mn6', 'mn'), ('mn7', 'mn'), ('mn8', 'mn'), ('mn9', 'mn'), ('mn10', 'mn'), ('mn-exam-A1', 'mn'), ('am-start0', 'am'), ('am1', 'am'), ('am2', 'am'), ('am3', 'am'), ('am4', 'am'), ('am5', 'am'), ('am6', 'am'), ('am7', 'am'), ('am8', 'am'), ('am9', 'am'), ('am10', 'am'), ('am-exam-A1', 'am'), ('ky-start0', 'ky'), ('ky1', 'ky'), ('ky2', 'ky'), ('ky3', 'ky'), ('ky4', 'ky'), ('ky5', 'ky'), ('ky6', 'ky'), ('ky7', 'ky'), ('ky8', 'ky'), ('ky9', 'ky'), ('ky10', 'ky'), ('ky-exam-A1', 'ky')
on conflict (id) do nothing;
