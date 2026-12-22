-- New courses: Igbo, Sesotho, Shona (src/features/learn/content/december-2026-v.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Igbo', '🇳🇬', 'ig'), ('Sesotho', '🇱🇸', 'st'), ('Shona', '🇿🇼', 'sn')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ig-start0', 'ig'), ('ig1', 'ig'), ('ig2', 'ig'), ('ig3', 'ig'), ('ig4', 'ig'), ('ig5', 'ig'), ('ig6', 'ig'), ('ig7', 'ig'), ('ig8', 'ig'), ('ig9', 'ig'), ('ig10', 'ig'), ('ig-exam-A1', 'ig'), ('st-start0', 'st'), ('st1', 'st'), ('st2', 'st'), ('st3', 'st'), ('st4', 'st'), ('st5', 'st'), ('st6', 'st'), ('st7', 'st'), ('st8', 'st'), ('st9', 'st'), ('st10', 'st'), ('st-exam-A1', 'st'), ('sn-start0', 'sn'), ('sn1', 'sn'), ('sn2', 'sn'), ('sn3', 'sn'), ('sn4', 'sn'), ('sn5', 'sn'), ('sn6', 'sn'), ('sn7', 'sn'), ('sn8', 'sn'), ('sn9', 'sn'), ('sn10', 'sn'), ('sn-exam-A1', 'sn')
on conflict (id) do nothing;
