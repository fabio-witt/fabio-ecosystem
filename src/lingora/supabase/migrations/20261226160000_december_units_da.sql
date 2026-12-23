-- B1 units (december-2026-da.ts).
insert into private.learn_entries (id, course_id)
values ('si16', 'si'), ('si17', 'si'), ('si18', 'si'), ('si19', 'si'), ('si20', 'si'), ('si-exam-B1', 'si'), ('or16', 'or'), ('or17', 'or'), ('or18', 'or'), ('or19', 'or'), ('or20', 'or'), ('or-exam-B1', 'or'), ('as16', 'as'), ('as17', 'as'), ('as18', 'as'), ('as19', 'as'), ('as20', 'as'), ('as-exam-B1', 'as')
on conflict (id) do nothing;
