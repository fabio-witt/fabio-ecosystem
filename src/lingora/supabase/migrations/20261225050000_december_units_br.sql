-- B1 units (december-2026-br.ts).
insert into private.learn_entries (id, course_id)
values ('eo16', 'eo'), ('eo17', 'eo'), ('eo18', 'eo'), ('eo19', 'eo'), ('eo20', 'eo'), ('eo-exam-B1', 'eo'), ('lb16', 'lb'), ('lb17', 'lb'), ('lb18', 'lb'), ('lb19', 'lb'), ('lb20', 'lb'), ('lb-exam-B1', 'lb'), ('gl16', 'gl'), ('gl17', 'gl'), ('gl18', 'gl'), ('gl19', 'gl'), ('gl20', 'gl'), ('gl-exam-B1', 'gl')
on conflict (id) do nothing;
