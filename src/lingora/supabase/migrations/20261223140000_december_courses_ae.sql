-- New courses: Kurdish (Kurmanji), Sicilian, Venetian (src/features/learn/content/december-2026-ae.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Kurdish (Kurmanji)', '🏳️', 'ku'), ('Sicilian', '🇮🇹', 'scn'), ('Venetian', '🇮🇹', 'vec')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ku-start0', 'ku'), ('ku1', 'ku'), ('ku2', 'ku'), ('ku3', 'ku'), ('ku4', 'ku'), ('ku5', 'ku'), ('ku6', 'ku'), ('ku7', 'ku'), ('ku8', 'ku'), ('ku9', 'ku'), ('ku10', 'ku'), ('ku-exam-A1', 'ku'), ('scn-start0', 'scn'), ('scn1', 'scn'), ('scn2', 'scn'), ('scn3', 'scn'), ('scn4', 'scn'), ('scn5', 'scn'), ('scn6', 'scn'), ('scn7', 'scn'), ('scn8', 'scn'), ('scn9', 'scn'), ('scn10', 'scn'), ('scn-exam-A1', 'scn'), ('vec-start0', 'vec'), ('vec1', 'vec'), ('vec2', 'vec'), ('vec3', 'vec'), ('vec4', 'vec'), ('vec5', 'vec'), ('vec6', 'vec'), ('vec7', 'vec'), ('vec8', 'vec'), ('vec9', 'vec'), ('vec10', 'vec'), ('vec-exam-A1', 'vec')
on conflict (id) do nothing;
