/**
 * One conversation question per day for the whole community – like the daily
 * topics in Tandem and HelloTalk. Everyone answers in the language they learn.
 */
export const DAILY_QUESTIONS = [
  'What did you eat for breakfast today?',
  'Describe your city in three sentences.',
  'What is a word in your language that is hard to translate?',
  'What would you do with a free day tomorrow?',
  'Which place would you love to visit, and why?',
  'What is your favourite song in the language you learn?',
  'Tell us about a funny mistake you made in a foreign language.',
  'What does a typical weekend look like for you?',
  'Which hobby would you like to start?',
  'What is the best advice you ever got?',
  'Describe your favourite dish so someone could cook it.',
  'What do you like most about your job or studies?',
  'Which film or series do you recommend, and why?',
  'What is a tradition from your country that you love?',
  'How do you motivate yourself to keep learning?',
  'What would your perfect holiday look like?',
  'Which app or gadget could you not live without?',
  'What did you learn this week?',
  'If you could live in another country for a year, which one?',
  'What is something that makes you happy every day?',
  'Describe the view from your window.',
];

export function questionOfTheDay(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return DAILY_QUESTIONS[day % DAILY_QUESTIONS.length];
}
