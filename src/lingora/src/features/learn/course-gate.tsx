import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

import { ErrorState, LoadingState, Screen } from '@/components/ui';
import { t } from '@/lib/i18n';
import { reloadOnceForUpdate } from '@/lib/insights';

import { courseContentVersion, isCourseLoaded, loadCourseContent, onCourseContent } from './course-content';

/** React Compiler remembers results per input, so the version has to be one of them. */
function missingCourses(ids: string[], version: number) {
  return version < 0 ? '' : [...new Set(ids)].filter((id) => !isCourseLoaded(id)).sort().join(',');
}

/**
 * Downloads the content of these courses if needed. `version` changes when a
 * course arrives: pass it on to anything that is computed from course content.
 */
export function useCourseContent(ids: string[]) {
  const version = useSyncExternalStore(onCourseContent, courseContentVersion, courseContentVersion);
  const key = missingCourses(ids, version);
  const [failed, setFailed] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!key) return;
    let current = true;
    Promise.all(key.split(',').map(loadCourseContent)).catch((error: unknown) => {
      if (current && !reloadOnceForUpdate(error)) setFailed(key);
    });
    return () => { current = false; };
  }, [key, attempt]);
  return {
    version,
    ready: !key,
    failed: !!key && failed === key,
    retry: () => { setFailed(undefined); setAttempt((value) => value + 1); },
  };
}

/** Shows a screen once the content of its courses is there. */
export function CourseGate({ ids, children }: { ids: string[]; children: ReactNode }) {
  const { ready, failed, retry } = useCourseContent(ids);
  if (ready) return children;
  return (
    <Screen>
      {failed ? <ErrorState title={t('Course not available')} message={t('This course could not be loaded. Check your connection and try again.')} onRetry={retry} /> : <LoadingState />}
    </Screen>
  );
}
