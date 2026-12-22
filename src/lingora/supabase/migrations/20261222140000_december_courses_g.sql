-- New courses: Persian, Lithuanian, Slovenian (src/features/learn/content/december-2026-g.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Persian', '🇮🇷', 'fa'), ('Lithuanian', '🇱🇹', 'lt'), ('Slovenian', '🇸🇮', 'sl')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('fa-start0', 'fa'), ('fa1', 'fa'), ('fa2', 'fa'), ('fa3', 'fa'), ('fa4', 'fa'), ('fa5', 'fa'), ('fa6', 'fa'), ('fa7', 'fa'), ('fa8', 'fa'), ('fa9', 'fa'), ('fa10', 'fa'), ('fa-exam-A1', 'fa'), ('lt-start0', 'lt'), ('lt1', 'lt'), ('lt2', 'lt'), ('lt3', 'lt'), ('lt4', 'lt'), ('lt5', 'lt'), ('lt6', 'lt'), ('lt7', 'lt'), ('lt8', 'lt'), ('lt9', 'lt'), ('lt10', 'lt'), ('lt-exam-A1', 'lt'), ('sl-start0', 'sl'), ('sl1', 'sl'), ('sl2', 'sl'), ('sl3', 'sl'), ('sl4', 'sl'), ('sl5', 'sl'), ('sl6', 'sl'), ('sl7', 'sl'), ('sl8', 'sl'), ('sl9', 'sl'), ('sl10', 'sl'), ('sl-exam-A1', 'sl')
on conflict (id) do nothing;
