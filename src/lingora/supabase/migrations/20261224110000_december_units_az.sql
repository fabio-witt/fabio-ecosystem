-- December 2026, round 52: A2 units for Tamil, Telugu, Kannada (src/features/learn/content/december-2026-az.ts).
insert into private.learn_entries (id, course_id)
values ('ta11', 'ta'), ('ta12', 'ta'), ('ta13', 'ta'), ('ta14', 'ta'), ('ta15', 'ta'), ('ta-exam-A2', 'ta'), ('te11', 'te'), ('te12', 'te'), ('te13', 'te'), ('te14', 'te'), ('te15', 'te'), ('te-exam-A2', 'te'), ('kn11', 'kn'), ('kn12', 'kn'), ('kn13', 'kn'), ('kn14', 'kn'), ('kn15', 'kn'), ('kn-exam-A2', 'kn')
on conflict (id) do nothing;
