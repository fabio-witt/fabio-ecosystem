import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';

import { RECAP_MIN_ANSWERS, weekRecap, type AnswerRow } from './week-recap-logic';

/** Home: what this week's practice added up to (answers, days, rules, accuracy). */
export function WeekRecapCard() {
  const { styles } = useThemedStyles(createStyles);
  const { user } = useSession();
  const [now] = useState(() => Date.now());
  const query = useQuery({
    queryKey: ['learn', 'week-recap', user?.id ?? ''],
    enabled: !!user,
    staleTime: 10 * 60_000,
    queryFn: async () => {
      const since = new Date(now - 7 * 86_400_000).toISOString();
      const { data, error } = await supabase.from('learn_answers' as never)
        .select('entry_id, correct, created_at').gte('created_at', since).order('created_at', { ascending: false }).limit(3000);
      if (error) throw error;
      return (data ?? []) as unknown as AnswerRow[];
    },
  });
  if (!query.data) return null;
  const recap = weekRecap(query.data, now, new Date(now).getTimezoneOffset());
  if (recap.answers < RECAP_MIN_ANSWERS) return null;
  return (
    <View style={styles.card} accessible accessibilityLabel={t('Your week: {a} answers on {d} days, {r} rules, {p}% correct', { a: recap.answers, d: recap.days, r: recap.rules, p: recap.correctPercent })}>
      <AppText variant="label" color="primary" style={styles.label}>{t('YOUR WEEK')}</AppText>
      <View style={styles.row}>
        <Stat value={recap.answers} label={t('answers')} />
        <Stat value={recap.days} label={t('days')} />
        <Stat value={recap.rules} label={t('rules')} />
        <Stat value={`${recap.correctPercent}%`} label={t('correct')} />
      </View>
    </View>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.stat}>
      <AppText variant="heading">{value}</AppText>
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  label: { fontWeight: '800' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { alignItems: 'center', flex: 1 },
});
