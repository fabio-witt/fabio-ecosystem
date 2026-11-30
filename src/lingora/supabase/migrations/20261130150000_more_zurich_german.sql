-- Zurich German lessons gsw-g16 … gsw-g25 (A2–B1).
-- Content: src/features/learn/content/grammar-gsw.ts
insert into private.learn_entries (id, course_id)
values ('gsw-g16', 'gsw'), ('gsw-g17', 'gsw'), ('gsw-g18', 'gsw'), ('gsw-g19', 'gsw'), ('gsw-g20', 'gsw'), ('gsw-g21', 'gsw'), ('gsw-g22', 'gsw'), ('gsw-g23', 'gsw'), ('gsw-g24', 'gsw'), ('gsw-g25', 'gsw')
on conflict (id) do nothing;
