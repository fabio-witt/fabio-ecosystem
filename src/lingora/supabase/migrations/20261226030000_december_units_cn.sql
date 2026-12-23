-- A2 units (december-2026-cn.ts).
insert into private.learn_entries (id, course_id)
values ('crh11', 'crh'), ('crh12', 'crh'), ('crh13', 'crh'), ('crh14', 'crh'), ('crh15', 'crh'), ('crh-exam-A2', 'crh'), ('ug11', 'ug'), ('ug12', 'ug'), ('ug13', 'ug'), ('ug14', 'ug'), ('ug15', 'ug'), ('ug-exam-A2', 'ug'), ('fo11', 'fo'), ('fo12', 'fo'), ('fo13', 'fo'), ('fo14', 'fo'), ('fo15', 'fo'), ('fo-exam-A2', 'fo')
on conflict (id) do nothing;
