-- Croatian lessons sh-g16 … sh-g30 (A2–B2) and the new Croatian B2 exam.
-- Also Zurich German lessons gsw-g26 … gsw-g31 (the course reaches 100).
-- Content: src/features/learn/content/grammar-sh.ts, grammar-gsw.ts
insert into private.learn_entries (id, course_id)
values ('sh-g16', 'sh'), ('sh-g17', 'sh'), ('sh-g18', 'sh'), ('sh-g19', 'sh'), ('sh-g20', 'sh'), ('sh-g21', 'sh'), ('sh-g22', 'sh'), ('sh-g23', 'sh'), ('sh-g24', 'sh'), ('sh-g25', 'sh'), ('sh-g26', 'sh'), ('sh-g27', 'sh'), ('sh-g28', 'sh'), ('sh-g29', 'sh'), ('sh-g30', 'sh'), ('sh-exam-B2', 'sh'), ('gsw-g26', 'gsw'), ('gsw-g27', 'gsw'), ('gsw-g28', 'gsw'), ('gsw-g29', 'gsw'), ('gsw-g30', 'gsw'), ('gsw-g31', 'gsw')
on conflict (id) do nothing;
