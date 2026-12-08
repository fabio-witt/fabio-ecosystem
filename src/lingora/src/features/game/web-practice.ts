/**
 * XP from the free practice tools on grammarbay.com/practice (stored in the
 * browser under gb_tools_v1, see scripts/seo/build-tools.cjs) are welcomed in
 * the app as gems: 1 gem per 10 XP, at most 50 per claim. Only XP that were
 * not claimed before count, so the same practice never pays twice.
 *
 * Pure logic (no React Native) so it can be tested in Node.
 */
export const WEB_PRACTICE_KEY = 'gb_tools_v1';
export const WEB_PRACTICE_MAX_GEMS = 50;

/** The total XP stored by the practice tools (0 if missing or unreadable). */
export function readWebPracticeXp(raw: string | null | undefined): number {
  if (!raw) return 0;
  try {
    const xp = Number((JSON.parse(raw) as { xp?: unknown })?.xp);
    return Number.isFinite(xp) && xp > 0 ? Math.floor(xp) : 0;
  } catch {
    return 0;
  }
}

/** Gems for the XP not claimed yet; afterwards all current XP count as claimed. */
export function webPracticeGems(xp: number, claimedXp = 0): { gems: number; claimedXp: number } {
  const fresh = Math.max(0, xp - Math.max(0, claimedXp));
  return { gems: Math.min(WEB_PRACTICE_MAX_GEMS, Math.floor(fresh / 10)), claimedXp: Math.max(xp, claimedXp) };
}

/** Reads the practice XP in a browser on the same domain (0 in the native app). */
export function webPracticeXpHere(): number {
  try {
    return readWebPracticeXp(globalThis.localStorage?.getItem(WEB_PRACTICE_KEY));
  } catch {
    return 0;
  }
}
