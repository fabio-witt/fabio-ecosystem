import { Platform } from 'react-native';

import { isRtl, type UiLanguage } from './i18n';

let styleAdded = false;
/**
 * Arabic runs right to left. On the web the page direction follows the app
 * language, so rows, margins and text alignment flip like in any Arabic app.
 * Course content (German, Spanish, …) stays left to right: react-native-web
 * gives every text block dir="auto", so it takes its direction from its own
 * letters and “Wie geht’s?” never turns into “?Wie geht’s”. Inputs do the same.
 */
export function applyTextDirection(language: UiLanguage) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  const root = document.documentElement;
  const rtl = isRtl(language);
  root.dir = rtl ? 'rtl' : 'ltr';
  root.lang = language;
  if (!styleAdded) {
    styleAdded = true;
    const style = document.createElement('style');
    style.textContent = 'html[dir="rtl"] input, html[dir="rtl"] textarea { unicode-bidi: plaintext; }';
    document.head.appendChild(style);
  }
}
