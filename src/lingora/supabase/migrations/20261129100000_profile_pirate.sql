-- Everyone has their own pirate. Its look and worn items are shown to other
-- members as the profile picture when there is no photo. Only item ids and
-- look settings are stored here; gems and progress stay in synced_state.
alter table public.profiles add column if not exists pirate jsonb;

alter table public.profiles drop constraint if exists profiles_pirate_shape;
alter table public.profiles add constraint profiles_pirate_shape check (
  pirate is null or (
    jsonb_typeof(pirate) = 'object'
    and pg_column_size(pirate) <= 2048
  )
);
