-- December 2026, round 46: A2 units for Urdu, Bengali, Nepali (src/features/learn/content/december-2026-at.ts).
insert into private.learn_entries (id, course_id)
values ('ur11', 'ur'), ('ur12', 'ur'), ('ur13', 'ur'), ('ur14', 'ur'), ('ur15', 'ur'), ('ur-exam-A2', 'ur'), ('bn11', 'bn'), ('bn12', 'bn'), ('bn13', 'bn'), ('bn14', 'bn'), ('bn15', 'bn'), ('bn-exam-A2', 'bn'), ('ne11', 'ne'), ('ne12', 'ne'), ('ne13', 'ne'), ('ne14', 'ne'), ('ne15', 'ne'), ('ne-exam-A2', 'ne')
on conflict (id) do nothing;
