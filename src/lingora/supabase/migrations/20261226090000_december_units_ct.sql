-- A2 units (december-2026-ct.ts).
insert into private.learn_entries (id, course_id)
values ('or11', 'or'), ('or12', 'or'), ('or13', 'or'), ('or14', 'or'), ('or15', 'or'), ('or-exam-A2', 'or'), ('as11', 'as'), ('as12', 'as'), ('as13', 'as'), ('as14', 'as'), ('as15', 'as'), ('as-exam-A2', 'as'), ('lo11', 'lo'), ('lo12', 'lo'), ('lo13', 'lo'), ('lo14', 'lo'), ('lo15', 'lo'), ('lo-exam-A2', 'lo')
on conflict (id) do nothing;
