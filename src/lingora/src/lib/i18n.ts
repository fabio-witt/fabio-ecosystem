/**
 * App language (English, German, Russian, Spanish, Ukrainian or Arabic) for buttons, hints and messages.
 *
 * Texts are written in English in the code and wrapped in t(). The English
 * text is the key: src/i18n/de.ts, ru.ts, es.ts, uk.ts and ar.ts map it to the other
 * languages. A text without an entry simply stays English, so nothing breaks while translations grow.
 * Lesson explanations have their own dictionaries: src/i18n/course/ (see course-localize.ts).
 */
import { useCallback, useSyncExternalStore } from 'react';

import { ar } from '../i18n/ar';
import { de } from '../i18n/de';
import { es } from '../i18n/es';
import { ru } from '../i18n/ru';
import { uk } from '../i18n/uk';

export type UiLanguage = 'en' | 'de' | 'ru' | 'es' | 'uk' | 'ar';
export const uiLanguages: { id: UiLanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'de', label: 'Deutsch' },
  { id: 'ru', label: 'Русский' },
  { id: 'es', label: 'Español' },
  { id: 'uk', label: 'Українська' },
  { id: 'ar', label: 'العربية' },
];

const dictionaries: Record<Exclude<UiLanguage, 'en'>, Record<string, string>> = { de, ru, es, uk, ar };

export function isUiLanguage(value: unknown): value is UiLanguage {
  return value === 'en' || value === 'de' || value === 'ru' || value === 'es' || value === 'uk' || value === 'ar';
}

const storageKey = 'lingora.ui.language';
const listeners = new Set<() => void>();
let memory: UiLanguage | null = null;

function deviceLanguage(): UiLanguage {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale ?? '';
    const code = locale.toLowerCase();
    if (code.startsWith('de') || code.startsWith('gsw')) return 'de';
    if (code.startsWith('ru')) return 'ru';
    if (code.startsWith('es')) return 'es';
    if (code.startsWith('uk')) return 'uk';
    if (code.startsWith('ar')) return 'ar';
    return 'en';
  } catch {
    return 'en';
  }
}

/**
 * Links from the website carry the reader's language (?ui=uk). It wins over the
 * browser language, so a Ukrainian page never opens the app in Russian just
 * because the browser is set to Russian. It is saved like a manual choice.
 */
function linkLanguage(): UiLanguage | null {
  try {
    const value = new URLSearchParams(globalThis.location?.search ?? '').get('ui');
    return isUiLanguage(value) ? value : null;
  } catch {
    return null;
  }
}

const fromLink = linkLanguage();
if (fromLink) {
  memory = fromLink;
  try {
    globalThis.localStorage?.setItem(storageKey, fromLink);
  } catch {
    // Applies for this session only.
  }
}

export function getUiLanguage(): UiLanguage {
  if (memory) return memory;
  try {
    const saved = globalThis.localStorage?.getItem(storageKey);
    if (isUiLanguage(saved)) return saved;
  } catch {
    // Fall back to the device language.
  }
  return deviceLanguage();
}

export function setUiLanguage(language: UiLanguage) {
  memory = language;
  try {
    globalThis.localStorage?.setItem(storageKey, language);
  } catch {
    // Applies for this session only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Arabic is written right to left; the layout follows the app language. */
export function isRtl(language: UiLanguage = getUiLanguage()) {
  return language === 'ar';
}

/** Runs when the app language changes (e.g. to switch course explanations). */
export function onUiLanguageChange(listener: () => void) {
  return subscribe(listener);
}

/** Translates outside of components, e.g. in notifications. */
export function translate(text: string, vars?: Record<string, string | number>, language = getUiLanguage()) {
  const base = language === 'en' ? text : dictionaries[language]?.[text] ?? text;
  if (!vars) return base;
  return base.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

/**
 * Translates a UI text into the current app language. The root layout
 * remounts the app when the language changes, so plain calls stay current.
 */
export function t(text: string, vars?: Record<string, string | number>) {
  return translate(text, vars);
}

/** Current app language and t(), re-rendering when the language changes. */
export function useT() {
  const language = useSyncExternalStore(subscribe, getUiLanguage, getUiLanguage);
  const t = useCallback(
    (text: string, vars?: Record<string, string | number>) => translate(text, vars, language),
    [language],
  );
  return { t, language };
}
