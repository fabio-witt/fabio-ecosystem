/**
 * Two products, one app: GrammarBay (playful, with the pirate, gems, quests
 * and islands) and Linguaprax (the same courses for companies and serious
 * learners, calm and without game elements). The brand is chosen at build
 * time with EXPO_PUBLIC_BRAND=linguaprax; the default is GrammarBay.
 * Lessons, accounts and progress are shared: both use the same catalog and
 * the same Supabase project.
 */
export type BrandId = 'grammarbay' | 'linguaprax';

const id: BrandId = process.env.EXPO_PUBLIC_BRAND === 'linguaprax' ? 'linguaprax' : 'grammarbay';

export const brand = {
  id,
  name: id === 'linguaprax' ? 'Linguaprax' : 'GrammarBay',
  /** Pirate, gems, quests, leagues, islands, confetti. Off for Linguaprax. */
  gamified: id === 'grammarbay',
  tagline: id === 'linguaprax'
    ? 'Structured language training for teams and professionals.'
    : 'Learn languages. Connect cultures.',
} as const;

/** Replaces the product name in a UI text when the app runs as another brand. */
export function withBrandName(text: string) {
  if (brand.id === 'grammarbay') return text;
  // "GrammarFirst" alone is the label of the learning area (Learn tab, lesson header).
  return text === 'GrammarFirst' ? brand.name : text.replace(/GrammarBay/g, brand.name);
}
