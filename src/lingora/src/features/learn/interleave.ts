/**
 * Interleaving: practise similar rules mixed instead of in blocks. Keeps the due
 * order, but never puts two cards of the same rule next to each other while
 * another rule is still waiting. Pure, so it is tested in Node.
 */
export function interleave<T extends { entryId: string }>(cards: readonly T[]): T[] {
  const left = [...cards];
  const out: T[] = [];
  while (left.length) {
    const previous = out[out.length - 1]?.entryId;
    const i = left.findIndex(card => card.entryId !== previous);
    out.push(...left.splice(i === -1 ? 0 : i, 1));
  }
  return out;
}
