/**
 * Sentences shown word by word (tappable examples, sentence building) are rows
 * of separate texts, so the row itself needs the direction of the language:
 * without it Arabic, Hebrew, Persian and Urdu sentences stood in reverse order.
 */
const RIGHT_TO_LEFT = /^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}\p{Script=Adlam}]/u;

const rtl = { direction: 'rtl' } as const;
const ltr = { direction: 'ltr' } as const;

/** Style for a row of words, by the first letter of the sentence. */
export function wordRow(text: string) {
  return RIGHT_TO_LEFT.test(text) ? rtl : ltr;
}
