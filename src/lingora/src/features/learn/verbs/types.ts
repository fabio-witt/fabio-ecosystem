/** One tense: a name, a short hint and person → form rows. */
export type VerbTense = { name: string; hint?: string; rows: [person: string, form: string][] };

/** Everything shown on a verb's page. */
export type VerbTables = {
  infinitive: string;
  meaning: string;
  /** Short facts like participle and gerund. */
  extra: [label: string, value: string][];
  tenses: VerbTense[];
};

/** The verb book of one course language. */
export type VerbBook = {
  /** The most used verbs, most frequent first: infinitive and English meaning. */
  verbs: [infinitive: string, meaning: string][];
  conjugate: (infinitive: string) => VerbTables;
  /** Words that are also common non-verbs and must not count as “learned” (como, para …). */
  ambiguous?: string[];
  /** Languages without spaces (Japanese): look for forms inside the text. */
  matchInside?: boolean;
};
