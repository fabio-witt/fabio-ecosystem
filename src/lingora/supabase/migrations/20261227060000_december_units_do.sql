-- B1 units (december-2026-do.ts).
insert into private.learn_entries (id, course_id)
values ('lo16', 'lo'), ('lo17', 'lo'), ('lo18', 'lo'), ('lo19', 'lo'), ('lo20', 'lo'), ('lo-exam-B1', 'lo'), ('hmn16', 'hmn'), ('hmn17', 'hmn'), ('hmn18', 'hmn'), ('hmn19', 'hmn'), ('hmn20', 'hmn'), ('hmn-exam-B1', 'hmn'), ('yue16', 'yue'), ('yue17', 'yue'), ('yue18', 'yue'), ('yue19', 'yue'), ('yue20', 'yue'), ('yue-exam-B1', 'yue')
on conflict (id) do nothing;
