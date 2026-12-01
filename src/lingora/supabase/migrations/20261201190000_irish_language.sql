-- The Irish course (id 'ga') had no row in public.languages, so Irish could not
-- be chosen in onboarding, the Pirate Bay or the partner search.
insert into public.languages (name, flag_emoji, language_code)
select 'Irish', '🇮🇪', 'ga'
where not exists (select 1 from public.languages where language_code = 'ga' or name = 'Irish');
