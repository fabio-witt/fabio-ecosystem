-- B1 units (december-2026-dn.ts).
insert into private.learn_entries (id, course_id)
values ('ku16', 'ku'), ('ku17', 'ku'), ('ku18', 'ku'), ('ku19', 'ku'), ('ku20', 'ku'), ('ku-exam-B1', 'ku'), ('ckb16', 'ckb'), ('ckb17', 'ckb'), ('ckb18', 'ckb'), ('ckb19', 'ckb'), ('ckb20', 'ckb'), ('ckb-exam-B1', 'ckb'), ('ps16', 'ps'), ('ps17', 'ps'), ('ps18', 'ps'), ('ps19', 'ps'), ('ps20', 'ps'), ('ps-exam-B1', 'ps')
on conflict (id) do nothing;
