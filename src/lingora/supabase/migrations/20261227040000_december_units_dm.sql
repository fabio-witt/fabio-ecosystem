-- B1 units (december-2026-dm.ts).
insert into private.learn_entries (id, course_id)
values ('crh16', 'crh'), ('crh17', 'crh'), ('crh18', 'crh'), ('crh19', 'crh'), ('crh20', 'crh'), ('crh-exam-B1', 'crh'), ('ug16', 'ug'), ('ug17', 'ug'), ('ug18', 'ug'), ('ug19', 'ug'), ('ug20', 'ug'), ('ug-exam-B1', 'ug'), ('fo16', 'fo'), ('fo17', 'fo'), ('fo18', 'fo'), ('fo19', 'fo'), ('fo20', 'fo'), ('fo-exam-B1', 'fo')
on conflict (id) do nothing;
