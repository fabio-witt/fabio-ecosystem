import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBob } from '@/components/motion';
import { AppText } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { levelColors } from './badges';
import { cefrLevels, cefrNames, levelForUnit, type CefrLevel, type Course, type Lesson } from './catalog';
import { grammarDna, reviewForecast, type RuleState } from './grammar-dna';
import { usePracticeReview } from './practice-review';
import { openLibrary } from './public-library';
import { starsForScore } from './progress';
import { learnedVerbs, verbBookFor } from './verbs';

const GOLD = '#F2B705';
const GOLD_EDGE = '#B98A00';

type Status = 'new' | 'practised' | 'mastered';

function statusOf(score?: number): Status {
  if (score === undefined) return 'new';
  return starsForScore(score) === 3 ? 'mastered' : 'practised';
}

function openRule(lesson: Lesson) {
  router.push({ pathname: '/lesson/[id]', params: { id: lesson.id, view: 'grammar' } });
}

function practise(lesson: Lesson) {
  router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } });
}

function Stars({ score }: { score?: number }) {
  const { styles } = useThemedStyles(createStyles);
  const stars = score === undefined ? 0 : starsForScore(score);
  return (
    <AppText style={styles.stars} accessibilityLabel={t('{n} of 3 stars', { n: stars })}>
      {'★'.repeat(stars)}<AppText style={styles.starsEmpty}>{'★'.repeat(3 - stars)}</AppText>
    </AppText>
  );
}

/**
 * One grammar rule as a game card: level tile, title, pattern, stars and
 * two actions (read the rule, practise it).
 */
export function RuleCard({ lesson, done, score, level, number }: {
  lesson: Lesson; done?: boolean; score?: number; level?: CefrLevel; number?: number;
}) {
  const { colors, styles } = useThemedStyles(createStyles);
  const status = statusOf(score ?? (done ? 0 : undefined));
  const tint = level ? levelColors[level] : colors.action;
  const statusLabel = status === 'mastered' ? t('Mastered') : status === 'practised' ? t('Practised') : t('New');
  return (
    <View style={[styles.card, status === 'mastered' && styles.cardMastered]}>
      <Pressable onPress={() => openRule(lesson)} style={({ pressed }) => [styles.cardMain, pressed && styles.pressed]}
        accessibilityRole="button" accessibilityLabel={`${lesson.title}. ${statusLabel}. ${t('Open the full explanation.')}`}>
        <View style={[styles.tile, {
          backgroundColor: status === 'mastered' ? GOLD : tint,
          borderBottomColor: status === 'mastered' ? GOLD_EDGE : 'rgba(0,0,0,0.25)',
        }]}>
          <AppText style={styles.tileText}>{status === 'mastered' ? '👑' : status === 'practised' ? '✓' : number ?? '•'}</AppText>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.titleRow}>
            <AppText variant="bodyStrong" style={styles.flex} numberOfLines={2}>{lesson.title}</AppText>
            <View style={[styles.chip, status === 'new' && styles.chipNew, status === 'mastered' && styles.chipMastered]}>
              <AppText variant="small" style={[styles.chipText, status === 'mastered' && styles.chipTextMastered]}>{statusLabel}</AppText>
            </View>
          </View>
          {lesson.structure ? (
            <View style={[styles.pattern, { borderLeftColor: tint }]}>
              <AppText variant="caption" style={styles.patternText} numberOfLines={3}>{lesson.structure}</AppText>
            </View>
          ) : null}
          <AppText variant="caption" color="textSecondary" numberOfLines={2}>{lesson.rule}</AppText>
        </View>
      </Pressable>
      <View style={styles.cardFoot}>
        <Stars score={score} />
        <View style={styles.actions}>
          <Pressable onPress={() => openRule(lesson)} style={({ pressed }) => [styles.action, pressed && styles.pressed]} accessibilityRole="button">
            <AppText variant="caption" color="primary" style={styles.bold}>📖 {t('Rule')}</AppText>
          </Pressable>
          <Pressable onPress={() => practise(lesson)} style={({ pressed }) => [styles.action, styles.actionMain, pressed && styles.pressed]} accessibilityRole="button">
            <AppText variant="caption" style={[styles.bold, styles.onAction]}>✍️ {status === 'mastered' ? t('Again') : t('Practise')}</AppText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

/**
 * Every grammar rule of the course as a clear table of contents: the next rule
 * on top with one button, then the chosen level with its chapters and numbered rules.
 */
export function GrammarLibrary({ course, scores }: { course: Course; scores?: Record<string, number> }) {
  const { styles } = useThemedStyles(createStyles);
  const chapters = course.units
    .map((unit, index) => ({ unit, level: levelForUnit(course, index) }))
    .filter(({ unit }) => unit.lessons.length > 0);
  const rules = chapters.flatMap(({ unit, level }) => unit.lessons.map((lesson) => ({ lesson, level })));
  const scoreOf = (id: string) => scores?.[id];
  // Grammar DNA: per rule new / due / shaky / solid, from scores and the mistakes still to hold.
  const { mistakes } = usePracticeReview();
  const [now] = useState(() => Date.now());
  const dna = grammarDna(rules.map(({ lesson }) => lesson.id), scores, mistakes, now);
  const signalOf = (id: string) => dna.signals.get(id);
  const focus = dna.focus ? rules.find(({ lesson }) => lesson.id === dna.focus?.id) : undefined;
  const otherDue = dna.counts.due - (dna.focus && dna.focus.due > 0 ? 1 : 0);
  const courseRuleIds = new Set(rules.map(({ lesson }) => lesson.id));
  const forecast = reviewForecast(mistakes.filter((card) => courseRuleIds.has(card.entryId)).map((card) => card.dueAt), now);
  const practised = rules.filter(({ lesson }) => scoreOf(lesson.id) !== undefined).length;
  const next = rules.find(({ lesson }) => scoreOf(lesson.id) === undefined)
    ?? rules.find(({ lesson }) => statusOf(scoreOf(lesson.id)) !== 'mastered');
  const bob = useBob(!!next && practised === 0, 3, 1600);
  const levels = cefrLevels.filter((item) => chapters.some((chapter) => chapter.level === item));
  const [level, setLevel] = useState<CefrLevel | null>(null);
  const shownLevel: CefrLevel = level ?? next?.level ?? levels[0];
  const inLevel = rules.filter((rule) => rule.level === shownLevel);
  const doneInLevel = inLevel.filter(({ lesson }) => scoreOf(lesson.id) !== undefined).length;
  const tint = levelColors[shownLevel];
  // Rules are numbered through the whole level.
  const numberOf = new Map(inLevel.map(({ lesson }, index) => [lesson.id, index + 1]));
  const totalStars = rules.reduce((sum, { lesson }) => {
    const score = scoreOf(lesson.id);
    return sum + (score === undefined ? 0 : starsForScore(score));
  }, 0);
  const masteredCount = rules.filter(({ lesson }) => statusOf(scoreOf(lesson.id)) === 'mastered').length;

  const verbs = verbBookFor(course.id);
  const metVerbs = verbs ? learnedVerbs(course, scores).size : 0;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {verbs ? (
        <Pressable onPress={() => router.push({ pathname: '/verbs', params: { course: course.id } })} accessibilityRole="button"
          style={({ pressed }) => [styles.verbCard, pressed && styles.pressed]}>
          <AppText style={styles.verbIcon} accessible={false}>📚</AppText>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">{t('The {n} most used verbs', { n: verbs.verbs.length })}</AppText>
            <AppText variant="caption" color="textSecondary">{t('All tenses · {n} already met on your path', { n: metVerbs })}</AppText>
          </View>
          <AppText variant="heading" color="primary">›</AppText>
        </Pressable>
      ) : null}
      <Pressable onPress={() => openLibrary(course)} accessibilityRole="link"
        style={({ pressed }) => [styles.verbCard, pressed && styles.pressed]}>
        <AppText style={styles.verbIcon} accessible={false}>🌐</AppText>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">{t('Public grammar library')}</AppText>
          <AppText variant="caption" color="textSecondary">{t('Every rule as a web page: short answer, table, common mistakes, quick check – easy to share')}</AppText>
        </View>
        <AppText variant="heading" color="primary">›</AppText>
      </Pressable>
      {next ? (
        <Animated.View style={bob}>
          <Pressable onPress={() => openRule(next.lesson)} accessibilityRole="button"
            accessibilityLabel={t('Start: {title}', { title: next.lesson.title })}
            style={({ pressed }) => [styles.nextCard, pressed && styles.pressed]}>
            <View style={[styles.nextTile, { backgroundColor: levelColors[next.level] }]}>
              <AppText style={styles.nextTileText}>{next.level}</AppText>
            </View>
            <View style={styles.flex}>
              <AppText variant="label" style={styles.nextLabel}>{practised ? t('YOUR NEXT STEP') : t('START HERE')}</AppText>
              <AppText variant="bodyStrong" style={styles.nextTitle} numberOfLines={2}>{next.lesson.title}</AppText>
              <AppText variant="small" style={styles.nextHint}>{t('Read the rule (1 min), then practise')}</AppText>
            </View>
            <View style={styles.nextButton}><AppText variant="bodyStrong" style={styles.spotMainText}>▶ {t('Start')}</AppText></View>
          </Pressable>
        </Animated.View>
      ) : (
        <View style={styles.allDone}>
          <AppText variant="heading" align="center">🏆 {t('Every rule mastered. Amazing!')}</AppText>
        </View>
      )}

      {/* Grammar DNA: how well each rule is held – counts, not made-up percentages. */}
      <View style={styles.mastery} accessibilityLabel={t('Your grammar DNA')}>
        <AppText variant="bodyStrong">🧬 {t('Your grammar DNA')}</AppText>
        <View style={styles.dnaTrack} accessible={false}>
          {dnaOrder.map((state) => dna.counts[state] > 0 ? (
            <View key={state} style={[styles.dnaPart, { flex: dna.counts[state], backgroundColor: dnaColors[state] }]} />
          ) : null)}
        </View>
        <View style={styles.dnaLegend}>
          {dnaOrder.map((state) => (
            <View key={state} style={styles.dnaItem}>
              <View style={[styles.dnaDot, { backgroundColor: dnaColors[state] }]} />
              <AppText variant="small" color="textSecondary">{t(dnaLabels[state])} {dna.counts[state]}</AppText>
            </View>
          ))}
        </View>
        <AppText variant="caption" color="textSecondary">
          ⭐ {t('{n} of {total} stars', { n: totalStars, total: rules.length * 3 })} · 👑 {t('{n} rules mastered', { n: masteredCount })}
          {dna.overcome > 0 ? ` · 💪 ${t('{n} mistakes overcome', { n: dna.overcome })}` : ''}
        </AppText>
        {forecast.month > 0 ? (
          <AppText variant="small" color="textSecondary">
            🔮 {t('Reviews: today {today} · tomorrow {tomorrow} · 7 days {week} · 30 days {month}', { ...forecast })}
          </AppText>
        ) : null}
        {!dna.enoughData ? (
          <AppText variant="small" color="textMuted">{t('Still little data – the picture gets sharper with every rule you practise.')}</AppText>
        ) : null}
      </View>

      {focus && dna.focus ? (
        <Pressable onPress={() => router.push({ pathname: '/practice-review', params: { rule: focus.lesson.id } })} accessibilityRole="button"
          style={({ pressed }) => [styles.reviewCard, pressed && styles.pressed]}>
          <AppText style={styles.verbIcon} accessible={false}>🎯</AppText>
          <View style={styles.flex}>
            <AppText variant="label" style={styles.focusLabel}>{t('YOUR WEAK SPOT')}</AppText>
            <AppText variant="bodyStrong" numberOfLines={2}>{focus.lesson.title}</AppText>
            <AppText variant="caption" color="textSecondary">
              {t('{n} of your mistakes here are not held yet. A short focused round (about {m} min) helps.', { n: Math.max(dna.focus.open, dna.focus.due), m: Math.max(2, Math.ceil(Math.max(dna.focus.open, dna.focus.due) / 2)) })}
            </AppText>
          </View>
          <AppText variant="heading" color="primary" accessible={false}>›</AppText>
        </Pressable>
      ) : null}
      {otherDue > 0 ? (
        <Pressable onPress={() => router.push('/practice-review')} accessibilityRole="button" style={styles.skipLink}>
          <AppText variant="caption" color="primary" style={styles.bold}>
            🔁 {otherDue === 1 ? t('1 rule needs review') : t('{n} rules need review', { n: otherDue })} ›
          </AppText>
        </Pressable>
      ) : null}

      <View style={styles.levelRow} accessibilityRole="tablist">
        {levels.map((item) => {
          const count = rules.filter((rule) => rule.level === item);
          const doneHere = count.filter(({ lesson }) => scoreOf(lesson.id) !== undefined).length;
          const selected = item === shownLevel;
          return (
            <Pressable key={item} onPress={() => setLevel(item)} accessibilityRole="tab" accessibilityState={{ selected }}
              style={[styles.levelChip, selected && { backgroundColor: levelColors[item], borderColor: levelColors[item] }]}>
              <AppText variant="bodyStrong" style={selected ? styles.levelChipTextOn : undefined}>{item}</AppText>
              <AppText variant="small" style={selected ? styles.levelChipTextOn : undefined} color={selected ? undefined : 'textSecondary'}>{doneHere}/{count.length}</AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.levelHead}>
        <AppText variant="heading" accessibilityRole="header">{shownLevel} · {t(cefrNames[shownLevel])}</AppText>
        <AppText variant="caption" color="textSecondary">{t('{n} of {total} rules practised', { n: doneInLevel, total: inLevel.length })}</AppText>
        <View style={styles.chapterTrack}>
          <View style={[styles.chapterFill, { width: `${Math.max(2, inLevel.length ? (doneInLevel / inLevel.length) * 100 : 0)}%`, backgroundColor: tint }]} />
        </View>
      </View>

      {chapters.map(({ unit, level: chapterLevel }, chapterIndex) => {
        if (chapterLevel !== shownLevel) return null;
        const done = unit.lessons.filter((lesson) => scoreOf(lesson.id) !== undefined).length;
        return (
          <View key={`${unit.title}-${chapterIndex}`} style={styles.chapterCard}>
            <View style={styles.chapterHead}>
              <AppText variant="bodyStrong" style={styles.flex} numberOfLines={2}>{unit.title}</AppText>
              <AppText variant="caption" color={done === unit.lessons.length ? 'success' : 'textSecondary'} style={styles.bold}>
                {done === unit.lessons.length ? '🏆 ' : ''}{done}/{unit.lessons.length}
              </AppText>
            </View>
            {unit.lessons.map((lesson) => {
              const status = statusOf(scoreOf(lesson.id));
              const isNext = lesson.id === next?.lesson.id;
              const signal = signalOf(lesson.id);
              const needsReview = signal?.state === 'due';
              const toHold = signal?.state === 'shaky' && signal.open > 0;
              return (
                <Pressable key={lesson.id} onPress={() => openRule(lesson)} accessibilityRole="button"
                  style={({ pressed }) => [styles.ruleRow, isNext && styles.ruleRowNext, pressed && styles.pressed]}>
                  <View style={[styles.ruleNumber, status !== 'new' && { backgroundColor: status === 'mastered' ? GOLD : tint, borderColor: 'transparent' }]}>
                    <AppText variant="small" style={[styles.bold, status !== 'new' && styles.onAction]}>
                      {status === 'mastered' ? '👑' : status === 'practised' ? '✓' : numberOf.get(lesson.id)}
                    </AppText>
                  </View>
                  <AppText variant="callout" style={[styles.flex, isNext && styles.bold]} numberOfLines={2}>{lesson.title}</AppText>
                  {isNext ? (
                    <View style={[styles.action, styles.actionMain]}><AppText variant="caption" style={[styles.bold, styles.onAction]}>{t('Next')}</AppText></View>
                  ) : needsReview ? (
                    <View style={styles.reviewChip}><AppText variant="small" style={styles.reviewChipText}>🔁 {t('Review')}</AppText></View>
                  ) : toHold ? (
                    <View style={styles.holdChip}><AppText variant="small" style={styles.holdChipText}>{t('Shaky')}</AppText></View>
                  ) : status !== 'new' ? <Stars score={scoreOf(lesson.id)} /> : <AppText color="textMuted" accessible={false}>›</AppText>}
                </Pressable>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}

const dnaOrder: RuleState[] = ['solid', 'shaky', 'due', 'new'];
const dnaLabels: Record<RuleState, string> = { solid: 'Solid', shaky: 'Shaky', due: 'Due', new: 'New' };
const dnaColors: Record<RuleState, string> = { solid: GOLD, shaky: '#4A90D9', due: '#E8833A', new: '#C9CED6' };

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  dnaTrack: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden', backgroundColor: colors.surfaceMuted, gap: 2 },
  dnaPart: { height: 12 },
  dnaLegend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  dnaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dnaDot: { width: 10, height: 10, borderRadius: 5 },
  focusLabel: { color: '#B5561A', fontWeight: '800' },
  holdChip: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: '#DCEBFA' },
  holdChipText: { fontWeight: '800', color: '#1F4E80' },
  verbCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  verbIcon: { fontSize: 28 },
  reviewCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, borderWidth: 2, borderColor: '#E8833A', backgroundColor: colors.surface },
  reviewChip: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: '#FDE7D6' },
  reviewChipText: { fontWeight: '800', color: '#8A3D06' },
  mastery: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  masteryTrack: { height: 8, borderRadius: 4, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  masteryFill: { height: 8, borderRadius: 4, backgroundColor: '#E0A800' },
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ translateY: 1 }] },
  levelRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  levelChip: { minWidth: 58, alignItems: 'center', paddingVertical: 6, paddingHorizontal: spacing.sm, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  levelChipTextOn: { color: '#FFFFFF' },
  nextCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.xl, backgroundColor: colors.action, borderBottomWidth: 4, borderBottomColor: colors.actionPressed },
  nextTile: { width: 48, height: 48, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  nextTileText: { color: '#FFFFFF', fontWeight: '900', fontSize: 16 },
  nextLabel: { color: GOLD, fontWeight: '800' },
  nextTitle: { color: '#FFFFFF' },
  nextHint: { color: 'rgba(255,255,255,0.8)' },
  nextButton: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.lg, backgroundColor: GOLD, borderBottomWidth: 3, borderBottomColor: GOLD_EDGE },
  levelHead: { gap: spacing.xs },
  chapterCard: { gap: 2, padding: spacing.md, borderRadius: radius.xl, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  ruleNumber: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  ruleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.xs, borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  ruleRowNext: { backgroundColor: colors.primarySoft, borderRadius: radius.lg, borderTopColor: 'transparent' },
  ruleLater: { color: colors.textSecondary },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', padding: spacing.md, borderRadius: radius.xl, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  stat: { fontWeight: '800' },
  howTo: { gap: 4, marginTop: spacing.xs, padding: spacing.sm, borderRadius: radius.lg, backgroundColor: 'rgba(0,0,0,0.18)' },
  skipLink: { alignSelf: 'center', paddingVertical: spacing.xs },
  ruleMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  ruleIcon: { fontSize: 18, lineHeight: 22 },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: screenPadding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.xxl,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.borderSubtle,
  },
  heroStats: { flex: 1, gap: 2 },
  spotlight: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.xxl,
    backgroundColor: colors.action,
    borderBottomWidth: 5,
    borderBottomColor: colors.actionPressed,
  },
  spotlightLabel: { color: GOLD, fontWeight: '800' },
  spotlightTitle: { color: '#FFFFFF' },
  spotlightText: { color: 'rgba(255,255,255,0.85)' },
  spotlightActions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  spotButton: {
    flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.lg, borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)',
  },
  spotButtonMain: { minHeight: 52, marginTop: spacing.sm, alignItems: 'center', justifyContent: 'center', borderRadius: radius.lg, backgroundColor: GOLD, borderBottomWidth: 4, borderBottomColor: GOLD_EDGE },
  spotMainText: { color: '#3D2E00' },
  allDone: { padding: spacing.lg, borderRadius: radius.xxl, backgroundColor: `${GOLD}33` },
  chapter: { gap: spacing.sm },
  chapterHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  levelBadge: { minWidth: 42, height: 42, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xs },
  levelText: { color: '#FFFFFF', fontWeight: '900', fontSize: 14 },
  trophy: { fontSize: 26, lineHeight: 32 },
  chapterTrack: { height: 8, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  chapterFill: { height: '100%', borderRadius: radius.full },
  card: {
    borderRadius: radius.xl,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  cardMastered: { borderColor: GOLD, borderBottomColor: GOLD_EDGE },
  cardMain: { flexDirection: 'row', gap: spacing.md, padding: spacing.md },
  tile: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 4 },
  tileText: { color: '#FFFFFF', fontWeight: '900', fontSize: 18, lineHeight: 22 },
  cardBody: { flex: 1, gap: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: colors.successSoft },
  chipNew: { backgroundColor: colors.primarySoft },
  chipMastered: { backgroundColor: GOLD },
  chipText: { fontWeight: '800', color: colors.text },
  chipTextMastered: { color: '#3D2E00' },
  pattern: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderLeftWidth: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  patternText: { fontWeight: '700', color: colors.text },
  cardFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  stars: { color: GOLD, fontSize: 18, letterSpacing: 2 },
  starsEmpty: { color: colors.border, fontSize: 18, letterSpacing: 2 },
  actions: { flexDirection: 'row', gap: spacing.sm },
  action: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: colors.primarySoft },
  actionMain: { backgroundColor: colors.action },
  onAction: { color: '#FFFFFF' },
});
