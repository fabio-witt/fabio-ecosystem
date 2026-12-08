/**
 * Item-level answer log (table learn_answers): which exercise, right or wrong,
 * how long it took. No answer text. Fire-and-forget: logging must never
 * disturb learning, and guests without a session are skipped.
 */
import { supabase } from '@/lib/supabase';

export type AnswerSource = 'lesson' | 'review' | 'retry';

export function logAnswer(entryId: string, index: number, type: string, correct: boolean, ms?: number, source: AnswerSource = 'lesson') {
  void (async () => {
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return;
      const time = ms !== undefined && Number.isFinite(ms) ? Math.min(3_600_000, Math.max(0, Math.round(ms))) : null;
      await supabase.from('learn_answers' as never).insert({
        entry_id: entryId.slice(0, 80), exercise_index: index, exercise_type: type.slice(0, 32), correct, ms: time, source,
      } as never);
    } catch {
      // Ignore: the answer log is for analysis only.
    }
  })();
}
