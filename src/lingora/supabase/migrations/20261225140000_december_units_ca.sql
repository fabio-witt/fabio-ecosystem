-- A2 units (december-2026-ca.ts).
insert into private.learn_entries (id, course_id)
values ('rw11', 'rw'), ('rw12', 'rw'), ('rw13', 'rw'), ('rw14', 'rw'), ('rw15', 'rw'), ('rw-exam-A2', 'rw'), ('ln11', 'ln'), ('ln12', 'ln'), ('ln13', 'ln'), ('ln14', 'ln'), ('ln15', 'ln'), ('ln-exam-A2', 'ln'), ('ml11', 'ml'), ('ml12', 'ml'), ('ml13', 'ml'), ('ml14', 'ml'), ('ml15', 'ml'), ('ml-exam-A2', 'ml')
on conflict (id) do nothing;
