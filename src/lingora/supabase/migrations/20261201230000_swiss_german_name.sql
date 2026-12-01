-- The Zurich German course is now "Swiss German": one course for German-speaking
-- Switzerland, taught in the Zurich variety, with Bern, Valais and Grisons sub-courses.
update public.languages set name = 'Swiss German', native_name = 'Schwiizerdütsch'
where language_code = 'gsw';
