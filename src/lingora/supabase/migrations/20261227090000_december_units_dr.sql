-- B1 units (december-2026-dr.ts).
insert into private.learn_entries (id, course_id)
values ('ty16', 'ty'), ('ty17', 'ty'), ('ty18', 'ty'), ('ty19', 'ty'), ('ty20', 'ty'), ('ty-exam-B1', 'ty'), ('cha16', 'cha'), ('cha17', 'cha'), ('cha18', 'cha'), ('cha19', 'cha'), ('cha20', 'cha'), ('cha-exam-B1', 'cha'), ('tet16', 'tet'), ('tet17', 'tet'), ('tet18', 'tet'), ('tet19', 'tet'), ('tet20', 'tet'), ('tet-exam-B1', 'tet')
on conflict (id) do nothing;
