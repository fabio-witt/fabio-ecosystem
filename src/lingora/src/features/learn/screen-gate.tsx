import { useState, type ReactNode } from 'react';

import { useDeviceState } from '@/lib/device-state';
import { useSession } from '@/providers/session-provider';

import { useActiveCourse } from './active-course';
import { courses, findLesson } from './catalog';
import { CourseGate } from './course-gate';
import { reviewCourseIds, type ReviewState } from './practice-review';

const text = (value: unknown) => (typeof value === 'string' ? value : undefined);
/** Screens that build their questions from mistakes and words of every course. */
const reviewScreens = new Set(['daily-review', 'practice-review', 'mistake-workshop']);
/** Screens that fall back to the first course without a choice. */
const gameScreens = new Set(['daily-circuit', 'duel', 'sprint']);
/** Screens without course content: they never wait. */
const plainScreens = new Set(['(tabs)', 'login', 'register', 'forgot-password', 'auth/callback', 'reset-password', 'onboarding', 'start-course',
  'privacy', 'terms', 'imprint', 'support', 'community-guidelines', 'account-check', 'settings', 'chat/[id]', 'group-chat/[id]']);

/**
 * Around every screen: the courses it works with (from the link, or the
 * active one) are downloaded before it opens, so screens can read lessons
 * and exercises directly.
 */
export function ScreenGate({ name, params, children }: { name: string; params?: object; children: ReactNode }) {
  if (plainScreens.has(name)) return children;
  return <ContentGate name={name} params={(params ?? {}) as Record<string, unknown>}>{children}</ContentGate>;
}

function ContentGate({ name, params, children }: { name: string; params: Record<string, unknown>; children: ReactNode }) {
  const { user } = useSession();
  const { course: active } = useActiveCourse();
  const [review] = useDeviceState<ReviewState | null>(user?.id, 'practice-review', null);
  // Only when the screen opens: choosing another course later must not close it.
  const [atStart] = useState(() => [
    ...(active ? [active.id] : gameScreens.has(name) ? [courses[0].id] : []),
    ...(reviewScreens.has(name) && review ? reviewCourseIds(review) : []),
  ]);
  const linked = [text(params.course), text(params.courseId)].filter((id) => courses.some((course) => course.id === id)) as string[];
  const lesson = name.startsWith('lesson') || name === 'practice-review' ? text(params.id) ?? text(params.lesson) : undefined;
  const ofLesson = lesson ? findLesson(lesson)?.course.id : undefined;
  return <CourseGate ids={[...atStart, ...linked, ...(ofLesson ? [ofLesson] : [])]}>{children}</CourseGate>;
}
