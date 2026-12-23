-- A2 units (december-2026-cm.ts).
insert into private.learn_entries (id, course_id)
values ('tt11', 'tt'), ('tt12', 'tt'), ('tt13', 'tt'), ('tt14', 'tt'), ('tt15', 'tt'), ('tt-exam-A2', 'tt'), ('ba11', 'ba'), ('ba12', 'ba'), ('ba13', 'ba'), ('ba14', 'ba'), ('ba15', 'ba'), ('ba-exam-A2', 'ba'), ('tk11', 'tk'), ('tk12', 'tk'), ('tk13', 'tk'), ('tk14', 'tk'), ('tk15', 'tk'), ('tk-exam-A2', 'tk')
on conflict (id) do nothing;
