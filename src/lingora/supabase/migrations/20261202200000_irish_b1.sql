-- Irish B1 (ga-b1-1 to ga-b1-6) with the B1 exam.
insert into private.learn_entries (id, course_id) values ('ga-b1-1','ga'), ('ga-b1-2','ga'), ('ga-b1-3','ga'), ('ga-b1-4','ga'), ('ga-b1-5','ga'), ('ga-b1-6','ga'), ('ga-exam-B1','ga') on conflict (id) do nothing;
