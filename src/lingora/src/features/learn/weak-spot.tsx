import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useNow } from '@/hooks/use-now';
import { t } from '@/lib/i18n';

import type { Course } from './catalog';
import { grammarDna } from './grammar-dna';
import { usePracticeReview } from './practice-review';

/**
 * Home's personal plan, step “repair”: the rule of the active course with the
 * most mistakes not yet held, with why and how long (as in Busuu's mistake
 * repair, but per grammar rule). Hidden when there is nothing to repair.
 */
export function WeakSpotCard({ course }: { course: Course }) {
  const { styles } = useThemedStyles(createStyles);
  const { mistakes } = usePracticeReview();
  const now = useNow(60_000);
  const lessons = course.units.flatMap((unit) => unit.lessons);
  const dna = grammarDna(lessons.map((lesson) => lesson.id), undefined, mistakes, now);
  const focus = dna.focus;
  const lesson = focus ? lessons.find((item) => item.id === focus.id) : undefined;
  if (!focus || !lesson) return null;
  const count = Math.max(focus.open, focus.due);
  const minutes = Math.max(2, Math.ceil((count + 3) / 2));
  return (
    <Pressable onPress={() => router.push({ pathname: '/practice-review', params: { rule: lesson.id } })} accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <AppText style={styles.icon} accessible={false}>🎯</AppText>
      <View style={styles.flex}>
        <AppText variant="label" style={styles.label}>{t('YOUR WEAK SPOT')}</AppText>
        <AppText variant="bodyStrong" numberOfLines={2}>{lesson.title}</AppText>
        <AppText variant="caption" color="textSecondary">
          {t('Why: {n} of your mistakes here are not held yet. About {m} min, with new sentences for the same rule.', { n: count, m: minutes })}
        </AppText>
      </View>
      <AppText variant="heading" color="primary" accessible={false}>›</AppText>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, borderWidth: 2, borderColor: '#E8833A', backgroundColor: colors.surface },
  icon: { fontSize: 28 },
  flex: { flex: 1, gap: 2 },
  label: { color: '#B5561A', fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ translateY: 1 }] },
});
