/** Weekly recap from the answer log: pure, so it is tested in Node. */
export type AnswerRow = { entry_id: string; correct: boolean; created_at: string };
export type WeekRecap = { answers: number; correctPercent: number; days: number; rules: number };

const day = 86_400_000;

export function weekRecap(rows: readonly AnswerRow[], now: number, timeZoneOffsetMinutes = 0): WeekRecap {
  const since = now - 7 * day;
  const recent = rows.filter((row) => { const at = Date.parse(row.created_at); return at > since && at <= now; });
  const localDay = (iso: string) => Math.floor((Date.parse(iso) - timeZoneOffsetMinutes * 60_000) / day);
  const correct = recent.filter((row) => row.correct).length;
  return {
    answers: recent.length,
    correctPercent: recent.length ? Math.round((correct / recent.length) * 100) : 0,
    days: new Set(recent.map((row) => localDay(row.created_at))).size,
    rules: new Set(recent.map((row) => row.entry_id)).size,
  };
}

/** Enough to be worth showing: a few answers this week. */
export const RECAP_MIN_ANSWERS = 10;
