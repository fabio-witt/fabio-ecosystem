-- Yiddish B1 (yi-g17–yi-g22) with the B1 exam.
insert into private.learn_entries (id, course_id) values ('yi-g17','yi'), ('yi-g18','yi'), ('yi-g19','yi'), ('yi-g20','yi'), ('yi-g21','yi'), ('yi-g22','yi'), ('yi-exam-B1','yi') on conflict (id) do nothing;
