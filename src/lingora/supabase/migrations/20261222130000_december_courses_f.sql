-- New courses: Thai, Tagalog, Icelandic (src/features/learn/content/december-2026-f.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Thai', '🇹🇭', 'th'), ('Tagalog', '🇵🇭', 'tl'), ('Icelandic', '🇮🇸', 'is')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('th-start0', 'th'), ('th1', 'th'), ('th2', 'th'), ('th3', 'th'), ('th4', 'th'), ('th5', 'th'), ('th6', 'th'), ('th7', 'th'), ('th8', 'th'), ('th9', 'th'), ('th10', 'th'), ('th-exam-A1', 'th'), ('tl-start0', 'tl'), ('tl1', 'tl'), ('tl2', 'tl'), ('tl3', 'tl'), ('tl4', 'tl'), ('tl5', 'tl'), ('tl6', 'tl'), ('tl7', 'tl'), ('tl8', 'tl'), ('tl9', 'tl'), ('tl10', 'tl'), ('tl-exam-A1', 'tl'), ('is-start0', 'is'), ('is1', 'is'), ('is2', 'is'), ('is3', 'is'), ('is4', 'is'), ('is5', 'is'), ('is6', 'is'), ('is7', 'is'), ('is8', 'is'), ('is9', 'is'), ('is10', 'is'), ('is-exam-A1', 'is')
on conflict (id) do nothing;
