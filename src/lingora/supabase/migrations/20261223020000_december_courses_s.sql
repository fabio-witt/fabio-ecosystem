-- New courses: West Frisian, Faroese, Hausa (src/features/learn/content/december-2026-s.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('West Frisian', '🇳🇱', 'fy'), ('Faroese', '🇫🇴', 'fo'), ('Hausa', '🇳🇬', 'ha')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('fy-start0', 'fy'), ('fy1', 'fy'), ('fy2', 'fy'), ('fy3', 'fy'), ('fy4', 'fy'), ('fy5', 'fy'), ('fy6', 'fy'), ('fy7', 'fy'), ('fy8', 'fy'), ('fy9', 'fy'), ('fy10', 'fy'), ('fy-exam-A1', 'fy'), ('fo-start0', 'fo'), ('fo1', 'fo'), ('fo2', 'fo'), ('fo3', 'fo'), ('fo4', 'fo'), ('fo5', 'fo'), ('fo6', 'fo'), ('fo7', 'fo'), ('fo8', 'fo'), ('fo9', 'fo'), ('fo10', 'fo'), ('fo-exam-A1', 'fo'), ('ha-start0', 'ha'), ('ha1', 'ha'), ('ha2', 'ha'), ('ha3', 'ha'), ('ha4', 'ha'), ('ha5', 'ha'), ('ha6', 'ha'), ('ha7', 'ha'), ('ha8', 'ha'), ('ha9', 'ha'), ('ha10', 'ha'), ('ha-exam-A1', 'ha')
on conflict (id) do nothing;
