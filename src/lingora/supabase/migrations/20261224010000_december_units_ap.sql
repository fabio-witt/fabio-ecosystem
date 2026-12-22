-- December 2026, round 42: A2 units for Finnish, Hungarian, Bulgarian (src/features/learn/content/december-2026-ap.ts).
insert into private.learn_entries (id, course_id)
values ('fi11', 'fi'), ('fi12', 'fi'), ('fi13', 'fi'), ('fi14', 'fi'), ('fi15', 'fi'), ('fi-exam-A2', 'fi'), ('hu11', 'hu'), ('hu12', 'hu'), ('hu13', 'hu'), ('hu14', 'hu'), ('hu15', 'hu'), ('hu-exam-A2', 'hu'), ('bg11', 'bg'), ('bg12', 'bg'), ('bg13', 'bg'), ('bg14', 'bg'), ('bg15', 'bg'), ('bg-exam-A2', 'bg')
on conflict (id) do nothing;
