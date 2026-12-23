-- B1 units (december-2026-dc.ts).
insert into private.learn_entries (id, course_id)
values ('sn16', 'sn'), ('sn17', 'sn'), ('sn18', 'sn'), ('sn19', 'sn'), ('sn20', 'sn'), ('sn-exam-B1', 'sn'), ('ny16', 'ny'), ('ny17', 'ny'), ('ny18', 'ny'), ('ny19', 'ny'), ('ny20', 'ny'), ('ny-exam-B1', 'ny'), ('lg16', 'lg'), ('lg17', 'lg'), ('lg18', 'lg'), ('lg19', 'lg'), ('lg20', 'lg'), ('lg-exam-B1', 'lg')
on conflict (id) do nothing;
