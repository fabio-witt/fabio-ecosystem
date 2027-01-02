import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { spacing, radius, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { dayKey, useGame } from '@/features/game/store';
import { useActiveCourse } from '@/features/learn/active-course';
import { pictureFor } from '@/features/learn/content/word-pictures';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';
import { canSpeak, speak } from '@/lib/speech';

import { vocabularyFor } from './catalog';
import { withArticle } from './de-nouns';
import { trainerPairs } from './pairs';
import { wordLists } from './word-lists';

/** Three words a day from the course you are learning, the same all day. */
export function WordsOfTheDay() {
  const { styles } = useThemedStyles(createStyles);
  const { course } = useActiveCourse();
  const game = useGame();
  const words = useMemo(() => {
    if (!course) return [];
    const pairs = trainerPairs(course.id, vocabularyFor(course).categories).filter((pair) => pair.word.length <= 28);
    if (pairs.length < 3) return [];
    let seed = 0;
    for (const char of dayKey() + course.id) seed = (seed * 31 + char.charCodeAt(0)) | 0;
    const start = Math.abs(seed) % pairs.length;
    return [0, 1, 2].map((offset) => pairs[(start + offset * 7) % pairs.length]);
  }, [course]);
  if (!course || words.length === 0) return null;
  const audible = canSpeak(course.id);
  return (
    <Card style={styles.card}>
      <AppText variant="heading">{t('Words of the day')}</AppText>
      {words.map((pair) => {
        const shown = withArticle(course.id, pair.word);
        const saved = game.state.saved.some((item) => item.courseId === course.id && item.word === shown);
        const reading = wordLists(course.id).readings?.[pair.word];
        const picture = pictureFor(course.id === 'en' ? pair.word : pair.meaning);
        return (
          <View key={pair.key} style={styles.row}>
            <AppText style={styles.picture} accessible={false}>{picture ?? '•'}</AppText>
            <Pressable style={styles.flex} disabled={!audible} accessibilityRole="button" accessibilityLabel={t('Listen to {word}', { word: shown })}
              onPress={() => speak(pair.word, course.id)}>
              <AppText variant="bodyStrong">{shown}{audible ? '  🔊' : ''}</AppText>
              <AppText variant="caption" color="textSecondary">{reading ? `${reading} · ` : ''}{pair.meaning}</AppText>
            </Pressable>
            <Pressable hitSlop={8} accessibilityRole="button" accessibilityState={{ selected: saved }}
              accessibilityLabel={saved ? t('★ Saved') : t('☆ Save')}
              onPress={() => { feedback('tap'); game.toggleSaved({ courseId: course.id, word: shown, meaning: pair.meaning, at: Date.now() }); }}>
              <AppText variant="heading" color="primary">{saved ? '★' : '☆'}</AppText>
            </Pressable>
          </View>
        );
      })}
      <AppText variant="caption" color="textSecondary">{t('Saved words come back in the vocabulary trainer.')}</AppText>
    </Card>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  picture: { fontSize: 26, lineHeight: 32, width: 40, height: 40, textAlign: 'center', borderRadius: radius.lg, backgroundColor: colors.surfaceMuted, overflow: 'hidden', paddingTop: 4 },
  flex: { flex: 1 },
});
