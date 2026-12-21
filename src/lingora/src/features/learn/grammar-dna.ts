/**
 * Grammar DNA, first version: how well each grammar rule of a course is held.
 *
 * Honest on purpose: no made-up percentages. A rule is
 *   new    – not practised yet,
 *   due    – a mistake on it is due again (spaced repetition says: now),
 *   shaky  – practised, but under three stars or with mistakes not yet held,
 *   solid  – three stars and every mistake on it remembered in later reviews.
 * A mistake counts as held (overcome) once it was answered right in two
 * spaced reviews (stage ≥ 2), not just once right after the error.
 */
export type RuleState = 'new' | 'due' | 'shaky' | 'solid';
export type MistakeLike = { entryId: string; dueAt: number; stage: number };
export type RuleSignal = { state: RuleState; open: number; due: number; overcome: number };

export const HELD_STAGE = 2;
/** Below this many practised rules the picture is still rough. */
export const ENOUGH_RULES = 3;

export function ruleSignal(score: number | undefined, mistakes: MistakeLike[], now: number): RuleSignal {
  const open = mistakes.filter((card) => card.stage < HELD_STAGE).length;
  const due = mistakes.filter((card) => card.dueAt <= now).length;
  const overcome = mistakes.length - open;
  let state: RuleState;
  if (score === undefined && mistakes.length === 0) state = 'new';
  else if (due > 0) state = 'due';
  else if (open > 0 || score === undefined || score < 100 /* three stars */) state = 'shaky';
  else state = 'solid';
  return { state, open, due, overcome };
}

export type GrammarDna = {
  signals: Map<string, RuleSignal>;
  counts: Record<RuleState, number>;
  practised: number;
  enoughData: boolean;
  /** The rule with the most mistakes still to hold – the best five minutes. */
  focus?: { id: string; open: number; due: number };
  overcome: number;
};

export function grammarDna(ruleIds: string[], scores: Record<string, number> | undefined, mistakes: MistakeLike[], now: number): GrammarDna {
  const byRule = new Map<string, MistakeLike[]>();
  for (const card of mistakes) byRule.set(card.entryId, [...(byRule.get(card.entryId) ?? []), card]);
  const signals = new Map<string, RuleSignal>();
  const counts: Record<RuleState, number> = { new: 0, due: 0, shaky: 0, solid: 0 };
  let focus: GrammarDna['focus'];
  let overcome = 0;
  for (const id of ruleIds) {
    const signal = ruleSignal(scores?.[id], byRule.get(id) ?? [], now);
    signals.set(id, signal);
    counts[signal.state] += 1;
    overcome += signal.overcome;
    const weight = signal.open + signal.due;
    if (weight > 0 && (!focus || weight > focus.open + focus.due)) focus = { id, open: signal.open, due: signal.due };
  }
  const practised = ruleIds.length - counts.new;
  return { signals, counts, practised, enoughData: practised >= ENOUGH_RULES, focus, overcome };
}

export type Forecast = { today: number; tomorrow: number; week: number; month: number };

/**
 * Review forecast (as in Anki): how many reviews are due today, tomorrow and
 * in the next 7 and 30 days. Today includes everything overdue. Counts are
 * cumulative: week includes today and tomorrow.
 */
export function reviewForecast(dueTimes: number[], now: number): Forecast {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const day = 86_400_000;
  const endOf = (days: number) => start.getTime() + days * day;
  const count = (end: number, from = -Infinity) => dueTimes.filter((time) => time >= from && time < end).length;
  return { today: count(endOf(1)), tomorrow: count(endOf(2), endOf(1)), week: count(endOf(7)), month: count(endOf(30)) };
}

/** Gems for a rule that turns solid: rewards being able to do it, not only practising. */
export const MASTERY_GEMS = 20;

/**
 * After one review answer: did the rule just turn solid?
 * `reviewed` is the card's new schedule (stage, dueAt) after the answer.
 */
export function turnsSolid(
  score: number | undefined,
  ruleMistakes: (MistakeLike & { key: string })[],
  reviewedKey: string,
  reviewed: { stage: number; dueAt: number },
  now: number,
): boolean {
  const before = ruleSignal(score, ruleMistakes, now).state;
  const after = ruleSignal(score, ruleMistakes.map((card) => (card.key === reviewedKey ? { ...card, ...reviewed } : card)), now).state;
  return before !== 'solid' && after === 'solid';
}
