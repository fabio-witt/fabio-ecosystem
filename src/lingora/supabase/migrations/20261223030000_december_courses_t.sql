-- New courses: Somali, Xhosa, Malagasy (src/features/learn/content/december-2026-t.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Somali', '🇸🇴', 'so'), ('Xhosa', '🇿🇦', 'xh'), ('Malagasy', '🇲🇬', 'mg')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('so-start0', 'so'), ('so1', 'so'), ('so2', 'so'), ('so3', 'so'), ('so4', 'so'), ('so5', 'so'), ('so6', 'so'), ('so7', 'so'), ('so8', 'so'), ('so9', 'so'), ('so10', 'so'), ('so-exam-A1', 'so'), ('xh-start0', 'xh'), ('xh1', 'xh'), ('xh2', 'xh'), ('xh3', 'xh'), ('xh4', 'xh'), ('xh5', 'xh'), ('xh6', 'xh'), ('xh7', 'xh'), ('xh8', 'xh'), ('xh9', 'xh'), ('xh10', 'xh'), ('xh-exam-A1', 'xh'), ('mg-start0', 'mg'), ('mg1', 'mg'), ('mg2', 'mg'), ('mg3', 'mg'), ('mg4', 'mg'), ('mg5', 'mg'), ('mg6', 'mg'), ('mg7', 'mg'), ('mg8', 'mg'), ('mg9', 'mg'), ('mg10', 'mg'), ('mg-exam-A1', 'mg')
on conflict (id) do nothing;
