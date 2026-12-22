-- New courses: Interlingua, Chamorro, Plautdietsch (src/features/learn/content/december-2026-am.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Interlingua', '', 'ia'), ('Chamorro', '🇬🇺', 'cha'), ('Plautdietsch', '', 'pdt')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ia-start0', 'ia'), ('ia1', 'ia'), ('ia2', 'ia'), ('ia3', 'ia'), ('ia4', 'ia'), ('ia5', 'ia'), ('ia6', 'ia'), ('ia7', 'ia'), ('ia8', 'ia'), ('ia9', 'ia'), ('ia10', 'ia'), ('ia-exam-A1', 'ia'), ('cha-start0', 'cha'), ('cha1', 'cha'), ('cha2', 'cha'), ('cha3', 'cha'), ('cha4', 'cha'), ('cha5', 'cha'), ('cha6', 'cha'), ('cha7', 'cha'), ('cha8', 'cha'), ('cha9', 'cha'), ('cha10', 'cha'), ('cha-exam-A1', 'cha'), ('pdt-start0', 'pdt'), ('pdt1', 'pdt'), ('pdt2', 'pdt'), ('pdt3', 'pdt'), ('pdt4', 'pdt'), ('pdt5', 'pdt'), ('pdt6', 'pdt'), ('pdt7', 'pdt'), ('pdt8', 'pdt'), ('pdt9', 'pdt'), ('pdt10', 'pdt'), ('pdt-exam-A1', 'pdt')
on conflict (id) do nothing;
