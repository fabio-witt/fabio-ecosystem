-- A2 units (december-2026-cs.ts).
insert into private.learn_entries (id, course_id)
values ('ku11', 'ku'), ('ku12', 'ku'), ('ku13', 'ku'), ('ku14', 'ku'), ('ku15', 'ku'), ('ku-exam-A2', 'ku'), ('ckb11', 'ckb'), ('ckb12', 'ckb'), ('ckb13', 'ckb'), ('ckb14', 'ckb'), ('ckb15', 'ckb'), ('ckb-exam-A2', 'ckb'), ('ps11', 'ps'), ('ps12', 'ps'), ('ps13', 'ps'), ('ps14', 'ps'), ('ps15', 'ps'), ('ps-exam-A2', 'ps')
on conflict (id) do nothing;
