-- Zurich German lessons gsw-g1 … gsw-g15 (A1–B1), on the way to 100 lessons.
-- Content: src/features/learn/content/grammar-gsw.ts
insert into private.learn_entries (id, course_id)
values ('gsw-g1', 'gsw'), ('gsw-g2', 'gsw'), ('gsw-g3', 'gsw'), ('gsw-g4', 'gsw'), ('gsw-g5', 'gsw'), ('gsw-g6', 'gsw'), ('gsw-g7', 'gsw'), ('gsw-g8', 'gsw'), ('gsw-g9', 'gsw'), ('gsw-g10', 'gsw'), ('gsw-g11', 'gsw'), ('gsw-g12', 'gsw'), ('gsw-g13', 'gsw'), ('gsw-g14', 'gsw'), ('gsw-g15', 'gsw')
on conflict (id) do nothing;
