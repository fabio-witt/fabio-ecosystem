import { useCallback } from 'react';

import { useMyProfile } from '@/features/profile/api';
import { useDeviceState } from '@/lib/device-state';
import { useSession } from '@/providers/session-provider';

import { courses, type Course } from './catalog';
import { useCourseContent } from './course-gate';
import { courseForLanguage } from './next-lesson';

/** `version` (of the course content) only makes sure the lookup is repeated. */
function courseById(id: string | null, version: number): Course | undefined {
  return version < 0 ? undefined : courses.find((item) => item.id === id);
}

type Stored = { courseId: string | null; browsing: boolean };

/**
 * The course someone is learning right now. Shared by the Learn tab, the
 * language picker on Home and the flag in the top left corner.
 * Without a choice yet, it is the first learning language from the profile.
 */
export function useActiveCourse() {
  const { user } = useSession();
  const [stored, setStored] = useDeviceState<Stored | null>(user?.id, 'active-course', null);
  const languages = useMyProfile().data?.languages;
  const fromProfile = languages
    ?.filter((language) => language.type === 'learning')
    .map((language) => courseForLanguage(language.name))
    .find(Boolean);
  const courseId = stored ? stored.courseId : fromProfile?.id ?? null;
  // The course object is replaced when its content arrives, so it is looked up per version.
  const { version, ready } = useCourseContent(courseId ? [courseId] : []);
  const course = courseById(courseId, version);

  const choose = useCallback((id: string) => setStored({ courseId: id, browsing: false }), [setStored]);
  const browse = useCallback((browsing: boolean) => setStored((current) => ({
    courseId: current ? current.courseId : courseId, browsing,
  })), [setStored, courseId]);

  return { course, ready, browsing: stored?.browsing ?? false, choose, browse };
}
