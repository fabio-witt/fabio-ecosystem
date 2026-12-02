import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText, EmptyState, Screen, ScreenHeader } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useActiveCourse } from '@/features/learn/active-course';
import { courses } from '@/features/learn/catalog';
import { useLearnProgress } from '@/features/learn/progress';
import { learnedVerbs, verbBookFor } from '@/features/learn/verbs';
import { t } from '@/lib/i18n';

/** The most used verbs of a language; the ones met on the path are marked. */
export default function VerbsScreen() {
  const { colors, styles } = useThemedStyles(createStyles);
  const params = useLocalSearchParams<{ course?: string }>();
  const active = useActiveCourse();
  const course = courses.find((item) => item.id === params.course) ?? active.course;
  const book = verbBookFor(course?.id);
  const scores = useLearnProgress().data ?? undefined;
  const learned = useMemo(() => (course ? learnedVerbs(course, scores) : new Set<string>()), [course, scores]);
  const [query, setQuery] = useState('');
  const [onlyLearned, setOnlyLearned] = useState(false);

  if (!course || !book) {
    return (
      <Screen edges={['top', 'bottom', 'left', 'right']}>
        <ScreenHeader title={t('Verbs')} />
        <EmptyState title={t('No verb list yet')} message={t('The verb list is coming to more languages soon.')} />
      </Screen>
    );
  }

  const term = query.trim().toLowerCase();
  const list = book.verbs
    .map(([verb, meaning], index) => ({ verb, meaning, rank: index + 1, known: learned.has(verb) }))
    .filter((item) => (!onlyLearned || item.known)
      && (!term || item.verb.toLowerCase().includes(term) || item.meaning.toLowerCase().includes(term)));

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('{n} most used verbs', { n: book.verbs.length })} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <AppText color="textSecondary">
          {t('{language}: tap a verb to see all its tenses. ✓ = you met it on your path.', { language: t(course.name) })}
        </AppText>
        <View style={styles.filters} accessibilityRole="tablist">
          <Pressable onPress={() => setOnlyLearned(false)} accessibilityRole="tab" accessibilityState={{ selected: !onlyLearned }}
            style={[styles.filter, !onlyLearned && styles.filterOn]}>
            <AppText variant="bodyStrong" style={!onlyLearned ? styles.filterTextOn : undefined}>{t('All {n}', { n: book.verbs.length })}</AppText>
          </Pressable>
          <Pressable onPress={() => setOnlyLearned(true)} accessibilityRole="tab" accessibilityState={{ selected: onlyLearned }}
            style={[styles.filter, onlyLearned && styles.filterOn]}>
            <AppText variant="bodyStrong" style={onlyLearned ? styles.filterTextOn : undefined}>{t('✓ Learned on the path ({n})', { n: learned.size })}</AppText>
          </Pressable>
        </View>
        <TextInput style={styles.input} value={query} onChangeText={setQuery} autoCorrect={false} autoCapitalize="none"
          placeholder={t('Search a verb')} accessibilityLabel={t('Search a verb')} placeholderTextColor={colors.textMuted} />
        {list.length === 0 ? (
          <AppText color="textSecondary">{onlyLearned && !term ? t('Finish lessons on the path – the verbs you meet there appear here.') : t('No matching verb.')}</AppText>
        ) : list.map((item) => (
          <Pressable key={item.verb} accessibilityRole="button"
            accessibilityLabel={`${item.verb}, ${item.meaning}${item.known ? `, ${t('learned')}` : ''}`}
            onPress={() => router.push({ pathname: '/verb', params: { course: course.id, verb: item.verb } })}
            style={({ pressed }) => [styles.row, item.known && styles.rowKnown, pressed && styles.pressed]}>
            <AppText variant="small" color="textSecondary" style={styles.rank}>{item.rank}</AppText>
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{item.verb}</AppText>
              <AppText variant="caption" color="textSecondary">{item.meaning}</AppText>
            </View>
            {item.known ? <AppText variant="bodyStrong" color="success">✓</AppText> : null}
            <AppText variant="heading" color="primary">›</AppText>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.sm },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  filter: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  filterOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterTextOn: { color: colors.onPrimary },
  input: { minHeight: 48, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, color: colors.text, backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  rowKnown: { borderColor: colors.success },
  rank: { width: 28, textAlign: 'right' },
  flex: { flex: 1 },
  pressed: { opacity: 0.8 },
});
