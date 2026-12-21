-- December 2026: one more B1 unit (5 lessons) for Swedish, Turkish, Dutch, Norwegian
-- and Catalan, and two new courses from A1: Czech and Ukrainian
-- (src/features/learn/content/december-2026.ts).
insert into public.languages (name, flag_emoji, language_code)
select 'Czech', '🇨🇿', 'cs'
where not exists (select 1 from public.languages where language_code = 'cs' or name = 'Czech');

insert into private.learn_entries (id, course_id)
values ('sv-x1', 'sv'), ('sv-x2', 'sv'), ('sv-x3', 'sv'), ('sv-x4', 'sv'), ('sv-x5', 'sv'), ('tr-x1', 'tr'), ('tr-x2', 'tr'), ('tr-x3', 'tr'), ('tr-x4', 'tr'), ('tr-x5', 'tr'), ('nl-x1', 'nl'), ('nl-x2', 'nl'), ('nl-x3', 'nl'), ('nl-x4', 'nl'), ('nl-x5', 'nl'), ('no-x1', 'no'), ('no-x2', 'no'), ('no-x3', 'no'), ('no-x4', 'no'), ('no-x5', 'no'), ('ca-x1', 'ca'), ('ca-x2', 'ca'), ('ca-x3', 'ca'), ('ca-x4', 'ca'), ('ca-x5', 'ca'), ('cs-start0', 'cs'), ('cs1', 'cs'), ('cs2', 'cs'), ('cs3', 'cs'), ('cs4', 'cs'), ('cs5', 'cs'), ('cs6', 'cs'), ('cs7', 'cs'), ('cs8', 'cs'), ('cs9', 'cs'), ('cs10', 'cs'), ('cs-exam-A1', 'cs'), ('uk-start0', 'uk'), ('uk1', 'uk'), ('uk2', 'uk'), ('uk3', 'uk'), ('uk4', 'uk'), ('uk5', 'uk'), ('uk6', 'uk'), ('uk7', 'uk'), ('uk8', 'uk'), ('uk9', 'uk'), ('uk10', 'uk'), ('uk-exam-A1', 'uk')
on conflict (id) do nothing;
