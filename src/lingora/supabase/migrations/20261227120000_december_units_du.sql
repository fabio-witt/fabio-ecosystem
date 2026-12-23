-- B1 units (december-2026-du.ts).
insert into private.learn_entries (id, course_id)
values ('pdt16', 'pdt'), ('pdt17', 'pdt'), ('pdt18', 'pdt'), ('pdt19', 'pdt'), ('pdt20', 'pdt'), ('pdt-exam-B1', 'pdt')
on conflict (id) do nothing;
