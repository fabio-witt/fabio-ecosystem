import { useMemo } from 'react';

import { courses, entriesForUnit, type Course } from '@/features/learn/catalog';
import { courseLevels, examId, passedLevels } from '@/features/learn/exams';
import { useLearnProgress } from '@/features/learn/progress';
import { t } from '@/lib/i18n';

import type { WardrobeItem } from './wardrobe';

/**
 * Culture rewards for the pirate: a course's final exam (its highest level)
 * unlocks the language's banner and, for many languages, a typical headwear.
 */
export function finalLevel(course: Course) {
  const levels = courseLevels(course);
  return levels[levels.length - 1];
}

export function useCultureRewards() {
  const progress = useLearnProgress();
  return useMemo(() => {
    const scores = progress.data;
    const passed = new Set(courses.filter((course) => {
      const level = finalLevel(course);
      return !!level && passedLevels(course, scores).includes(level);
    }).map((course) => course.id));
    // Courses you have started: their rewards are shown in the shop.
    const started = new Set(courses.filter((course) => course.units.some((unit) =>
      entriesForUnit(unit).some((entry) => scores?.[entry.id] !== undefined))
      || courseLevels(course).some((level) => scores?.[examId(course.id, level)] !== undefined)).map((course) => course.id));
    return {
      unlocked: (item: WardrobeItem) => !!item.course && passed.has(item.course),
      relevant: (item: WardrobeItem) => !!item.course && (passed.has(item.course) || started.has(item.course)),
    };
  }, [progress.data]);
}

export function courseName(id?: string) {
  const course = courses.find((item) => item.id === id);
  return course ? t(course.name) : id ?? '';
}

/** Display name of a wardrobe item; banners are named after their language. */
export function itemName(item: WardrobeItem) {
  return item.slot === 'banner' ? t('{language} banner', { language: courseName(item.course) }) : t(item.name);
}
