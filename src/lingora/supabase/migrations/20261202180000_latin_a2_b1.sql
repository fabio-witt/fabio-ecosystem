-- Latin A2 and B1 (la11–la22) with level exams.
insert into private.learn_entries (id, course_id) values ('la11','la'), ('la12','la'), ('la13','la'), ('la14','la'), ('la15','la'), ('la16','la'), ('la17','la'), ('la18','la'), ('la19','la'), ('la20','la'), ('la21','la'), ('la22','la'), ('la-exam-A2','la'), ('la-exam-B1','la') on conflict (id) do nothing;
