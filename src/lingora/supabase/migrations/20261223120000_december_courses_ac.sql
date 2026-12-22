-- New courses: Tatar, Xitsonga, Ladino (src/features/learn/content/december-2026-ac.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Tatar', '🇷🇺', 'tt'), ('Xitsonga', '🇿🇦', 'ts'), ('Ladino', '🏳️', 'lad')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('tt-start0', 'tt'), ('tt1', 'tt'), ('tt2', 'tt'), ('tt3', 'tt'), ('tt4', 'tt'), ('tt5', 'tt'), ('tt6', 'tt'), ('tt7', 'tt'), ('tt8', 'tt'), ('tt9', 'tt'), ('tt10', 'tt'), ('tt-exam-A1', 'tt'), ('ts-start0', 'ts'), ('ts1', 'ts'), ('ts2', 'ts'), ('ts3', 'ts'), ('ts4', 'ts'), ('ts5', 'ts'), ('ts6', 'ts'), ('ts7', 'ts'), ('ts8', 'ts'), ('ts9', 'ts'), ('ts10', 'ts'), ('ts-exam-A1', 'ts'), ('lad-start0', 'lad'), ('lad1', 'lad'), ('lad2', 'lad'), ('lad3', 'lad'), ('lad4', 'lad'), ('lad5', 'lad'), ('lad6', 'lad'), ('lad7', 'lad'), ('lad8', 'lad'), ('lad9', 'lad'), ('lad10', 'lad'), ('lad-exam-A1', 'lad')
on conflict (id) do nothing;
