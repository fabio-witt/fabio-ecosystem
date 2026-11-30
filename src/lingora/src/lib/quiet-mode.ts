/**
 * Quiet mode: for the train, the office or late at night. No audio plays on
 * its own, listening questions show their text instead, and microphone
 * buttons are hidden. Speaking is always optional; this also makes listening
 * optional. Stored on the device.
 */
import { useSyncExternalStore } from 'react';

const storageKey = 'grammarbay.quiet';
const listeners = new Set<() => void>();
let memory: boolean | null = null;

export function isQuiet(): boolean {
  if (memory !== null) return memory;
  try {
    memory = globalThis.localStorage?.getItem(storageKey) === '1';
  } catch {
    memory = false;
  }
  return memory;
}

export function setQuiet(quiet: boolean) {
  memory = quiet;
  try {
    globalThis.localStorage?.setItem(storageKey, quiet ? '1' : '0');
  } catch {
    // Applies for this session only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** The current setting, re-rendering when it changes. */
export function useQuiet() {
  return useSyncExternalStore(subscribe, isQuiet, isQuiet);
}
