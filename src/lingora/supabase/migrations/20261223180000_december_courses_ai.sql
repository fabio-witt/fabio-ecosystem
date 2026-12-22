-- New courses: Lao, Khmer, Burmese (src/features/learn/content/december-2026-ai.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Lao', '🇱🇦', 'lo'), ('Khmer', '🇰🇭', 'km'), ('Burmese', '🇲🇲', 'my')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('lo-start0', 'lo'), ('lo1', 'lo'), ('lo2', 'lo'), ('lo3', 'lo'), ('lo4', 'lo'), ('lo5', 'lo'), ('lo6', 'lo'), ('lo7', 'lo'), ('lo8', 'lo'), ('lo9', 'lo'), ('lo10', 'lo'), ('lo-exam-A1', 'lo'), ('km-start0', 'km'), ('km1', 'km'), ('km2', 'km'), ('km3', 'km'), ('km4', 'km'), ('km5', 'km'), ('km6', 'km'), ('km7', 'km'), ('km8', 'km'), ('km9', 'km'), ('km10', 'km'), ('km-exam-A1', 'km'), ('my-start0', 'my'), ('my1', 'my'), ('my2', 'my'), ('my3', 'my'), ('my4', 'my'), ('my5', 'my'), ('my6', 'my'), ('my7', 'my'), ('my8', 'my'), ('my9', 'my'), ('my10', 'my'), ('my-exam-A1', 'my')
on conflict (id) do nothing;
