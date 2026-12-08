import { useNow } from '@/hooks/use-now';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { AppText, Button, Card, Screen, ScreenHeader } from '@/components/ui';
import { screenPadding, spacing } from '@/constants/theme';
import { ExerciseView } from '@/features/learn/exercise';
import { HELD_STAGE } from '@/features/learn/grammar-dna';
import { usePracticeReview } from '@/features/learn/practice-review';
import { logAnswer } from '@/lib/answer-log';
import { t } from '@/lib/i18n';
import { useGame } from '@/features/game/store';

export default function PracticeReviewScreen() {
  const review = usePracticeReview();
  const game = useGame();
  const [completed, setCompleted] = useState<string[]>([]);
  const now = useNow();
  // After a unit: all not-yet-remembered mistakes from its lessons, due or not.
  const { unit, rule } = useLocalSearchParams<{ unit?: string; rule?: string }>();
  const unitIds = unit ? new Set(unit.split(',')) : null;
  // Focus round for one rule (Grammar DNA): every mistake on it that is not held yet.
  const due = review.mistakes.filter(card => !completed.includes(card.key)
    && (rule ? card.entryId === rule && (card.stage < HELD_STAGE || card.dueAt <= now)
      : unitIds ? unitIds.has(card.entryId) && card.stage === 0 : card.dueAt <= now));
  const next = due[0];

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('Review mistakes')} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="title">{rule ? t('Focus on one rule') : unitIds ? t('Mistakes from this unit') : t('Your daily review')}</AppText>
        <AppText color="textSecondary">{t('Mistakes return until you remember them. Progress is saved on this device for your account.')}</AppText>
        {next ? <>
          <AppText variant="bodyStrong">{next.lesson.course.name} · {next.lesson.entry.title}</AppText>
          <AppText variant="caption">{t('{n} questions due', { n: due.length })}</AppText>
          <Card>
            <ExerciseView key={next.key} exercise={next.exercise} isLast={due.length === 1}
              onContinue={correct => {
                review.rateMistake(next.key, correct);
                logAnswer(next.entryId, next.index, next.exercise.type, correct, undefined, 'review');
                if (correct) game.recordMistakeFixed();
                setCompleted(current => [...current, next.key]);
              }} />
          </Card>
        </> : <Card>
          <AppText variant="heading">{t('Review complete')}</AppText>
          <AppText>{t('Your next questions will appear here when they are due.')}</AppText>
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

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: spacing.md },
});
