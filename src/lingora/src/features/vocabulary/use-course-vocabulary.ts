import { useMemo } from 'react';

import { useGame } from '@/features/game/store';
import type { Course } from '@/features/learn/catalog';
import { useLearnProgress } from '@/features/learn/progress';

import { collectVocabulary } from './learned';

/** Every word of the finished lessons of a course plus the words saved on this device. */
export function useCourseVocabulary(course: Course | undefined) {
  const progress = useLearnProgress().data;
  const stored = useGame().state.learnedWords;
  return useMemo(() => {
    if (!course) return [];
    return collectVocabulary(course, (id) => progress?.[id] !== undefined, stored?.[course.id] ?? []);
  }, [course, progress, stored]);
}
