-- A2 units (december-2026-cf.ts).
insert into private.learn_entries (id, course_id)
values ('om11', 'om'), ('om12', 'om'), ('om13', 'om'), ('om14', 'om'), ('om15', 'om'), ('om-exam-A2', 'om'), ('wo11', 'wo'), ('wo12', 'wo'), ('wo13', 'wo'), ('wo14', 'wo'), ('wo15', 'wo'), ('wo-exam-A2', 'wo'), ('ee11', 'ee'), ('ee12', 'ee'), ('ee13', 'ee'), ('ee14', 'ee'), ('ee15', 'ee'), ('ee-exam-A2', 'ee')
on conflict (id) do nothing;
