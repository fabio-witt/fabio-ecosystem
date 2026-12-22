-- New courses: Kazakh, Uzbek, Esperanto (src/features/learn/content/december-2026-m.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Kazakh', '🇰🇿', 'kk'), ('Uzbek', '🇺🇿', 'uz'), ('Esperanto', '💚', 'eo')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('kk-start0', 'kk'), ('kk1', 'kk'), ('kk2', 'kk'), ('kk3', 'kk'), ('kk4', 'kk'), ('kk5', 'kk'), ('kk6', 'kk'), ('kk7', 'kk'), ('kk8', 'kk'), ('kk9', 'kk'), ('kk10', 'kk'), ('kk-exam-A1', 'kk'), ('uz-start0', 'uz'), ('uz1', 'uz'), ('uz2', 'uz'), ('uz3', 'uz'), ('uz4', 'uz'), ('uz5', 'uz'), ('uz6', 'uz'), ('uz7', 'uz'), ('uz8', 'uz'), ('uz9', 'uz'), ('uz10', 'uz'), ('uz-exam-A1', 'uz'), ('eo-start0', 'eo'), ('eo1', 'eo'), ('eo2', 'eo'), ('eo3', 'eo'), ('eo4', 'eo'), ('eo5', 'eo'), ('eo6', 'eo'), ('eo7', 'eo'), ('eo8', 'eo'), ('eo9', 'eo'), ('eo10', 'eo'), ('eo-exam-A1', 'eo')
on conflict (id) do nothing;
