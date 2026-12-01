-- Swiss German sub-courses under Zurich German: Bernese, Valais and Grisons German.
-- Content: src/features/learn/content/swiss-dialects.ts
insert into private.learn_entries (id, course_id)
values ('gswbe1', 'gsw-be'), ('gswbe2', 'gsw-be'), ('gswbe3', 'gsw-be'), ('gswbe4', 'gsw-be'), ('gswbe5', 'gsw-be'), ('gsw-be-exam-A1', 'gsw-be'), ('gswvs1', 'gsw-vs'), ('gswvs2', 'gsw-vs'), ('gswvs3', 'gsw-vs'), ('gswvs4', 'gsw-vs'), ('gswvs5', 'gsw-vs'), ('gsw-vs-exam-A1', 'gsw-vs'), ('gswgr1', 'gsw-gr'), ('gswgr2', 'gsw-gr'), ('gswgr3', 'gsw-gr'), ('gswgr4', 'gsw-gr'), ('gswgr5', 'gsw-gr'), ('gsw-gr-exam-A1', 'gsw-gr')
on conflict (id) do nothing;
