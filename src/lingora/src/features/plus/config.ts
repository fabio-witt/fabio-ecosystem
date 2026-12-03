/**
 * GrammarBay Plus prices and checkout.
 *
 * Checkout uses Stripe Payment Links (no card data ever touches GrammarBay):
 * 1. Create one Payment Link in Stripe: GrammarBay Plus, 4.99 € per year (recurring).
 * 2. Paste its URL below (and the customer portal link at manageUrl).
 * 3. Deploy supabase/functions/stripe-webhook and set its two secrets
 *    (see docs/monetization.md). The webhook switches Plus on and off.
 *
 * While the links are empty the Plus page shows "coming soon" and nobody can pay.
 */
export const PLUS_CHECKOUT = {
  /** One plan only: GrammarBay Plus for 4.99 € a year (Stripe Payment Link, yearly subscription). */
  yearly: { url: 'https://buy.stripe.com/bJe5kDcKEck6fJW11w08g00', price: '4,99 €', per: 'year', monthly: 'less than 0,42 € a month' },
  /** Stripe customer portal link, so members can cancel themselves. */
  manageUrl: '',
} as const;

export const plusCheckoutReady = !!PLUS_CHECKOUT.yearly.url;

/**
 * Learning is never behind a paywall: every lesson, level and review is free,
 * with no daily limit. Plus sells extras (outfits, double gems, more AI
 * conversations). Set to plusCheckoutReady to bring the daily limit back.
 */
export const paywallActive = false;

/** Adds the user id (to grant Plus to the right account) and the email to a payment link. */
export function checkoutUrl(base: string, userId: string, email?: string | null) {
  const url = new URL(base);
  url.searchParams.set('client_reference_id', userId);
  if (email) url.searchParams.set('prefilled_email', email);
  return url.toString();
}

/** What Plus members get today. Only list benefits that really work. */
export const PLUS_BENEFITS: [icon: string, title: string, text: string][] = [
  ['🏴‍☠️', 'Exclusive pirate skins and gear', 'A golden captain’s coat, a diamond sabre, rainbow and snow-white parrots, the ship deck and more, only for Plus.'],
  ['💎', 'Double gems and season rewards', 'Every lesson, chest and season tier gives twice as much, so the shop fills up faster.'],
  ['🤖', '150 AI conversations a day', 'Role-play cafés, job interviews and more with gentle corrections (free: 10).'],
  ['✦', 'Plus badge on your profile', 'Show partners that you support GrammarBay.'],
];

/** Free vs Plus, for the comparison table. Learning itself is always free. */
export const PLAN_COMPARISON: [feature: string, free: string, plus: string][] = [
  ['All lessons from A1 to C2', '✓', '✓'],
  ['Word stations, reviews, level tests', '✓', '✓'],
  ['Partners, chats, forum, live rooms', '✓', '✓'],
  ['AI conversation partner', '10 a day', '150 a day'],
  ['Gems and season rewards', '×1', '×2'],
  ['Plus skins, gear and badge', '–', '✓'],
];
