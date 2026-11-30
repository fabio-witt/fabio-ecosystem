-- Dutch and Norwegian courses (A1–A2): src/features/learn/content/nl.ts and no.ts,
-- their alphabets, start lessons and level exams.
insert into public.languages (name, flag_emoji, language_code)
select 'Norwegian', '🇳🇴', 'no'
where not exists (select 1 from public.languages where language_code = 'no' or name = 'Norwegian');

insert into private.learn_entries (id, course_id)
values ('nl-start0', 'nl'), ('nl-start1', 'nl'), ('nl-start2', 'nl'), ('nl1', 'nl'), ('nl2', 'nl'), ('nl3', 'nl'), ('nl4', 'nl'), ('nl5', 'nl'), ('nl6', 'nl'), ('nl7', 'nl'), ('nl8', 'nl'), ('nl9', 'nl'), ('nl10', 'nl'), ('nl11', 'nl'), ('nl12', 'nl'), ('nl-r1', 'nl'), ('nl-r2', 'nl'), ('nl-r3', 'nl'), ('nl-r4', 'nl'), ('nl-exam-A1', 'nl'), ('nl-exam-A2', 'nl'), ('no-start0', 'no'), ('no-start1', 'no'), ('no-start2', 'no'), ('no1', 'no'), ('no2', 'no'), ('no3', 'no'), ('no4', 'no'), ('no5', 'no'), ('no6', 'no'), ('no7', 'no'), ('no8', 'no'), ('no9', 'no'), ('no10', 'no'), ('no11', 'no'), ('no12', 'no'), ('no-r1', 'no'), ('no-r2', 'no'), ('no-r3', 'no'), ('no-r4', 'no'), ('no-exam-A1', 'no'), ('no-exam-A2', 'no')
on conflict (id) do nothing;
