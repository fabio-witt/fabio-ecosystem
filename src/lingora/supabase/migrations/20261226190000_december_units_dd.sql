-- B1 units (december-2026-dd.ts).
insert into private.learn_entries (id, course_id)
values ('rn16', 'rn'), ('rn17', 'rn'), ('rn18', 'rn'), ('rn19', 'rn'), ('rn20', 'rn'), ('rn-exam-B1', 'rn'), ('ss16', 'ss'), ('ss17', 'ss'), ('ss18', 'ss'), ('ss19', 'ss'), ('ss20', 'ss'), ('ss-exam-B1', 'ss'), ('ts16', 'ts'), ('ts17', 'ts'), ('ts18', 'ts'), ('ts19', 'ts'), ('ts20', 'ts'), ('ts-exam-B1', 'ts')
on conflict (id) do nothing;
