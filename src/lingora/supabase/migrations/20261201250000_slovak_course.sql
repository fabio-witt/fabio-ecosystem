-- Slovak: course with 22 lessons from A1 to C1, alphabet and level exams.
insert into public.languages (name, flag_emoji, language_code)
select 'Slovak', '🇸🇰', 'sk'
where not exists (select 1 from public.languages where language_code = 'sk' or name = 'Slovak');

insert into private.learn_entries (id, course_id) values
  ('sk-start0', 'sk'), ('sk1', 'sk'),
  ('sk-g1', 'sk'),
  ('sk-g2', 'sk'),
  ('sk-g3', 'sk'),
  ('sk-g4', 'sk'),
  ('sk-g5', 'sk'),
  ('sk-g6', 'sk'),
  ('sk-g7', 'sk'),
  ('sk-g8', 'sk'),
  ('sk-g9', 'sk'),
  ('sk-g10', 'sk'),
  ('sk-g11', 'sk'),
  ('sk-g12', 'sk'),
  ('sk-g13', 'sk'),
  ('sk-g14', 'sk'),
  ('sk-g15', 'sk'),
  ('sk-g16', 'sk'),
  ('sk-g17', 'sk'),
  ('sk-g18', 'sk'),
  ('sk-g19', 'sk'),
  ('sk-g20', 'sk'),
  ('sk-g21', 'sk'),
  ('sk-g22', 'sk'),
  ('sk-exam-A1', 'sk'), ('sk-exam-A2', 'sk'), ('sk-exam-B1', 'sk'), ('sk-exam-B2', 'sk'), ('sk-exam-C1', 'sk')
on conflict (id) do nothing;
