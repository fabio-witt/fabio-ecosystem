-- December 2026, round 44: A2 units for Afrikaans, Icelandic, Macedonian (src/features/learn/content/december-2026-ar.ts).
insert into private.learn_entries (id, course_id)
values ('af11', 'af'), ('af12', 'af'), ('af13', 'af'), ('af14', 'af'), ('af15', 'af'), ('af-exam-A2', 'af'), ('is11', 'is'), ('is12', 'is'), ('is13', 'is'), ('is14', 'is'), ('is15', 'is'), ('is-exam-A2', 'is'), ('mk11', 'mk'), ('mk12', 'mk'), ('mk13', 'mk'), ('mk14', 'mk'), ('mk15', 'mk'), ('mk-exam-A2', 'mk')
on conflict (id) do nothing;
