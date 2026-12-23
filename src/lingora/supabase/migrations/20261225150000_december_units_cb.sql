-- A2 units (december-2026-cb.ts).
insert into private.learn_entries (id, course_id)
values ('km11', 'km'), ('km12', 'km'), ('km13', 'km'), ('km14', 'km'), ('km15', 'km'), ('km-exam-A2', 'km'), ('my11', 'my'), ('my12', 'my'), ('my13', 'my'), ('my14', 'my'), ('my15', 'my'), ('my-exam-A2', 'my'), ('si11', 'si'), ('si12', 'si'), ('si13', 'si'), ('si14', 'si'), ('si15', 'si'), ('si-exam-A2', 'si')
on conflict (id) do nothing;
