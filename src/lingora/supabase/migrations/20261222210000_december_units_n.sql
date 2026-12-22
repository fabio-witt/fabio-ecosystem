-- December 2026, round 14: A2 units for Vietnamese, Hindi, Hebrew, Persian (src/features/learn/content/december-2026-n.ts).
insert into private.learn_entries (id, course_id)
values ('vi11', 'vi'), ('vi12', 'vi'), ('vi13', 'vi'), ('vi14', 'vi'), ('vi15', 'vi'), ('vi-exam-A2', 'vi'), ('hi11', 'hi'), ('hi12', 'hi'), ('hi13', 'hi'), ('hi14', 'hi'), ('hi15', 'hi'), ('hi-exam-A2', 'hi'), ('he11', 'he'), ('he12', 'he'), ('he13', 'he'), ('he14', 'he'), ('he15', 'he'), ('he-exam-A2', 'he'), ('fa11', 'fa'), ('fa12', 'fa'), ('fa13', 'fa'), ('fa14', 'fa'), ('fa15', 'fa'), ('fa-exam-A2', 'fa')
on conflict (id) do nothing;
