-- New courses: Kurdish (Sorani), Pashto, Uyghur (src/features/learn/content/december-2026-an.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Kurdish (Sorani)', '', 'ckb'), ('Pashto', '', 'ps'), ('Uyghur', '', 'ug')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ckb-start0', 'ckb'), ('ckb1', 'ckb'), ('ckb2', 'ckb'), ('ckb3', 'ckb'), ('ckb4', 'ckb'), ('ckb5', 'ckb'), ('ckb6', 'ckb'), ('ckb7', 'ckb'), ('ckb8', 'ckb'), ('ckb9', 'ckb'), ('ckb10', 'ckb'), ('ckb-exam-A1', 'ckb'), ('ps-start0', 'ps'), ('ps1', 'ps'), ('ps2', 'ps'), ('ps3', 'ps'), ('ps4', 'ps'), ('ps5', 'ps'), ('ps6', 'ps'), ('ps7', 'ps'), ('ps8', 'ps'), ('ps9', 'ps'), ('ps10', 'ps'), ('ps-exam-A1', 'ps'), ('ug-start0', 'ug'), ('ug1', 'ug'), ('ug2', 'ug'), ('ug3', 'ug'), ('ug4', 'ug'), ('ug5', 'ug'), ('ug6', 'ug'), ('ug7', 'ug'), ('ug8', 'ug'), ('ug9', 'ug'), ('ug10', 'ug'), ('ug-exam-A1', 'ug')
on conflict (id) do nothing;
