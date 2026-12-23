-- B1 units (december-2026-bx.ts).
insert into private.learn_entries (id, course_id)
values ('ta16', 'ta'), ('ta17', 'ta'), ('ta18', 'ta'), ('ta19', 'ta'), ('ta20', 'ta'), ('ta-exam-B1', 'ta'), ('te16', 'te'), ('te17', 'te'), ('te18', 'te'), ('te19', 'te'), ('te20', 'te'), ('te-exam-B1', 'te'), ('kn16', 'kn'), ('kn17', 'kn'), ('kn18', 'kn'), ('kn19', 'kn'), ('kn20', 'kn'), ('kn-exam-B1', 'kn')
on conflict (id) do nothing;
