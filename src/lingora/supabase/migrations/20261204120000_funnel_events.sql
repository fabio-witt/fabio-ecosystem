-- Finer funnel: onboarding steps, lesson opened / started / left, and
-- automatic reloads after an update.
alter table public.app_events drop constraint app_events_event_check;
alter table public.app_events add constraint app_events_event_check check (event = any (array[
  'onboarding_started', 'onboarding_completed', 'guest_started', 'account_created',
  'lesson_completed', 'exam_started', 'exam_passed', 'daily_review_completed',
  'word_station_passed', 'plus_viewed', 'checkout_started', 'donation_viewed',
  'partner_message_started', 'feedback_sent', 'save_progress_open', 'save_progress_later',
  'onboarding_step', 'lesson_opened', 'lesson_started', 'lesson_left', 'update_reload'
]));
