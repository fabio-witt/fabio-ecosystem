-- December 2026, round 48: A2 units for Esperanto, Luxembourgish, Galician (src/features/learn/content/december-2026-av.ts).
insert into private.learn_entries (id, course_id)
values ('eo11', 'eo'), ('eo12', 'eo'), ('eo13', 'eo'), ('eo14', 'eo'), ('eo15', 'eo'), ('eo-exam-A2', 'eo'), ('lb11', 'lb'), ('lb12', 'lb'), ('lb13', 'lb'), ('lb14', 'lb'), ('lb15', 'lb'), ('lb-exam-A2', 'lb'), ('gl11', 'gl'), ('gl12', 'gl'), ('gl13', 'gl'), ('gl14', 'gl'), ('gl15', 'gl'), ('gl-exam-A2', 'gl')
on conflict (id) do nothing;
