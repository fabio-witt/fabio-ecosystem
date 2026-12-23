-- B1 units (december-2026-db.ts).
insert into private.learn_entries (id, course_id)
values ('st16', 'st'), ('st17', 'st'), ('st18', 'st'), ('st19', 'st'), ('st20', 'st'), ('st-exam-B1', 'st'), ('tn16', 'tn'), ('tn17', 'tn'), ('tn18', 'tn'), ('tn19', 'tn'), ('tn20', 'tn'), ('tn-exam-B1', 'tn'), ('nso16', 'nso'), ('nso17', 'nso'), ('nso18', 'nso'), ('nso19', 'nso'), ('nso20', 'nso'), ('nso-exam-B1', 'nso')
on conflict (id) do nothing;
