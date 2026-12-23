-- A2 units (december-2026-cr.ts).
insert into private.learn_entries (id, course_id)
values ('tw11', 'tw'), ('tw12', 'tw'), ('tw13', 'tw'), ('tw14', 'tw'), ('tw15', 'tw'), ('tw-exam-A2', 'tw'), ('bm11', 'bm'), ('bm12', 'bm'), ('bm13', 'bm'), ('bm14', 'bm'), ('bm15', 'bm'), ('bm-exam-A2', 'bm'), ('ay11', 'ay'), ('ay12', 'ay'), ('ay13', 'ay'), ('ay14', 'ay'), ('ay15', 'ay'), ('ay-exam-A2', 'ay')
on conflict (id) do nothing;
