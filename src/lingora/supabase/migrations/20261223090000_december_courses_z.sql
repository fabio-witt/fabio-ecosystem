-- New courses: Ilocano, Bambara, Tongan (src/features/learn/content/december-2026-z.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Ilocano', '🇵🇭', 'ilo'), ('Bambara', '🇲🇱', 'bm'), ('Tongan', '🇹🇴', 'to')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ilo-start0', 'ilo'), ('ilo1', 'ilo'), ('ilo2', 'ilo'), ('ilo3', 'ilo'), ('ilo4', 'ilo'), ('ilo5', 'ilo'), ('ilo6', 'ilo'), ('ilo7', 'ilo'), ('ilo8', 'ilo'), ('ilo9', 'ilo'), ('ilo10', 'ilo'), ('ilo-exam-A1', 'ilo'), ('bm-start0', 'bm'), ('bm1', 'bm'), ('bm2', 'bm'), ('bm3', 'bm'), ('bm4', 'bm'), ('bm5', 'bm'), ('bm6', 'bm'), ('bm7', 'bm'), ('bm8', 'bm'), ('bm9', 'bm'), ('bm10', 'bm'), ('bm-exam-A1', 'bm'), ('to-start0', 'to'), ('to1', 'to'), ('to2', 'to'), ('to3', 'to'), ('to4', 'to'), ('to5', 'to'), ('to6', 'to'), ('to7', 'to'), ('to8', 'to'), ('to9', 'to'), ('to10', 'to'), ('to-exam-A1', 'to')
on conflict (id) do nothing;
