-- A2 units (december-2026-cc.ts).
insert into private.learn_entries (id, course_id)
values ('st11', 'st'), ('st12', 'st'), ('st13', 'st'), ('st14', 'st'), ('st15', 'st'), ('st-exam-A2', 'st'), ('tn11', 'tn'), ('tn12', 'tn'), ('tn13', 'tn'), ('tn14', 'tn'), ('tn15', 'tn'), ('tn-exam-A2', 'tn'), ('nso11', 'nso'), ('nso12', 'nso'), ('nso13', 'nso'), ('nso14', 'nso'), ('nso15', 'nso'), ('nso-exam-A2', 'nso')
on conflict (id) do nothing;
