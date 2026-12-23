-- B1 units (december-2026-de.ts).
insert into private.learn_entries (id, course_id)
values ('om16', 'om'), ('om17', 'om'), ('om18', 'om'), ('om19', 'om'), ('om20', 'om'), ('om-exam-B1', 'om'), ('wo16', 'wo'), ('wo17', 'wo'), ('wo18', 'wo'), ('wo19', 'wo'), ('wo20', 'wo'), ('wo-exam-B1', 'wo'), ('ee16', 'ee'), ('ee17', 'ee'), ('ee18', 'ee'), ('ee19', 'ee'), ('ee20', 'ee'), ('ee-exam-B1', 'ee')
on conflict (id) do nothing;
