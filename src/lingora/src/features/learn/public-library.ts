/**
 * Links from the app to the public grammar library (grammarbay.com/grammar/),
 * built by scripts/seo/build-grammar-pages.cjs. Uses the same address rules:
 * a language has its own page when it has at least three rules.
 */
import { Linking, Platform } from 'react-native';

import type { Course } from './catalog';
import { libraryPath } from './public-library-path';

export { libraryPath };

export function openLibrary(course?: Course) {
  const target = libraryPath(course);
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.location.href = new URL(target, window.location.origin).href;
    return;
  }
  void Linking.openURL(`https://grammarbay.com${target}`);
}
