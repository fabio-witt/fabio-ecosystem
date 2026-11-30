-- Third units (A2) for Turkish and Swedish: tr13 … tr18, sv13 … sv18, and their A2 exams.
-- Content: src/features/learn/content/more-starters.ts
insert into private.learn_entries (id, course_id)
values ('tr13', 'tr'), ('tr14', 'tr'), ('tr15', 'tr'), ('tr16', 'tr'), ('tr17', 'tr'), ('tr18', 'tr'), ('sv13', 'sv'), ('sv14', 'sv'), ('sv15', 'sv'), ('sv16', 'sv'), ('sv17', 'sv'), ('sv18', 'sv'), ('tr-exam-A2', 'tr'), ('sv-exam-A2', 'sv')
on conflict (id) do nothing;
