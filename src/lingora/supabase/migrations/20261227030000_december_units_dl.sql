-- B1 units (december-2026-dl.ts).
insert into private.learn_entries (id, course_id)
values ('tt16', 'tt'), ('tt17', 'tt'), ('tt18', 'tt'), ('tt19', 'tt'), ('tt20', 'tt'), ('tt-exam-B1', 'tt'), ('ba16', 'ba'), ('ba17', 'ba'), ('ba18', 'ba'), ('ba19', 'ba'), ('ba20', 'ba'), ('ba-exam-B1', 'ba'), ('tk16', 'tk'), ('tk17', 'tk'), ('tk18', 'tk'), ('tk19', 'tk'), ('tk20', 'tk'), ('tk-exam-B1', 'tk')
on conflict (id) do nothing;
