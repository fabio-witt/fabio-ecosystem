-- The daily goal is no longer shown in the app: one new lesson (10 XP) keeps the streak.
alter table public.user_statistics alter column daily_goal_xp set default 10;
update public.user_statistics set daily_goal_xp = 10 where daily_goal_xp <> 10;
