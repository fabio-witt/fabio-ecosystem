/**
 * GrammarBay has two modes, chosen by each learner in Settings (or on the
 * home screen):
 *
 * - play: the playful app with the pirate, gems, quests, islands and confetti.
 * - work: GrammarBay Professional – the same lessons in a calm, dark design
 *   without game elements, for work and serious study.
 *
 * The choice is stored on the device. Changing it rebuilds every screen (see
 * app/_layout.tsx), so components can read `brand.gamified` while rendering.
 */
import { useCallback, useSyncExternalStore } from 'react';

export type AppMode = 'play' | 'work';

const storageKey = 'grammarbay.mode';
const listeners = new Set<() => void>();
let memory: AppMode | null = null;

export function getAppMode(): AppMode {
  if (memory) return memory;
  try {
    // A link can open a mode directly: grammarbay.com/?mode=work (for companies) or ?mode=play.
    const fromLink = new URLSearchParams(globalThis.location?.search ?? '').get('mode');
    if (fromLink === 'play' || fromLink === 'work') {
      globalThis.localStorage?.setItem(storageKey, fromLink);
      return (memory = fromLink);
    }
    const saved = globalThis.localStorage?.getItem(storageKey);
    if (saved === 'play' || saved === 'work') return (memory = saved);
  } catch {
    // Storage blocked: playful by default.
  }
  return 'play';
}

export function setAppMode(mode: AppMode) {
  memory = mode;
  try {
    globalThis.localStorage?.setItem(storageKey, mode);
  } catch {
    // Applies for this session only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** The current mode, re-rendering when it changes. */
export function useAppMode() {
  const mode = useSyncExternalStore(subscribe, getAppMode, getAppMode);
  const toggle = useCallback(() => setAppMode(getAppMode() === 'play' ? 'work' : 'play'), []);
  return { mode, setMode: setAppMode, toggle };
}

export const brand = {
  name: 'GrammarBay',
  /** Pirate, gems, hearts, quests, leagues, islands, confetti. Off in Professional mode. */
  get gamified() { return getAppMode() === 'play'; },
  get professional() { return getAppMode() === 'work'; },
};
