-- New courses: Vietnamese, Bulgarian, Swahili (src/features/learn/content/december-2026-d.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Vietnamese', '🇻🇳', 'vi'), ('Bulgarian', '🇧🇬', 'bg'), ('Swahili', '🇹🇿', 'sw')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('vi-start0', 'vi'), ('vi1', 'vi'), ('vi2', 'vi'), ('vi3', 'vi'), ('vi4', 'vi'), ('vi5', 'vi'), ('vi6', 'vi'), ('vi7', 'vi'), ('vi8', 'vi'), ('vi9', 'vi'), ('vi10', 'vi'), ('vi-exam-A1', 'vi'), ('bg-start0', 'bg'), ('bg1', 'bg'), ('bg2', 'bg'), ('bg3', 'bg'), ('bg4', 'bg'), ('bg5', 'bg'), ('bg6', 'bg'), ('bg7', 'bg'), ('bg8', 'bg'), ('bg9', 'bg'), ('bg10', 'bg'), ('bg-exam-A1', 'bg'), ('sw-start0', 'sw'), ('sw1', 'sw'), ('sw2', 'sw'), ('sw3', 'sw'), ('sw4', 'sw'), ('sw5', 'sw'), ('sw6', 'sw'), ('sw7', 'sw'), ('sw8', 'sw'), ('sw9', 'sw'), ('sw10', 'sw'), ('sw-exam-A1', 'sw')
on conflict (id) do nothing;
