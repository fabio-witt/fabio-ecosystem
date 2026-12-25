/**
 * Which courses have their content (rules, examples, exercises) on the device.
 *
 * On phones, in tests and in scripts every course is built in. The web app
 * starts with an index of all courses (names, levels, lesson titles) and
 * downloads the content of a course when it is opened (catalog.web.ts).
 *
 * Pure state without React, so it can be used everywhere.
 */
type Loader = (id: string) => Promise<void>;

let load: Loader | undefined;
let version = 0;
const loaded = new Set<string>();
const loading = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

/** Switches from "everything is built in" to downloading per course (web). */
export function setCourseLoader(loader: Loader) {
  load = loader;
}

export function isCourseLoaded(id: string) {
  return !load || loaded.has(id);
}

/** Changes whenever a course arrived. */
export function courseContentVersion() {
  return version;
}

export function onCourseContent(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Downloads a course once; a failed download can be tried again. */
export function loadCourseContent(id: string): Promise<void> {
  if (!load || loaded.has(id)) return Promise.resolve();
  let promise = loading.get(id);
  if (!promise) {
    promise = load(id).then(() => {
      loaded.add(id);
      version++;
      listeners.forEach((listener) => listener());
    }).finally(() => { loading.delete(id); });
    loading.set(id, promise);
  }
  return promise;
}
