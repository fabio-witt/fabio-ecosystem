-- Catalan A2 and B1 (ca13–ca24) with level exams.
insert into private.learn_entries (id, course_id) values ('ca13','ca'), ('ca14','ca'), ('ca15','ca'), ('ca16','ca'), ('ca17','ca'), ('ca18','ca'), ('ca19','ca'), ('ca20','ca'), ('ca21','ca'), ('ca22','ca'), ('ca23','ca'), ('ca24','ca'), ('ca-exam-A2','ca'), ('ca-exam-B1','ca') on conflict (id) do nothing;
