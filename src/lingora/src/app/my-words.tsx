import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText, Button, Card, Screen, ScreenHeader } from '@/components/ui';
import { radius, screenPadding, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useActiveCourse } from '@/features/learn/active-course';
import { courses } from '@/features/learn/catalog';
import type { Topic } from '@/features/vocabulary/catalog';
import { milestoneOf, MILESTONES, type VocabItem } from '@/features/vocabulary/learned';
import { useCourseVocabulary } from '@/features/vocabulary/use-course-vocabulary';
import { VocabularyTrainer } from '@/features/vocabulary/vocabulary-trainer';
import { t } from '@/lib/i18n';
import { canSpeak, speak, useVoicesReady } from '@/lib/speech';

/** Every word you have learned in a course, with a counter and vocabulary milestones. */
export default function MyWordsScreen() {
  useVoicesReady();
  const { colors, styles } = useThemedStyles(createStyles);
  const params = useLocalSearchParams<{ course?: string }>();
  const active = useActiveCourse().course;
  const course = courses.find((item) => item.id === params.course) ?? active;
  const [query, setQuery] = useState('');
  const [training, setTraining] = useState(false);

  const collected = useCourseVocabulary(course);
  // Newest lessons first.
  const words = useMemo(() => [...collected].reverse(), [collected]);
  const needle = query.trim().toLowerCase();
  const shown = needle ? words.filter((item) => [item.word, item.meaning, item.example, item.exampleMeaning].some((text) => text?.toLowerCase().includes(needle))) : words;
  const milestone = milestoneOf(words.length);
  const withMeaning = useMemo(() => words.filter((item) => item.meaning), [words]);
  const topic = useMemo<Topic>(() => ({ id: 'learned', title: 'My vocabulary', words: withMeaning.slice(0, 200).map((item) => [item.word, item.meaning]), examples: [] }), [withMeaning]);

  if (!course) {
    return (
      <Screen edges={['top', 'bottom', 'left', 'right']}>
        <ScreenHeader title={t('My vocabulary')} />
        <View style={styles.content}><AppText>{t('Choose a course first.')}</AppText><Button title={t('Open Learn')} onPress={() => router.replace('/learn')} /></View>
      </Screen>
    );
  }
  if (training) return <VocabularyTrainer courseId={course.id} topics={[topic]} onBack={() => setTraining(false)} backLabel={t('‹ My vocabulary')} />;
  const audio = canSpeak(course.id);

  const header = (
    <View style={styles.headerBlock}>
      <View style={styles.hero}>
        <AppText style={styles.heroIcon}>{milestone.icon}</AppText>
        <AppText style={styles.count}>{words.length.toLocaleString('de-CH')}</AppText>
        <AppText style={styles.countLabel}>{t('words learned in {course}', { course: t(course.name) })}</AppText>
        <View style={styles.track}><View style={[styles.fill, { width: `${Math.max(2, milestone.share * 100)}%` }]} /></View>
        <AppText style={styles.countLabel}>
          {milestone.words === Infinity ? t('{name} – keep going!', { name: t(milestone.name) })
            : t('{name}: {n} of {total} words', { name: t(milestone.name), n: words.length, total: milestone.words })}
        </AppText>
      </View>
      <View style={styles.tiers}>
        {MILESTONES.map((item, index) => (
          <View key={item.name} style={[styles.tier, index === milestone.index && styles.tierOn]}>
            <AppText style={styles.tierIcon}>{item.icon}</AppText>
            <AppText variant="small" style={styles.bold}>{t(item.name)}</AppText>
            <AppText variant="small" color="textSecondary">
              {item.words === Infinity ? t('from {n} words', { n: '4000' }) : t('up to {n} words', { n: item.words })}
            </AppText>
          </View>
        ))}
      </View>
      {withMeaning.length >= 4 ? <Button title={t('🎯 Practise my words')} size="lg" fullWidth onPress={() => setTraining(true)} /> : null}
      {words.length ? (
        <TextInput value={query} onChangeText={setQuery} placeholder={t('Search your words')} placeholderTextColor={colors.textMuted}
          style={styles.search} accessibilityLabel={t('Search your words')} autoCapitalize="none" />
      ) : (
        <Card><AppText color="textSecondary">{t('Finish a lesson – every new word lands here automatically.')}</AppText></Card>
      )}
    </View>
  );

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={`${course.flag} ${t('My vocabulary')}`} />
      <FlatList
        data={shown}
        keyExtractor={(item) => item.word}
        ListHeaderComponent={header}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => <WordRow item={item} courseId={course.id} audio={audio} />}
      />
    </Screen>
  );
}

function WordRow({ item, courseId, audio }: { item: VocabItem; courseId: string; audio: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable disabled={!audio} onPress={() => speak(item.word, courseId)} style={styles.row} accessibilityRole={audio ? 'button' : undefined}>
      <View style={styles.rowTop}>
        <AppText variant="bodyStrong" style={styles.flex}>{audio ? '🔊 ' : ''}{item.word}</AppText>
        {item.meaning ? <AppText color="textSecondary" style={styles.meaning} numberOfLines={2}>{item.meaning}</AppText> : null}
      </View>
      {!item.meaning && item.example ? (
        <AppText variant="small" color="textMuted" numberOfLines={2}>
          „{item.example}“{item.exampleMeaning ? ` – ${item.exampleMeaning}` : ''}
        </AppText>
      ) : null}
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.xs },
  headerBlock: { gap: spacing.md, marginBottom: spacing.sm },
  hero: { alignItems: 'center', gap: 6, padding: spacing.xl, borderRadius: radius.xxl, backgroundColor: '#0F4C75', borderBottomWidth: 6, borderBottomColor: '#0A3352' },
  heroIcon: { fontSize: 40, lineHeight: 48 },
  count: { fontSize: 52, lineHeight: 58, fontWeight: '900', color: '#FFFFFF' },
  countLabel: { color: 'rgba(255,255,255,0.88)', fontWeight: '700', textAlign: 'center' },
  track: { alignSelf: 'stretch', height: 12, borderRadius: radius.full, backgroundColor: 'rgba(0,0,0,0.25)', overflow: 'hidden', marginTop: 6 },
  fill: { height: '100%', borderRadius: radius.full, backgroundColor: '#F2B705' },
  tiers: { flexDirection: 'row', gap: spacing.sm },
  tier: { flex: 1, alignItems: 'center', gap: 2, padding: spacing.sm, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  tierOn: { borderColor: '#3FA7D6', backgroundColor: colors.primarySoft },
  tierIcon: { fontSize: 24, lineHeight: 30 },
  search: { ...typography.body, color: colors.text, minHeight: 46, paddingHorizontal: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  row: { gap: 2, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  meaning: { flex: 1, textAlign: 'right' },
});
