-- New courses: Papiamento, Bislama, Scots (src/features/learn/content/december-2026-ak.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Papiamento', '🇨🇼', 'pap'), ('Bislama', '🇻🇺', 'bi'), ('Scots', '', 'sco')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('pap-start0', 'pap'), ('pap1', 'pap'), ('pap2', 'pap'), ('pap3', 'pap'), ('pap4', 'pap'), ('pap5', 'pap'), ('pap6', 'pap'), ('pap7', 'pap'), ('pap8', 'pap'), ('pap9', 'pap'), ('pap10', 'pap'), ('pap-exam-A1', 'pap'), ('bi-start0', 'bi'), ('bi1', 'bi'), ('bi2', 'bi'), ('bi3', 'bi'), ('bi4', 'bi'), ('bi5', 'bi'), ('bi6', 'bi'), ('bi7', 'bi'), ('bi8', 'bi'), ('bi9', 'bi'), ('bi10', 'bi'), ('bi-exam-A1', 'bi'), ('sco-start0', 'sco'), ('sco1', 'sco'), ('sco2', 'sco'), ('sco3', 'sco'), ('sco4', 'sco'), ('sco5', 'sco'), ('sco6', 'sco'), ('sco7', 'sco'), ('sco8', 'sco'), ('sco9', 'sco'), ('sco10', 'sco'), ('sco-exam-A1', 'sco')
on conflict (id) do nothing;
