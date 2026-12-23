-- B1 units (december-2026-bk.ts).
insert into private.learn_entries (id, course_id)
values ('bg16', 'bg'), ('bg17', 'bg'), ('bg18', 'bg'), ('bg19', 'bg'), ('bg20', 'bg'), ('bg-exam-B1', 'bg'), ('sl16', 'sl'), ('sl17', 'sl'), ('sl18', 'sl'), ('sl19', 'sl'), ('sl20', 'sl'), ('sl-exam-B1', 'sl'), ('et16', 'et'), ('et17', 'et'), ('et18', 'et'), ('et19', 'et'), ('et20', 'et'), ('et-exam-B1', 'et')
on conflict (id) do nothing;
