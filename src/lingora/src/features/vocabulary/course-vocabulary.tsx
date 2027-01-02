import { Link, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText, Button, Card, EmptyState, PressableCard } from '@/components/ui';
import { radius, screenPadding, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';
import type { Course } from '@/features/learn/catalog';
import { canSpeak, speak, useVoicesReady } from '@/lib/speech';

import { usePracticeReview, wordReviewKey, type ReviewSchedule } from '@/features/learn/practice-review';
import { VocabWord } from './vocab-word';
import { EmojiPicture } from './word-picture';

import { VocabularyFlashcards } from './flashcards';
import { themeLook } from './theme-icons';
import { trainerPairs, VocabularyTrainer } from './vocabulary-trainer';
import { frequencySource, vocabularyFor, type Topic } from './catalog';
import { useCourseVocabulary } from './use-course-vocabulary';
import { milestoneOf } from './learned';
import { t } from '@/lib/i18n';
import { dayKey, DEFAULT_NEW_WORDS, useGame } from '@/features/game/store';
import { sortThemesForGoal } from '@/features/onboarding/goals';
import { useMyProfile } from '@/features/profile/api';
import { canPractiseSpeaking, SpeakingPractice } from './speaking-practice';

export function CourseVocabulary({ course }: { course: Course }) {
  useVoicesReady();
  const [topicId, setTopicIdState] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [training, setTraining] = useState<null | 'mixed' | 'listen' | 'speak'>(null);
  const goal = useMyProfile().data?.profile?.learning_goal;
  const catalog = useMemo(() => {
    const result = vocabularyFor(course);
    return { ...result, categories: sortThemesForGoal(result.categories, goal) };
  }, [course, goal]);
  const game = useGame();
  const savedWords = game.state.saved;
  const mine = useMemo<Topic>(() => ({
    id: 'saved',
    title: 'My words',
    words: savedWords.filter((item) => item.courseId === course.id).map((item) => [item.word, item.meaning]),
    examples: [],
  }), [savedWords, course.id]);
  const themes = [mine, ...catalog.categories, ...catalog.review];
  const review = usePracticeReview();
  const baseTopics = catalog.categories.length ? catalog.categories : catalog.review;
  const trainerTopics = useMemo(() => (mine.words.length ? [mine, ...baseTopics] : baseTopics), [mine, baseTopics]);
  const pairs = useMemo(() => trainerPairs(course.id, trainerTopics), [course.id, trainerTopics]);
  function setTopicId(id: string | null) {
    if (id) game.setLastTopic(course.id, id);
    setTopicIdState(id);
  }
  const lastId = game.state.lastTopic?.[course.id];
  const continueTopic = [...themes, catalog.frequency].find((item) => item.id === lastId && item.words.length)
    ?? catalog.categories[0] ?? catalog.review[0];
  const vocabCount = useCourseVocabulary(course).length;
  const milestone = milestoneOf(vocabCount);
  const progress = useMemo(() => vocabProgress(pairs.map((pair) => pair.key), review.words), [pairs, review.words]);
  const newToday = game.state.vocabDay?.day === dayKey() ? game.state.vocabDay.fresh : 0;
  const topic = topicId === catalog.frequency.id
    ? catalog.frequency
    : themes.find((item) => item.id === topicId);

  if (training === 'speak') return <SpeakingPractice courseId={course.id} topics={trainerTopics} onBack={() => setTraining(null)} />;
  if (training) return <VocabularyTrainer courseId={course.id} topics={trainerTopics} mode={training} onBack={() => setTraining(null)} />;
  if (topic) {
    return <VocabularyTopic key={topic.id} topic={topic} languageId={course.id}
      onBack={() => setTopicId(null)} />;
  }

  return (
    <ScrollView contentContainerStyle={baseStyles.list}>
      {/* 1 · The main button: the vocabulary trainer. */}
      {pairs.length >= 4 ? (
        <TrainerCard progress={progress} total={pairs.length} newToday={newToday}
          newLimit={game.state.vocabNewLimit ?? DEFAULT_NEW_WORDS} onLimit={game.setVocabNewLimit} onStart={() => setTraining('mixed')} />
      ) : null}
      {pairs.length >= 4 ? (
        <View style={baseStyles.modes}>
          {canSpeak(course.id) ? <ModeButton icon="🎧" title={t('Listening')} onPress={() => setTraining('listen')} /> : null}
          {canPractiseSpeaking(course.id) ? <ModeButton icon="🎤" title={t('Speaking')} onPress={() => setTraining('speak')} /> : null}
          <ModeButton icon="⏱️" title={t('Sprint')} onPress={() => router.push({ pathname: '/sprint', params: { course: course.id } })} />
        </View>
      ) : null}
      {/* 2 · The words you already learned. */}
      <PressableCard onPress={() => router.push({ pathname: '/my-words', params: { course: course.id } })} style={baseStyles.continue}
        accessibilityLabel={t('My vocabulary')}>
        <AppText style={baseStyles.continueIcon} accessible={false}>{milestone.icon}</AppText>
        <View style={baseStyles.flex}>
          <AppText variant="label" color="primary">{t('Words I learned')}</AppText>
          <AppText variant="heading">{t('{n} words learned', { n: vocabCount })}</AppText>
          <AppText variant="caption" color="textSecondary">{t(milestone.name)}</AppText>
        </View>
        <AppText variant="heading" color="primary">›</AppText>
      </PressableCard>
      {/* 3 · Categories to learn right away – your own words first. */}
      <AppText variant="heading" accessibilityRole="header">{t('Word categories')}</AppText>
      {continueTopic && lastId ? (
        <PressableCard onPress={() => setTopicId(continueTopic.id)} style={baseStyles.continue} accessibilityLabel={t('Continue: {title}', { title: t(continueTopic.title) })}>
          <AppText style={baseStyles.continueIcon} accessible={false}>▶</AppText>
          <View style={baseStyles.flex}>
            <AppText variant="label" color="primary">{t('Continue where you left off')}</AppText>
            <AppText variant="bodyStrong" numberOfLines={1}>{t(continueTopic.title === 'Home' ? 'Home vocabulary' : continueTopic.title)}</AppText>
          </View>
        </PressableCard>
      ) : null}
      <ThemeRow title="My words" icon="⭐" words={mine.words} courseId={course.id}
        subtitle={mine.words.length ? t('{n} saved words', { n: mine.words.length }) : t('Tap ☆ next to any word to save it here.')}
        onPress={() => setTopicId('saved')} />
      <View style={baseStyles.categoryGrid}>
        {catalog.categories.slice(0, showAll ? undefined : 8).map((item) => (
          <CategoryTile key={item.id} title={item.title} words={item.words} courseId={course.id} onPress={() => setTopicId(item.id)} />
        ))}
      </View>
      {showAll && catalog.frequency.words.length > 0 ? (
        <ThemeRow title={catalog.frequency.title} subtitle={t("Ranked by frequency in the source corpus")}
          words={catalog.frequency.words} courseId={course.id} onPress={() => setTopicId(catalog.frequency.id)} />
      ) : null}
      {showAll && catalog.review.length > 0 ? (
        <AppText variant="heading" accessibilityRole="header">{t("Phrases from your course")}</AppText>
      ) : null}
      {showAll ? catalog.review.map((item) => (
        <ThemeRow key={item.id} title={item.title} words={item.words} courseId={course.id} icon="📘"
          subtitle={t('{n} phrases', { n: item.words.length })} onPress={() => setTopicId(item.id)} />
      )) : null}
      {catalog.categories.length > 6 || catalog.review.length || catalog.frequency.words.length ? (
        <Button title={showAll ? t('Show fewer categories') : t('All word categories ({n})', { n: catalog.categories.length + catalog.review.length + (catalog.frequency.words.length ? 1 : 0) })}
          variant="secondary" fullWidth onPress={() => setShowAll(!showAll)} />
      ) : null}
    </ScrollView>
  );
}

function ModeButton({ icon, title, onPress }: { icon: string; title: string; onPress: () => void }) {
  return (
    <PressableCard onPress={onPress} style={baseStyles.mode} accessibilityLabel={title}>
      <AppText style={baseStyles.modeIcon} accessible={false}>{icon}</AppText>
      <AppText variant="bodyStrong">{title}</AppText>
    </PressableCard>
  );
}

type VocabProgress = { fresh: number; learning: number; known: number; dueNow: number; dueTomorrow: number };

/** New = never practised, known = remembered for three weeks or more, learning = everything in between. */
function vocabProgress(keys: string[], words: Record<string, ReviewSchedule>, now = Date.now()): VocabProgress {
  const tomorrow = new Date(now);
  tomorrow.setHours(24, 0, 0, 0);
  const endOfTomorrow = tomorrow.getTime() + 86_400_000;
  const result = { fresh: 0, learning: 0, known: 0, dueNow: 0, dueTomorrow: 0 };
  for (const key of keys) {
    const schedule = words[key];
    if (!schedule) { result.fresh++; continue; }
    if ((schedule.s ?? 0) >= 21 || schedule.stage >= 3) result.known++;
    else result.learning++;
    if (schedule.dueAt <= now) result.dueNow++;
    else if (schedule.dueAt < endOfTomorrow) result.dueTomorrow++;
  }
  return result;
}

/** Big entry card for the vocabulary trainer, with the learner's word stats. */
function TrainerCard({ progress, total, newToday, newLimit, onLimit, onStart }: {
  progress: VocabProgress; total: number; newToday: number; newLimit: number; onLimit: (limit: number) => void; onStart: () => void;
}) {
  const { styles } = useThemedStyles(createListStyles);
  const pct = (n: number) => `${total ? (n / total) * 100 : 0}%` as const;
  return (
    <View style={styles.trainer}>
      <View style={styles.trainerHead}>
        <AppText style={styles.trainerIcon} accessible={false}>🎯</AppText>
        <View style={styles.flex}>
          <AppText variant="heading" style={styles.onDark}>{t('Vocabulary trainer')}</AppText>
          <AppText variant="caption" style={styles.onDarkSoft}>
            {progress.dueNow > 0 ? t('{n} words are due for review', { n: progress.dueNow }) : t('Choose, type and listen · 10 words per round')}
          </AppText>
        </View>
      </View>
      <View style={styles.trainerTrack} accessibilityLabel={t('{known} known, {learning} learning, {fresh} new', progress)}>
        <View style={[styles.trainerFill, { width: pct(progress.known) }]} />
        <View style={[styles.trainerFill, styles.learningFill, { width: pct(progress.learning) }]} />
      </View>
      <View style={styles.legend}>
        <Legend color="#F2B705" label={t('{n} known', { n: progress.known })} />
        <Legend color="rgba(255,255,255,0.6)" label={t('{n} learning', { n: progress.learning })} />
        <Legend color="rgba(255,255,255,0.25)" label={t('{n} new', { n: progress.fresh })} />
      </View>
      <AppText variant="caption" style={styles.onDarkSoft}>
        {t('Tomorrow: {n} reviews', { n: progress.dueTomorrow })} · {t('New today: {n} of {limit}', { n: Math.min(newToday, newLimit), limit: newLimit })}
      </AppText>
      <View style={styles.limitRow}>
        <AppText variant="caption" style={styles.onDarkSoft}>{t('New words a day')}</AppText>
        {[5, 10, 15, 25].map((limit) => (
          <Pressable key={limit} onPress={() => onLimit(limit)} accessibilityRole="button" accessibilityState={{ selected: limit === newLimit }}
            accessibilityLabel={t('{n} new words a day', { n: limit })}
            style={[styles.limitChip, limit === newLimit && styles.limitChipActive]}>
            <AppText variant="small" style={limit === newLimit ? styles.limitTextActive : styles.onDark}>{limit}</AppText>
          </Pressable>
        ))}
      </View>
      <Button title={progress.dueNow > 0 ? t('Review now →') : t('Start training →')} size="lg" fullWidth onPress={onStart} variant="secondary" />
    </View>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  const { styles } = useThemedStyles(createListStyles);
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <AppText variant="small" style={styles.onDark}>{label}</AppText>
    </View>
  );
}

/** One vocabulary theme: symbol tile, title, size and how much is learned. */
/** A word category as a tile: picture, name, number of words and how many you know. */
function CategoryTile({ title, words, courseId, onPress }: { title: string; words: Topic['words']; courseId: string; onPress: () => void }) {
  const { styles } = useThemedStyles(createListStyles);
  const review = usePracticeReview();
  const look = themeLook(title);
  const known = words.filter(([word]) => (review.words[wordReviewKey(courseId, word)]?.stage ?? -1) >= 1).length;
  const label = t(title === 'Home' ? 'Home vocabulary' : title);
  return (
    <PressableCard onPress={onPress} style={[styles.categoryTile, { borderColor: `${look.tint}55` }]} accessibilityLabel={`${label}. ${t('{n} words', { n: words.length })}`}>
      <View style={[styles.categoryIcon, { backgroundColor: `${look.tint}22` }]}>
        <EmojiPicture emoji={look.icon} size={34} />
      </View>
      <AppText variant="bodyStrong" align="center" numberOfLines={2}>{label}</AppText>
      <AppText variant="small" color="textSecondary" align="center">{known > 0 ? t('{known} of {n} known', { known, n: words.length }) : t('{n} words', { n: words.length })}</AppText>
      <View style={styles.miniTrack}>
        <View style={[styles.miniFill, { width: `${words.length ? (known / words.length) * 100 : 0}%`, backgroundColor: look.tint }]} />
      </View>
    </PressableCard>
  );
}

function ThemeRow({ title, subtitle, words, courseId, icon, onPress }: {
  title: string; subtitle: string; words: Topic['words']; courseId: string; icon?: string; onPress: () => void;
}) {
  const { styles } = useThemedStyles(createListStyles);
  const review = usePracticeReview();
  const look = themeLook(title);
  const known = words.filter(([word]) => (review.words[wordReviewKey(courseId, word)]?.stage ?? -1) >= 1).length;
  const share = words.length ? known / words.length : 0;
  const label = t(title === 'Home' ? 'Home vocabulary' : title);
  return (
    <PressableCard onPress={onPress} style={styles.row} accessibilityLabel={`${label}. ${subtitle}`}>
      <View style={[styles.tile, { backgroundColor: `${look.tint}26` }]}>
        <AppText style={styles.tileIcon} accessible={false}>{icon ?? look.icon}</AppText>
      </View>
      <View style={styles.flex}>
        <AppText variant="bodyStrong" numberOfLines={2}>{label}</AppText>
        <AppText variant="caption" color="textSecondary">{subtitle}</AppText>
        {known > 0 ? (
          <View style={styles.miniTrack}>
            <View style={[styles.miniFill, { width: `${share * 100}%`, backgroundColor: look.tint }]} />
          </View>
        ) : null}
      </View>
      <AppText variant="heading" color="textMuted" accessible={false}>›</AppText>
    </PressableCard>
  );
}

const createListStyles = (colors: ThemeColors) => StyleSheet.create({
  categoryTile: { width: '48%', flexGrow: 1, alignItems: 'center', gap: 6, paddingVertical: spacing.md, borderWidth: 2 },
  categoryIcon: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1, gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  tile: { width: 52, height: 52, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  tileIcon: { fontSize: 28, lineHeight: 34 },
  miniTrack: { height: 6, marginTop: spacing.xs, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  miniFill: { height: '100%', borderRadius: radius.full },
  trainer: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.xxl,
    backgroundColor: colors.action,
    borderBottomWidth: 5,
    borderBottomColor: colors.actionPressed,
  },
  trainerHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  trainerIcon: { fontSize: 40, lineHeight: 48 },
  onDark: { color: '#FFFFFF' },
  onDarkSoft: { color: 'rgba(255,255,255,0.85)' },
  trainerTrack: { flexDirection: 'row', height: 10, borderRadius: radius.full, backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' },
  trainerFill: { height: '100%', backgroundColor: '#F2B705' },
  learningFill: { backgroundColor: 'rgba(255,255,255,0.6)' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  limitRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.xs },
  limitChip: { minWidth: 36, minHeight: 32, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.sm, borderRadius: radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  limitChipActive: { backgroundColor: '#FFFFFF', borderColor: '#FFFFFF' },
  limitTextActive: { color: '#1E2029', fontWeight: '800' },
});

function VocabularyTopic({ topic, languageId, onBack }: {
  topic: Topic;
  languageId: string;
  onBack: () => void;
}) {
  useVoicesReady();
  const { colors, styles } = useThemedStyles(createStyles);
  const [query, setQuery] = useState('');
  const [cards, setCards] = useState(false);
  const ranked = topic.id === 'common';
  const game = useGame();
  const review = usePracticeReview();
  const savedKeys = new Set(game.state.saved.filter((item) => item.courseId === languageId).map((item) => item.word));
  const source = frequencySource(languageId);
  const search = query.normalize('NFC').trim().toLowerCase();
  const rows = topic.words.map(([word, meaning], index) => ({ word, meaning, rank: index + 1 }))
    .filter(({ word, meaning }) => !search ||
      word.toLowerCase().includes(search) || meaning?.toLowerCase().includes(search));

  if (cards) return <VocabularyFlashcards topic={topic} courseId={languageId} onBack={() => setCards(false)} />;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title={t("‹ Vocabulary")} variant="ghost" style={baseStyles.back} onPress={onBack} />
        <AppText variant="title" accessibilityRole="header">{t(topic.title === 'Home' ? 'Home vocabulary' : topic.title)}</AppText>
        {topic.words.some(([word, meaning]) => meaning && meaning !== word) &&
          <Button title={t('Practise with cards')} variant="secondary" onPress={() => setCards(true)} />}
        {ranked && (
          <TextInput
            style={styles.search}
            value={query}
            onChangeText={setQuery}
            placeholder={t("Search this list")}
            placeholderTextColor={colors.textMuted}
            accessibilityLabel={t("Search the frequency list")}
            autoCapitalize="none"
            autoCorrect={false}
          />
        )}
      </View>
      <FlatList
        style={styles.container}
        contentContainerStyle={baseStyles.list}
        keyboardShouldPersistTaps="handled"
        data={rows}
        keyExtractor={({ rank }) => String(rank)}
        ListHeaderComponent={ranked ? (
          <View style={styles.context}>
            <AppText variant="caption" color="textSecondary">{t(source.note)} {t('English meanings are shown where available.')}</AppText>
            <Link href={source.source}>
              <AppText color="primary" variant="caption">{source.name} · {source.license}</AppText>
            </Link>
          </View>
        ) : undefined}
        renderItem={({ item }) => (
          <Card style={styles.word}>
            {ranked && <AppText variant="small" color="textMuted" style={styles.rank}>{item.rank}</AppText>}
            <View style={[styles.status, { backgroundColor: statusColor(review.words[wordReviewKey(languageId, item.word)]) }]} />
            <View style={styles.wordText}>
              <VocabWord courseId={languageId} word={item.word} variant="bodyStrong" align="left" />
              {item.meaning && item.meaning !== item.word && (
                <AppText variant="caption" color="textSecondary">{item.meaning}</AppText>
              )}
            </View>
            <Pressable
              onPress={() => game.toggleSaved({ courseId: languageId, word: item.word, meaning: item.meaning, at: Date.now() })}
              accessibilityRole="button"
              accessibilityState={{ selected: savedKeys.has(item.word) }}
              accessibilityLabel={savedKeys.has(item.word) ? t('Remove {word} from my words', { word: item.word }) : t('Save {word} to my words', { word: item.word })}
              hitSlop={8}
              style={({ pressed }) => [styles.speaker, pressed && styles.speakerPressed]}
            >
              <AppText variant="heading">{savedKeys.has(item.word) ? '⭐' : '☆'}</AppText>
            </Pressable>
            {canSpeak(languageId) ? (
              <Pressable
                onPress={() => speak(item.word, languageId)}
                accessibilityRole="button"
                accessibilityLabel={t('Play pronunciation of {word}', { word: item.word })}
                hitSlop={8}
                style={({ pressed }) => [styles.speaker, pressed && styles.speakerPressed]}
              >
                <AppText variant="heading">🔊</AppText>
              </Pressable>
            ) : null}
          </Card>
        )}
        ListEmptyComponent={topic.id === 'saved' && !search
          ? <EmptyState title={t("No saved words yet")} message={t("Tap ☆ next to any word to save it here.")} />
          : <EmptyState title={t("No matching words")} message={t("Try another spelling or search term.")} />}
        ListFooterComponent={topic.examples.length || topic.recap ? (
          <View style={styles.context}>
            {topic.examples.length > 0 && (
              <AppText variant="heading" accessibilityRole="header">{t("In context")}</AppText>
            )}
            {topic.examples.map((example) => (
              <Card style={styles.context} key={example.text}>
                {example.review > 0 && (
                  <AppText variant="label" color="primary">
                    {example.review === 1 ? t("Revisits 1 earlier term") : t('Revisits {n} earlier terms', { n: example.review })}
                  </AppText>
                )}
                <AppText>{example.text}</AppText>
                {example.reading ? <AppText variant="caption" color="textSecondary">{example.reading}</AppText> : null}
                {example.translation && <AppText color="textSecondary">{example.translation}</AppText>}
              </Card>
            ))}
            {topic.recap && (
              <Card style={styles.context}>
                <AppText variant="label" color="primary">{t('Review')} · {topic.recap.theme}</AppText>
                <AppText>{topic.recap.text}</AppText>
                {topic.recap.translation && <AppText color="textSecondary">{topic.recap.translation}</AppText>}
              </Card>
            )}
          </View>
        ) : undefined}
      />
    </View>
  );
}

/** Grey = new, orange = learning, green = known. */
function statusColor(schedule: ReviewSchedule | undefined) {
  if (!schedule) return '#C9CED6';
  return (schedule.s ?? 0) >= 21 || schedule.stage >= 3 ? '#1F9D63' : '#E08A00';
}

const baseStyles = StyleSheet.create({
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  list: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.sm },
  flex: { flex: 1 },
  continue: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  continueIcon: { fontSize: 28, lineHeight: 34, width: 40, textAlign: 'center' },
  back: { alignSelf: 'flex-start', marginLeft: -spacing.md },
  modes: { flexDirection: 'row', gap: spacing.sm },
  mode: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: spacing.md },
  modeIcon: { fontSize: 28, lineHeight: 34 },
});

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  speaker: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22,
    backgroundColor: colors.primarySoft },
  speakerPressed: { opacity: 0.6 },
  container: { flex: 1, minHeight: 0 },
  header: { gap: spacing.sm, paddingHorizontal: screenPadding, paddingTop: spacing.sm },
  word: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  wordText: { flex: 1 },
  status: { width: 8, height: 8, borderRadius: 4 },
  rank: { minWidth: 30 },
  context: { gap: spacing.sm },
  search: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
});
