-- A2 units (december-2026-ce.ts).
insert into private.learn_entries (id, course_id)
values ('rn11', 'rn'), ('rn12', 'rn'), ('rn13', 'rn'), ('rn14', 'rn'), ('rn15', 'rn'), ('rn-exam-A2', 'rn'), ('ss11', 'ss'), ('ss12', 'ss'), ('ss13', 'ss'), ('ss14', 'ss'), ('ss15', 'ss'), ('ss-exam-A2', 'ss'), ('ts11', 'ts'), ('ts12', 'ts'), ('ts13', 'ts'), ('ts14', 'ts'), ('ts15', 'ts'), ('ts-exam-A2', 'ts')
on conflict (id) do nothing;
