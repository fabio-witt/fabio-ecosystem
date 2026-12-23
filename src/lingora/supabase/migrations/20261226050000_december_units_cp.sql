-- A2 units (december-2026-cp.ts).
insert into private.learn_entries (id, course_id)
values ('ty11', 'ty'), ('ty12', 'ty'), ('ty13', 'ty'), ('ty14', 'ty'), ('ty15', 'ty'), ('ty-exam-A2', 'ty'), ('cha11', 'cha'), ('cha12', 'cha'), ('cha13', 'cha'), ('cha14', 'cha'), ('cha15', 'cha'), ('cha-exam-A2', 'cha'), ('tet11', 'tet'), ('tet12', 'tet'), ('tet13', 'tet'), ('tet14', 'tet'), ('tet15', 'tet'), ('tet-exam-A2', 'tet')
on conflict (id) do nothing;
