-- New courses: Luxembourgish, Zulu, Belarusian (src/features/learn/content/december-2026-r.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Luxembourgish', '🇱🇺', 'lb'), ('Zulu', '🇿🇦', 'zu'), ('Belarusian', '🇧🇾', 'be')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('lb-start0', 'lb'), ('lb1', 'lb'), ('lb2', 'lb'), ('lb3', 'lb'), ('lb4', 'lb'), ('lb5', 'lb'), ('lb6', 'lb'), ('lb7', 'lb'), ('lb8', 'lb'), ('lb9', 'lb'), ('lb10', 'lb'), ('lb-exam-A1', 'lb'), ('zu-start0', 'zu'), ('zu1', 'zu'), ('zu2', 'zu'), ('zu3', 'zu'), ('zu4', 'zu'), ('zu5', 'zu'), ('zu6', 'zu'), ('zu7', 'zu'), ('zu8', 'zu'), ('zu9', 'zu'), ('zu10', 'zu'), ('zu-exam-A1', 'zu'), ('be-start0', 'be'), ('be1', 'be'), ('be2', 'be'), ('be3', 'be'), ('be4', 'be'), ('be5', 'be'), ('be6', 'be'), ('be7', 'be'), ('be8', 'be'), ('be9', 'be'), ('be10', 'be'), ('be-exam-A1', 'be')
on conflict (id) do nothing;
