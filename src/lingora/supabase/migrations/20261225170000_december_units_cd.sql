-- A2 units (december-2026-cd.ts).
insert into private.learn_entries (id, course_id)
values ('sn11', 'sn'), ('sn12', 'sn'), ('sn13', 'sn'), ('sn14', 'sn'), ('sn15', 'sn'), ('sn-exam-A2', 'sn'), ('ny11', 'ny'), ('ny12', 'ny'), ('ny13', 'ny'), ('ny14', 'ny'), ('ny15', 'ny'), ('ny-exam-A2', 'ny'), ('lg11', 'lg'), ('lg12', 'lg'), ('lg13', 'lg'), ('lg14', 'lg'), ('lg15', 'lg'), ('lg-exam-A2', 'lg')
on conflict (id) do nothing;
