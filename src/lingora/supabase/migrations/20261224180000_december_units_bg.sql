-- B1 units (december-2026-bg.ts).
insert into private.learn_entries (id, course_id)
values ('hi16', 'hi'), ('hi17', 'hi'), ('hi18', 'hi'), ('hi19', 'hi'), ('hi20', 'hi'), ('hi-exam-B1', 'hi'), ('fa16', 'fa'), ('fa17', 'fa'), ('fa18', 'fa'), ('fa19', 'fa'), ('fa20', 'fa'), ('fa-exam-B1', 'fa'), ('th16', 'th'), ('th17', 'th'), ('th18', 'th'), ('th19', 'th'), ('th20', 'th'), ('th-exam-B1', 'th')
on conflict (id) do nothing;
