-- December 2026, round 41: A2 units for Swahili, Tagalog, Malay (src/features/learn/content/december-2026-ao.ts).
insert into private.learn_entries (id, course_id)
values ('sw11', 'sw'), ('sw12', 'sw'), ('sw13', 'sw'), ('sw14', 'sw'), ('sw15', 'sw'), ('sw-exam-A2', 'sw'), ('tl11', 'tl'), ('tl12', 'tl'), ('tl13', 'tl'), ('tl14', 'tl'), ('tl15', 'tl'), ('tl-exam-A2', 'tl'), ('ms11', 'ms'), ('ms12', 'ms'), ('ms13', 'ms'), ('ms14', 'ms'), ('ms15', 'ms'), ('ms-exam-A2', 'ms')
on conflict (id) do nothing;
