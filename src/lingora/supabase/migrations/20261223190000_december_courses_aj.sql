-- New courses: Sinhala, Odia, Assamese (src/features/learn/content/december-2026-aj.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Sinhala', '🇱🇰', 'si'), ('Odia', '🇮🇳', 'or'), ('Assamese', '🇮🇳', 'as')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('si-start0', 'si'), ('si1', 'si'), ('si2', 'si'), ('si3', 'si'), ('si4', 'si'), ('si5', 'si'), ('si6', 'si'), ('si7', 'si'), ('si8', 'si'), ('si9', 'si'), ('si10', 'si'), ('si-exam-A1', 'si'), ('or-start0', 'or'), ('or1', 'or'), ('or2', 'or'), ('or3', 'or'), ('or4', 'or'), ('or5', 'or'), ('or6', 'or'), ('or7', 'or'), ('or8', 'or'), ('or9', 'or'), ('or10', 'or'), ('or-exam-A1', 'or'), ('as-start0', 'as'), ('as1', 'as'), ('as2', 'as'), ('as3', 'as'), ('as4', 'as'), ('as5', 'as'), ('as6', 'as'), ('as7', 'as'), ('as8', 'as'), ('as9', 'as'), ('as10', 'as'), ('as-exam-A1', 'as')
on conflict (id) do nothing;
