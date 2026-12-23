-- B1 units (december-2026-bj.ts).
insert into private.learn_entries (id, course_id)
values ('sw16', 'sw'), ('sw17', 'sw'), ('sw18', 'sw'), ('sw19', 'sw'), ('sw20', 'sw'), ('sw-exam-B1', 'sw'), ('tl16', 'tl'), ('tl17', 'tl'), ('tl18', 'tl'), ('tl19', 'tl'), ('tl20', 'tl'), ('tl-exam-B1', 'tl'), ('ms16', 'ms'), ('ms17', 'ms'), ('ms18', 'ms'), ('ms19', 'ms'), ('ms20', 'ms'), ('ms-exam-B1', 'ms')
on conflict (id) do nothing;
