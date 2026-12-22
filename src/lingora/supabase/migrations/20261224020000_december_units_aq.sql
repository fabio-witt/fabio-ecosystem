-- December 2026, round 43: A2 units for Slovenian, Estonian, Albanian (src/features/learn/content/december-2026-aq.ts).
insert into private.learn_entries (id, course_id)
values ('sl11', 'sl'), ('sl12', 'sl'), ('sl13', 'sl'), ('sl14', 'sl'), ('sl15', 'sl'), ('sl-exam-A2', 'sl'), ('et11', 'et'), ('et12', 'et'), ('et13', 'et'), ('et14', 'et'), ('et15', 'et'), ('et-exam-A2', 'et'), ('sq11', 'sq'), ('sq12', 'sq'), ('sq13', 'sq'), ('sq14', 'sq'), ('sq15', 'sq'), ('sq-exam-A2', 'sq')
on conflict (id) do nothing;
