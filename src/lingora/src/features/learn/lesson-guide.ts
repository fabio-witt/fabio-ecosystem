/**
 * More examples for every lesson, taken from the lesson's own exercises, so
 * each example belongs to exactly this language and this rule.
 */
import type { Exercise, Lesson } from './catalog';

const clean = (text: string) => text.replace(/\s*[→=…]\s*$/u, '').replace(/^[“"„«]|[”"“»]$/gu, '').trim();

// Answers and prompts that talk about the language ("Formal letter closing",
// "southern dialect", "the accusative") are not translations.
const LABEL = /^(?:formal|informal|standard|typical|spoken|written|everyday|colloquial|classical|literary|polite|honorific|humble|neutral|short|main clause|same subject|letter|main|best|plain|active|real|unreal|feminine|masculine|plural|nynorsk|bokmål)\b(?=.*\b(?:form|clause|opening|closing|greeting|question|order|style|word|you|“|subject|synonym|equivalent|spelling|title|address|name|coinage|loan|passive|“?if))|\b(?:accusative|dative|genitive|nominative|ergative|vocative|subjunctive|infinitive|aorist|participle|transgressive|dialect|suffix|prefix|particle|classifier|diminutive|pronoun|pronunciation|ending|equivalent|synonym|nynorsk|word for|form of|script|consonants?|tense|marker|copula|clause)\b|^\+|^(?:after|with|without) “|^(?:a|the) (?:noun|verb|place|person|question|letter)$/iu;

/**
 * More example sentences with their meaning, taken from the lesson's own
 * exercises: build answers (sentence + prompt), "“X” means…" questions,
 * "Meaning →" questions and matching pairs. Examples already shown are skipped.
 */
export function extraExamples(lesson: Lesson, limit = 6): [string, string][] {
  const seen = new Set(lesson.examples.map(([text]) => text.toLowerCase()));
  const found: [string, string][] = [];
  const add = (text: string | undefined, meaning: string | undefined) => {
    if (!text || !meaning) return;
    const sentence = clean(text);
    const translation = clean(meaning);
    if (LABEL.test(translation) || /^[A-Z][a-z]+(?: [a-z]+)? “|^-|-$/u.test(translation) || /^[-+]|-$/.test(sentence)) return;
    if (!sentence || !translation || sentence.length > 90 || seen.has(sentence.toLowerCase())) return;
    if (sentence.toLowerCase() === translation.toLowerCase()) return;
    seen.add(sentence.toLowerCase());
    found.push([sentence, translation]);
  };
  for (const exercise of lesson.ex as Exercise[]) {
    if (exercise.type === 'build') {
      // "Translate (woman): I would like…", "Build (PT): "What are you doing?"", "Say that you are 34."
      const meaning = exercise.prompt.replace(/^(translate|build|write|make|ask|переведи|составь|напиши|übersetze|bilde|schreibe|traduce|construye|escribe)[^:]*:\s*/iu, '').replace(/^(say that|скажи, что)\s+/iu, '');
      add(exercise.answer, meaning);
      continue;
    }
    if (exercise.type !== 'choice') continue;
    const answer = exercise.options[exercise.answer];
    const prompt = exercise.prompt.trim();
    // "“dzysô” means …" → "dzysô" / "today" (a word in quotes, then its meaning)
    const means = /^[“"„«]([^”"“»]+)[”"“»] (?:here )?means …$/u.exec(prompt);
    if (means && !/…/.test(answer)) { add(means[1], answer); continue; }
    if (/_{2,}|\.\.\.|…|^listen/i.test(prompt)) continue;
    const quoted = /^[“"„«](.+?)[”"“»]\s*(means|heisst|bedeutet)/iu.exec(prompt)
      ?? /^(?:what does|что значит|was bedeutet|¿qué significa) [“"„«](.+?)[”"“»](?: mean)?\??$/iu.exec(prompt);
    const say = /^(?:how do you say|как сказать|wie sagt man|¿cómo se dice) [“"„«]?(.+?)[”"“»]?\?$/iu.exec(prompt);
    if (quoted) add(quoted[1], answer);
    else if (say && !/ in [“"„«]/.test(prompt)) add(answer, say[1]);
    else if (/→\s*$/.test(prompt)) add(answer, prompt);
    // "I like playing tennis." → "Ich spiele gern Tennis."
    else if (/[.!]$/.test(prompt) && /\s/.test(answer) && /[.!?]$/.test(answer)) add(answer, prompt);
    // "I want water:" → "Ndashaka amazi." (an English phrase, then the sentence that says it)
    else if (/^[A-Za-z][^“”"«»]*[a-z’)]:$/.test(prompt) && /\s/.test(answer) && !/…/.test(answer)) add(answer, prompt.slice(0, -1));
  }
  for (const exercise of lesson.ex as Exercise[]) {
    if (exercise.type !== 'match') continue;
    // In the lessons about sounds, "ñ" → "ny" is a letter, not an example.
    for (const [left, right] of exercise.pairs) if (!lesson.id.endsWith('-start1') || left.length > 3) add(left, right);
  }
  return found.slice(0, limit);
}
