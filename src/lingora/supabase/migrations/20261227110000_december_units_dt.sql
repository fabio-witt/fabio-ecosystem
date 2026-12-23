-- B1 units (december-2026-dt.ts).
insert into private.learn_entries (id, course_id)
values ('tw16', 'tw'), ('tw17', 'tw'), ('tw18', 'tw'), ('tw19', 'tw'), ('tw20', 'tw'), ('tw-exam-B1', 'tw'), ('bm16', 'bm'), ('bm17', 'bm'), ('bm18', 'bm'), ('bm19', 'bm'), ('bm20', 'bm'), ('bm-exam-B1', 'bm'), ('ay16', 'ay'), ('ay17', 'ay'), ('ay18', 'ay'), ('ay19', 'ay'), ('ay20', 'ay'), ('ay-exam-B1', 'ay')
on conflict (id) do nothing;
