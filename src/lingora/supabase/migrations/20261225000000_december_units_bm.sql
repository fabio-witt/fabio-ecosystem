-- B1 units (december-2026-bm.ts).
insert into private.learn_entries (id, course_id)
values ('sq16', 'sq'), ('sq17', 'sq'), ('sq18', 'sq'), ('sq19', 'sq'), ('sq20', 'sq'), ('sq-exam-B1', 'sq'), ('af16', 'af'), ('af17', 'af'), ('af18', 'af'), ('af19', 'af'), ('af20', 'af'), ('af-exam-B1', 'af'), ('is16', 'is'), ('is17', 'is'), ('is18', 'is'), ('is19', 'is'), ('is20', 'is'), ('is-exam-B1', 'is')
on conflict (id) do nothing;
