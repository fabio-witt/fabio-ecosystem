-- New courses: Haitian Creole, Samoan, Lingala (src/features/learn/content/december-2026-x.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Haitian Creole', '🇭🇹', 'ht'), ('Samoan', '🇼🇸', 'sm'), ('Lingala', '🇨🇩', 'ln')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ht-start0', 'ht'), ('ht1', 'ht'), ('ht2', 'ht'), ('ht3', 'ht'), ('ht4', 'ht'), ('ht5', 'ht'), ('ht6', 'ht'), ('ht7', 'ht'), ('ht8', 'ht'), ('ht9', 'ht'), ('ht10', 'ht'), ('ht-exam-A1', 'ht'), ('sm-start0', 'sm'), ('sm1', 'sm'), ('sm2', 'sm'), ('sm3', 'sm'), ('sm4', 'sm'), ('sm5', 'sm'), ('sm6', 'sm'), ('sm7', 'sm'), ('sm8', 'sm'), ('sm9', 'sm'), ('sm10', 'sm'), ('sm-exam-A1', 'sm'), ('ln-start0', 'ln'), ('ln1', 'ln'), ('ln2', 'ln'), ('ln3', 'ln'), ('ln4', 'ln'), ('ln5', 'ln'), ('ln6', 'ln'), ('ln7', 'ln'), ('ln8', 'ln'), ('ln9', 'ln'), ('ln10', 'ln'), ('ln-exam-A1', 'ln')
on conflict (id) do nothing;
