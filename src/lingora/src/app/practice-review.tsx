import { useNow } from '@/hooks/use-now';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { AppText, Button, Card, Screen, ScreenHeader } from '@/components/ui';
import { screenPadding, spacing } from '@/constants/theme';
import { ExerciseView } from '@/features/learn/exercise';
import { HELD_STAGE, MASTERY_GEMS, reviewForecast, turnsSolid } from '@/features/learn/grammar-dna';
import { nextReview, practiceExercises, usePracticeReview } from '@/features/learn/practice-review';
import { useLearnProgress } from '@/features/learn/progress';
import { interleave } from '@/features/learn/interleave';
import { logAnswer } from '@/lib/answer-log';
import { t } from '@/lib/i18n';
import { useGame } from '@/features/game/store';

export default function PracticeReviewScreen() {
  const review = usePracticeReview();
  const game = useGame();
  const progress = useLearnProgress();
  const [completed, setCompleted] = useState<string[]>([]);
  const now = useNow();
  // After a unit: all not-yet-remembered mistakes from its lessons, due or not.
  const { unit, rule } = useLocalSearchParams<{ unit?: string; rule?: string }>();
  const unitIds = unit ? new Set(unit.split(',')) : null;
  // Focus round for one rule (Grammar DNA): every mistake on it that is not held yet.
  // Interleaved: rules take turns instead of coming in blocks (better long-term memory).
  const due = interleave(review.mistakes.filter(card => !completed.includes(card.key)
    && (rule ? card.entryId === rule && (card.stage < HELD_STAGE || card.dueAt <= now)
      : unitIds ? unitIds.has(card.entryId) && card.stage === 0 : card.dueAt <= now)));
  // Same rule, fresh sentences: after its mistakes, up to three other exercises
  // of the rule, so the skill is practised – not one memorised sentence.
  const [fresh] = useState(() => {
    if (!rule) return [];
    const missed = new Set(review.mistakes.filter(card => card.entryId === rule).map(card => card.index));
    return practiceExercises(rule).filter(item => !missed.has(item.index))
      .map(item => ({ item, order: Math.random() })).sort((a, b) => a.order - b.order).slice(0, FRESH_IN_FOCUS).map(({ item }) => item);
  });
  const freshLeft = fresh.filter(item => !completed.includes(`fresh:${item.index}`));
  const next = due[0];
  const nextFresh = next ? undefined : freshLeft[0];
  const left = due.length + freshLeft.length;

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('Review mistakes')} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="title">{rule ? t('Focus on one rule') : unitIds ? t('Mistakes from this unit') : t('Your daily review')}</AppText>
        <AppText color="textSecondary">{t('Mistakes return until you remember them. Progress is saved on this device for your account.')}</AppText>
        {next ? <>
          <AppText variant="bodyStrong">{next.lesson.course.name} · {next.lesson.entry.title}</AppText>
          <AppText variant="caption">{t('{n} questions due', { n: left })}</AppText>
          <Card>
            <ExerciseView key={next.key} exercise={next.exercise} isLast={left === 1} lessonId={next.entryId}
              onContinue={correct => {
                if (correct) {
                  const ruleCards = review.mistakes.filter(card => card.entryId === next.entryId);
                  if (turnsSolid(progress.data?.[next.entryId], ruleCards, next.key, nextReview(next, true, now), now)) {
                    game.claimReward(`solid:${next.entryId}`, MASTERY_GEMS, '💎', 'Rule mastered!', next.lesson.entry.title);
                  }
                }
                review.rateMistake(next.key, correct);
                logAnswer(next.entryId, next.index, next.exercise.type, correct, undefined, 'review');
                if (correct) game.recordMistakeFixed();
                setCompleted(current => [...current, next.key]);
              }} />
          </Card>
        </> : nextFresh ? <>
          <AppText variant="bodyStrong">{nextFresh.lesson.course.name} · {nextFresh.lesson.entry.title}</AppText>
          <AppText variant="caption">{t('Same rule, new sentence · {n} left', { n: left })}</AppText>
          <Card>
            <ExerciseView key={`fresh:${nextFresh.index}`} exercise={nextFresh.exercise} isLast={left === 1} lessonId={nextFresh.lesson.entry.id}
              onContinue={correct => {
                // A new mistake here joins the review like any other.
                review.recordAnswer(nextFresh.lesson.entry.id, nextFresh.index, nextFresh.exercise, correct);
                logAnswer(nextFresh.lesson.entry.id, nextFresh.index, nextFresh.exercise.type, correct, undefined, 'review');
                setCompleted(current => [...current, `fresh:${nextFresh.index}`]);
              }} />
          </Card>
        </> : <Card>
          <AppText variant="heading">{t('Review complete')}</AppText>
          <AppText>{t('Your next questions will appear here when they are due.')}</AppText>
          <AppText color="textSecondary">
            {t('Coming up: today {today} · tomorrow {tomorrow} · next 7 days {week}', { ...reviewForecast(review.mistakes.map(card => card.dueAt), now) })}
          </AppText>
          {review.mistakes.find(card => card.dueAt > now) && <AppText color="textSecondary">
            {t('Next review: {date}', { date: new Date(review.mistakes.find(card => card.dueAt > now)!.dueAt).toLocaleString() })}
          </AppText>}
        </Card>}
        <Button title={t('Back to Learn')} variant="secondary" onPress={() => {
          // Expo Router retains the originating learning screen.
          router.back();
        }} />
      </ScrollView>
    </Screen>
  );
}

const FRESH_IN_FOCUS = 3;

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: spacing.md },
});
