-- New courses: Oromo, Setswana, Wolof (src/features/learn/content/december-2026-w.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Oromo', '🇪🇹', 'om'), ('Setswana', '🇧🇼', 'tn'), ('Wolof', '🇸🇳', 'wo')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('om-start0', 'om'), ('om1', 'om'), ('om2', 'om'), ('om3', 'om'), ('om4', 'om'), ('om5', 'om'), ('om6', 'om'), ('om7', 'om'), ('om8', 'om'), ('om9', 'om'), ('om10', 'om'), ('om-exam-A1', 'om'), ('tn-start0', 'tn'), ('tn1', 'tn'), ('tn2', 'tn'), ('tn3', 'tn'), ('tn4', 'tn'), ('tn5', 'tn'), ('tn6', 'tn'), ('tn7', 'tn'), ('tn8', 'tn'), ('tn9', 'tn'), ('tn10', 'tn'), ('tn-exam-A1', 'tn'), ('wo-start0', 'wo'), ('wo1', 'wo'), ('wo2', 'wo'), ('wo3', 'wo'), ('wo4', 'wo'), ('wo5', 'wo'), ('wo6', 'wo'), ('wo7', 'wo'), ('wo8', 'wo'), ('wo9', 'wo'), ('wo10', 'wo'), ('wo-exam-A1', 'wo')
on conflict (id) do nothing;
