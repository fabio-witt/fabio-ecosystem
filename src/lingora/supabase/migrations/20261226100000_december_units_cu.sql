-- A2 units (december-2026-cu.ts).
insert into private.learn_entries (id, course_id)
values ('lad11', 'lad'), ('lad12', 'lad'), ('lad13', 'lad'), ('lad14', 'lad'), ('lad15', 'lad'), ('lad-exam-A2', 'lad'), ('pdt11', 'pdt'), ('pdt12', 'pdt'), ('pdt13', 'pdt'), ('pdt14', 'pdt'), ('pdt15', 'pdt'), ('pdt-exam-A2', 'pdt'), ('rom11', 'rom'), ('rom12', 'rom'), ('rom13', 'rom'), ('rom14', 'rom'), ('rom15', 'rom'), ('rom-exam-A2', 'rom')
on conflict (id) do nothing;
