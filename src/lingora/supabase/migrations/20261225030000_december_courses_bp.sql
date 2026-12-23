-- New courses: Ido, Interslavic, Crimean Tatar (src/features/learn/content/december-2026-bp.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Ido', '', 'io'), ('Interslavic', '', 'isv'), ('Crimean Tatar', '', 'crh')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('io-start0', 'io'), ('io1', 'io'), ('io2', 'io'), ('io3', 'io'), ('io4', 'io'), ('io5', 'io'), ('io6', 'io'), ('io7', 'io'), ('io8', 'io'), ('io9', 'io'), ('io10', 'io'), ('io-exam-A1', 'io'), ('isv-start0', 'isv'), ('isv1', 'isv'), ('isv2', 'isv'), ('isv3', 'isv'), ('isv4', 'isv'), ('isv5', 'isv'), ('isv6', 'isv'), ('isv7', 'isv'), ('isv8', 'isv'), ('isv9', 'isv'), ('isv10', 'isv'), ('isv-exam-A1', 'isv'), ('crh-start0', 'crh'), ('crh1', 'crh'), ('crh2', 'crh'), ('crh3', 'crh'), ('crh4', 'crh'), ('crh5', 'crh'), ('crh6', 'crh'), ('crh7', 'crh'), ('crh8', 'crh'), ('crh9', 'crh'), ('crh10', 'crh'), ('crh-exam-A1', 'crh')
on conflict (id) do nothing;
