-- New courses: Turkmen, Bashkir, Sepedi (src/features/learn/content/december-2026-ad.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Turkmen', '🇹🇲', 'tk'), ('Bashkir', '🇷🇺', 'ba'), ('Sepedi', '🇿🇦', 'nso')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('tk-start0', 'tk'), ('tk1', 'tk'), ('tk2', 'tk'), ('tk3', 'tk'), ('tk4', 'tk'), ('tk5', 'tk'), ('tk6', 'tk'), ('tk7', 'tk'), ('tk8', 'tk'), ('tk9', 'tk'), ('tk10', 'tk'), ('tk-exam-A1', 'tk'), ('ba-start0', 'ba'), ('ba1', 'ba'), ('ba2', 'ba'), ('ba3', 'ba'), ('ba4', 'ba'), ('ba5', 'ba'), ('ba6', 'ba'), ('ba7', 'ba'), ('ba8', 'ba'), ('ba9', 'ba'), ('ba10', 'ba'), ('ba-exam-A1', 'ba'), ('nso-start0', 'nso'), ('nso1', 'nso'), ('nso2', 'nso'), ('nso3', 'nso'), ('nso4', 'nso'), ('nso5', 'nso'), ('nso6', 'nso'), ('nso7', 'nso'), ('nso8', 'nso'), ('nso9', 'nso'), ('nso10', 'nso'), ('nso-exam-A1', 'nso')
on conflict (id) do nothing;
