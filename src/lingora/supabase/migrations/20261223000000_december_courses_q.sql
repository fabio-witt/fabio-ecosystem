-- New courses: Galician, Maltese, Afrikaans (src/features/learn/content/december-2026-q.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Galician', '🇪🇸', 'gl'), ('Maltese', '🇲🇹', 'mt'), ('Afrikaans', '🇿🇦', 'af')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('gl-start0', 'gl'), ('gl1', 'gl'), ('gl2', 'gl'), ('gl3', 'gl'), ('gl4', 'gl'), ('gl5', 'gl'), ('gl6', 'gl'), ('gl7', 'gl'), ('gl8', 'gl'), ('gl9', 'gl'), ('gl10', 'gl'), ('gl-exam-A1', 'gl'), ('mt-start0', 'mt'), ('mt1', 'mt'), ('mt2', 'mt'), ('mt3', 'mt'), ('mt4', 'mt'), ('mt5', 'mt'), ('mt6', 'mt'), ('mt7', 'mt'), ('mt8', 'mt'), ('mt9', 'mt'), ('mt10', 'mt'), ('mt-exam-A1', 'mt'), ('af-start0', 'af'), ('af1', 'af'), ('af2', 'af'), ('af3', 'af'), ('af4', 'af'), ('af5', 'af'), ('af6', 'af'), ('af7', 'af'), ('af8', 'af'), ('af9', 'af'), ('af10', 'af'), ('af-exam-A1', 'af')
on conflict (id) do nothing;
