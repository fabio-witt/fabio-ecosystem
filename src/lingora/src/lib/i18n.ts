/**
 * App language (English, German, Russian, Spanish, Ukrainian or Arabic) for buttons, hints and messages.
 *
 * Texts are written in English in the code and wrapped in t(). The English
 * text is the key: src/i18n/de.ts, ru.ts, es.ts, uk.ts and ar.ts map it to the other
 * languages. A text without an entry simply stays English, so nothing breaks while translations grow.
 * Lesson explanations have their own dictionaries: src/i18n/course/ (see course-localize.ts).
 */
import { useCallback, useEffect, useSyncExternalStore } from 'react';


export type UiLanguage = 'en' | 'de' | 'ru' | 'es' | 'uk' | 'ar';
export const uiLanguages: { id: UiLanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'de', label: 'Deutsch' },
  { id: 'ru', label: 'Русский' },
  { id: 'es', label: 'Español' },
  { id: 'uk', label: 'Українська' },
  { id: 'ar', label: 'العربية' },
];

type Dictionary = Record<string, string>;
type CourseDictionary = Dictionary;

/**
 * Dictionaries are loaded on demand (one file per language), so the app does
 * not download every language on its first start. English needs none.
 */
const dictionaries: Partial<Record<Exclude<UiLanguage, 'en'>, Dictionary>> = {};
const uiLoaders: Record<Exclude<UiLanguage, 'en'>, () => Promise<Dictionary>> = {
  de: () => import('../i18n/de').then((m) => m.de),
  ru: () => import('../i18n/ru').then((m) => m.ru),
  es: () => import('../i18n/es').then((m) => m.es),
  uk: () => import('../i18n/uk').then((m) => m.uk),
  ar: () => import('../i18n/ar').then((m) => m.ar),
};

/** Course explanations per course and app language (see course-texts.ts). */
const courseLoaders: Record<string, Partial<Record<UiLanguage, () => Promise<CourseDictionary>>>> = {
  de: {
    ru: () => import('../i18n/course/ru').then((m) => m.ru),
    uk: () => import('../i18n/course/uk').then((m) => m.uk),
  },
};
const courseDictionaries: Record<string, Partial<Record<UiLanguage, CourseDictionary>>> = {};

/** Courses that have explanations in this language, loaded or not. */
export function hasCourseTexts(courseId: string, language: UiLanguage) {
  return !!courseLoaders[courseId]?.[language];
}

/** A loaded course dictionary (undefined: not translated or not loaded yet). */
export function loadedCourseDictionary(courseId: string, language: string) {
  return courseDictionaries[courseId]?.[language as UiLanguage];
}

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

const loaded = new Set<UiLanguage>(['en']);
const loading = new Map<UiLanguage, Promise<void>>();
/** Grows with every loaded language, so caches built from course texts refresh. */
let loadVersion = 0;
export const textsVersion = () => loadVersion;

export function isUiLanguageLoaded(language: UiLanguage = getUiLanguage()) {
  return loaded.has(language);
}

/** Loads the app texts and course explanations of one language (once). */
export function loadUiLanguage(language: UiLanguage): Promise<void> {
  if (loaded.has(language)) return Promise.resolve();
  const running = loading.get(language);
  if (running) return running;
  const job = (async () => {
    const tasks: Promise<unknown>[] = [];
    if (language !== 'en') tasks.push(uiLoaders[language]().then((dictionary) => { dictionaries[language] = dictionary; }));
    for (const [courseId, byLanguage] of Object.entries(courseLoaders)) {
      const loader = byLanguage[language];
      if (loader) tasks.push(loader().then((dictionary) => { (courseDictionaries[courseId] ??= {})[language] = dictionary; }));
    }
    // A failed download leaves English in place; the next start tries again.
    await Promise.allSettled(tasks);
    loaded.add(language);
    loading.delete(language);
    loadVersion++;
    listeners.forEach((listener) => listener());
  })();
  loading.set(language, job);
  return job;
}

export function setUiLanguage(language: UiLanguage) {
  // Keep showing the current language until the new one has arrived.
  memory = getUiLanguage();
  try {
    globalThis.localStorage?.setItem(storageKey, language);
  } catch {
    // Applies for this session only.
  }
  void loadUiLanguage(language).then(() => {
    memory = language;
    listeners.forEach((listener) => listener());
  });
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

const loadedSnapshot = () => isUiLanguageLoaded();

/** True once the texts of the app language are there; starts loading them if needed. */
export function useUiLanguageReady() {
  const ready = useSyncExternalStore(subscribe, loadedSnapshot, loadedSnapshot);
  const language = useSyncExternalStore(subscribe, getUiLanguage, getUiLanguage);
  useEffect(() => { void loadUiLanguage(language); }, [language]);
  return ready;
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
