-- New courses: Macedonian, Malay, Bengali (src/features/learn/content/december-2026-k.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Macedonian', '🇲🇰', 'mk'), ('Malay', '🇲🇾', 'ms'), ('Bengali', '🇧🇩', 'bn')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('mk-start0', 'mk'), ('mk1', 'mk'), ('mk2', 'mk'), ('mk3', 'mk'), ('mk4', 'mk'), ('mk5', 'mk'), ('mk6', 'mk'), ('mk7', 'mk'), ('mk8', 'mk'), ('mk9', 'mk'), ('mk10', 'mk'), ('mk-exam-A1', 'mk'), ('ms-start0', 'ms'), ('ms1', 'ms'), ('ms2', 'ms'), ('ms3', 'ms'), ('ms4', 'ms'), ('ms5', 'ms'), ('ms6', 'ms'), ('ms7', 'ms'), ('ms8', 'ms'), ('ms9', 'ms'), ('ms10', 'ms'), ('ms-exam-A1', 'ms'), ('bn-start0', 'bn'), ('bn1', 'bn'), ('bn2', 'bn'), ('bn3', 'bn'), ('bn4', 'bn'), ('bn5', 'bn'), ('bn6', 'bn'), ('bn7', 'bn'), ('bn8', 'bn'), ('bn9', 'bn'), ('bn10', 'bn'), ('bn-exam-A1', 'bn')
on conflict (id) do nothing;
