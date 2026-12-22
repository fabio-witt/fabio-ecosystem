-- New courses: Toki Pona, Tahitian, Aymara (src/features/learn/content/december-2026-al.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Toki Pona', '', 'tok'), ('Tahitian', '🇵🇫', 'ty'), ('Aymara', '🇧🇴', 'ay')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('tok-start0', 'tok'), ('tok1', 'tok'), ('tok2', 'tok'), ('tok3', 'tok'), ('tok4', 'tok'), ('tok5', 'tok'), ('tok6', 'tok'), ('tok7', 'tok'), ('tok8', 'tok'), ('tok9', 'tok'), ('tok10', 'tok'), ('tok-exam-A1', 'tok'), ('ty-start0', 'ty'), ('ty1', 'ty'), ('ty2', 'ty'), ('ty3', 'ty'), ('ty4', 'ty'), ('ty5', 'ty'), ('ty6', 'ty'), ('ty7', 'ty'), ('ty8', 'ty'), ('ty9', 'ty'), ('ty10', 'ty'), ('ty-exam-A1', 'ty'), ('ay-start0', 'ay'), ('ay1', 'ay'), ('ay2', 'ay'), ('ay3', 'ay'), ('ay4', 'ay'), ('ay5', 'ay'), ('ay6', 'ay'), ('ay7', 'ay'), ('ay8', 'ay'), ('ay9', 'ay'), ('ay10', 'ay'), ('ay-exam-A1', 'ay')
on conflict (id) do nothing;
