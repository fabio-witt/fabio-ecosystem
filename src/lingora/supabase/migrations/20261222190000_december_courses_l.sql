-- New courses: Georgian, Armenian, Azerbaijani (src/features/learn/content/december-2026-l.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Georgian', '🇬🇪', 'ka'), ('Armenian', '🇦🇲', 'hy'), ('Azerbaijani', '🇦🇿', 'az')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ka-start0', 'ka'), ('ka1', 'ka'), ('ka2', 'ka'), ('ka3', 'ka'), ('ka4', 'ka'), ('ka5', 'ka'), ('ka6', 'ka'), ('ka7', 'ka'), ('ka8', 'ka'), ('ka9', 'ka'), ('ka10', 'ka'), ('ka-exam-A1', 'ka'), ('hy-start0', 'hy'), ('hy1', 'hy'), ('hy2', 'hy'), ('hy3', 'hy'), ('hy4', 'hy'), ('hy5', 'hy'), ('hy6', 'hy'), ('hy7', 'hy'), ('hy8', 'hy'), ('hy9', 'hy'), ('hy10', 'hy'), ('hy-exam-A1', 'hy'), ('az-start0', 'az'), ('az1', 'az'), ('az2', 'az'), ('az3', 'az'), ('az4', 'az'), ('az5', 'az'), ('az6', 'az'), ('az7', 'az'), ('az8', 'az'), ('az9', 'az'), ('az10', 'az'), ('az-exam-A1', 'az')
on conflict (id) do nothing;
