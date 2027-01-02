/**
 * The bare meaning of an example sentence. Some translations carry a note:
 * the pronunciation ("jamón" → "ham: j like a strong h") or the romanization
 * ("вода" → "vada: water"). That helps while reading, but in a question it
 * reads oddly and gives the answer away.
 */
const NOTE_LESSONS = new Set(['liv-g14', 'chr-g14']);

export function bareMeaning(text: string, meaning: string, lessonId: string) {
  const parts = /^([^:“"]{1,120}): (\S.*)$/su.exec(meaning);
  if (!parts || text.includes(': ')) return meaning;
  // Sounds lessons and a few others: meaning first, then the note.
  if (/\p{Script=Latin}/u.test(text)) {
    const noted = NOTE_LESSONS.has(lessonId) || (lessonId.endsWith('-start1') && !lessonId.startsWith('en-'));
    return noted ? parts[1] : meaning;
  }
  // Other scripts: romanization first, then the meaning (not "Cantonese: …").
  return /\p{Script=Latin}/u.test(parts[1]) && !/^(?:Mandar|Canton|Kanton)/i.test(parts[1]) ? parts[2] : meaning;
}
