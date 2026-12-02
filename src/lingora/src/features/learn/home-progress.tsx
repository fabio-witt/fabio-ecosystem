import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useGame } from '@/features/game/store';
import { entriesForUnit, levelForUnit, type Course } from '@/features/learn/catalog';
import { usePracticeReview } from '@/features/learn/practice-review';
import { useLearnProgress } from '@/features/learn/progress';
import { t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';

const isoDay = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/**
 * Progress at a glance on Home: this week's lessons and XP, the words you know
 * and how far you are in your current level. On Sundays and Mondays it reads
 * as a short weekly review.
 */
export function HomeProgress({ course, entryId }: { course?: Course; entryId?: string }) {
  const { colors, styles } = useThemedStyles(createStyles);
  const { user } = useSession();
  const game = useGame();
  const progress = useLearnProgress().data ?? {};
  const review = usePracticeReview();
  const week = useQuery({
    queryKey: ['daily-xp-week', user?.id ?? ''],
    enabled: !!user,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const since = new Date();
      since.setDate(since.getDate() - 6);
      const { data, error } = await supabase.from('daily_xp').select('day, xp, lessons').eq('user_id', user!.id).gte('day', isoDay(since));
      if (error) throw error;
      return (data ?? []).reduce((sum, row) => ({ xp: sum.xp + row.xp, lessons: sum.lessons + row.lessons, days: sum.days + (row.lessons > 0 ? 1 : 0) }), { xp: 0, lessons: 0, days: 0 });
    },
  });

  if (!user || game.state.totals.lessons < 1) return null;
  const words = Object.values(review.words).filter((word) => word.stage >= 1).length;

  // The level of the next lesson: done / all entries of that level.
  let level: { code: string; done: number; total: number } | null = null;
  if (course) {
    const unitIndex = Math.max(0, course.units.findIndex((unit) => entriesForUnit(unit).some((entry) => entry.id === entryId)));
    const code = levelForUnit(course, unitIndex);
    const entries = course.units.flatMap((unit, index) => (levelForUnit(course, index) === code ? entriesForUnit(unit) : []));
    level = { code, done: entries.filter((entry) => progress[entry.id] !== undefined).length, total: entries.length };
  }
  const weekday = new Date().getDay();
  const recap = weekday === 0 || weekday === 1;
  const share = level && level.total ? Math.round((level.done / level.total) * 100) : 0;

  return (
    <Card style={styles.card}>
      <AppText variant="label" color="primary">{recap ? t('📅 YOUR WEEK') : t('📈 YOUR PROGRESS')}</AppText>
      <View style={styles.stats}>
        <Stat value={week.data?.lessons ?? 0} label={t('lessons in 7 days')} />
        <Stat value={week.data?.days ?? 0} label={t('days learned')} />
        <Stat value={words} label={t('words you know')} />
      </View>
      {course && level ? (
        <View style={styles.levelBlock}>
          <AppText variant="callout">
            {t('{language} {level}: {done} of {total} lessons', { language: t(course.name), level: level.code, done: level.done, total: level.total })}
          </AppText>
          <View style={[styles.bar, { backgroundColor: colors.surfaceMuted }]}>
            <View style={[styles.barFill, { width: `${Math.max(3, share)}%` }]} />
          </View>
        </View>
      ) : null}
      {recap && (week.data?.lessons ?? 0) > 0 ? (
        <AppText variant="caption" color="textSecondary">
          {t('Great week! {xp} XP collected. Keep the rhythm – one short lesson a day is enough.', { xp: week.data?.xp ?? 0 })}
        </AppText>
      ) : null}
      <Pressable onPress={() => router.push('/stats')} accessibilityRole="button" hitSlop={6}>
        <AppText variant="small" color="primary" style={styles.link}>{t('All statistics ›')}</AppText>
      </Pressable>
    </Card>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.stat}>
      <AppText variant="heading">{value}</AppText>
      <AppText variant="small" color="textSecondary" align="center">{label}</AppText>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { gap: spacing.sm },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  levelBlock: { gap: 6 },
  bar: { height: 10, borderRadius: radius.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.full, backgroundColor: '#F2B705' },
  link: { fontWeight: '800' },
});
