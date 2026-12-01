// Questions that belong to one story, reading or recording. Without that text
// in front of you they make no sense ("What do they do in the evening?"), so
// final exams, mixed review and mistake review leave them out.

/** Stories, readings, listening passages and lessons about the language's culture – not about the language itself. */
export function needsText(entry: { title: string } & object) {
  return 'text' in entry || ('culture' in entry && entry.culture === true) || /^(story|stories|listening|reading|dialogue)\b/i.test(entry.title);
}

/** A question that only makes sense with a text or recording ("Listen: …", "in the story"). */
export function asksAboutText(exercise: { prompt?: string; audio?: unknown }) {
  const prompt = exercise.prompt ?? '';
  return /^listen\b/i.test(prompt) || /\b(the story|the text|the dialogue|the conversation|the recording|in the passage)\b/i.test(prompt);
}

