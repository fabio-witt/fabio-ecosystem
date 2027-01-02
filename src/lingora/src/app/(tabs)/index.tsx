import { EcosystemLink } from '@/components/ecosystem-link';
import { brand } from '@/constants/brand';
import { Enter, GrowBar } from '@/components/enter';
import { useBob } from '@/components/motion';
import { HintStat } from '@/components/hint';
import { MedvedSays } from '@/components/medved';
import { usePirateName } from '@/features/game/public-pirate';
import { useCorrectionCards } from '@/features/learn/correction-review';
import { useDailyReview } from '@/features/learn/daily-review';
import { activityDuration, courseForLanguage, nextLesson, type LessonDraft } from '@/features/learn/next-lesson';
import { activityLabel, entriesForUnit, findLesson } from '@/features/learn/catalog';
import { useDeviceState } from '@/lib/device-state';
import { useLearnProgress, useLearnSummary } from '@/features/learn/progress';
import { useTabReselect } from '@/hooks/use-tab-reselect';
import { useRef, type ComponentRef } from 'react';
import { Redirect, router } from 'expo-router';
import Animated from 'react-native-reanimated';
import { Pressable, RefreshControl, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  ErrorState,
  LoadingState,
  PressableCard,
  Screen,
} from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { profileKeys, useMyProfile } from '@/features/profile/api';
import { hasSkippedOnboarding } from '@/features/onboarding/storage';
import { useRefreshOnFocus } from '@/hooks/use-refresh-on-focus';
import { useSession } from '@/providers/session-provider';
import { getUiLanguage, t } from '@/lib/i18n';
import { medvedPhrases } from '@/features/learn/medved-phrases';
import { PlusTeaser } from '@/features/plus/plus-teaser';
import { HomeProgress } from '@/features/learn/home-progress';
import { InstallPrompt } from '@/features/install/install-prompt';
import { WeakSpotCard } from '@/features/learn/weak-spot';
import { WeekRecapCard } from '@/features/learn/week-recap';
import { openLibrary } from '@/features/learn/public-library';
import { ReminderPrompt } from '@/features/notifications/reminder-prompt';
import { useGame } from '@/features/game/store';
import { useIsGuest } from '@/features/guest/guest';
import { GuestBanner } from '@/features/guest/guest-gate';


export default function HomeScreen() {
  const pirateName = usePirateName();
  const game = useGame();
  const wide = useWindowDimensions().width >= 820;
  const guest = useIsGuest();
  const summaryQuery = useLearnSummary();
  const summary = summaryQuery.data;
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useTabReselect('index', () => {
    scroll.current?.scrollTo({ y: 0, animated: true });
  });
  const { colors, styles } = useThemedStyles(createStyles);
  const profileQuery = useMyProfile();
  const { user } = useSession();
  useRefreshOnFocus(profileKeys.all);
  const progress = useLearnProgress();
  const review = useCorrectionCards();
  const dailyReview = useDailyReview();
  const reviewLabel = dailyReview.due === 1 ? t('1 thing to review') : t('{n} things to review', { n: dailyReview.due });
  const [drafts] = useDeviceState<Record<string, LessonDraft>>(user?.id, 'lessons', {});
  const recent = Object.values(drafts).sort((a, b) => b.updatedAt - a.updatedAt).find(({ id }) => findLesson(id));
  const due = review.data?.filter((card) => card.due).length ?? 0;

  if (profileQuery.isPending) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

  if (profileQuery.isError) {
    return (
      <Screen>
        <ErrorState
          title={t("Could not load your dashboard")}
          message={profileQuery.error.message}
          onRetry={() => profileQuery.refetch()}
        />
      </Screen>
    );
  }

  const { profile, languages } = profileQuery.data;

  // New users without languages start with the short onboarding.
  if (languages.length === 0 && user && !hasSkippedOnboarding(user.id)) {
    return <Redirect href="/onboarding" />;
  }
  const displayName = profile?.full_name || profile?.username || 'there';
  const firstName = displayName.split(' ')[0];
  const learning = languages.filter((language) => language.type === 'learning');

  const selected = learning.flatMap((language) => {
    const course = courseForLanguage(language.name);
    const entry = course && nextLesson(course, language.level, progress.data);
    return course && entry ? [{ course, entry }] : [];
  })[0];
  // Continue where you stopped: an unfinished lesson started after the last
  // finished one, otherwise the lesson after the last finished one.
  const last = game.state.lastLesson;
  const afterLast = (() => {
    if (!last) return undefined;
    const found = findLesson(last.entryId);
    if (!found) return undefined;
    const all = found.course.units.flatMap(entriesForUnit);
    const following = all.slice(all.findIndex((item) => item.id === last.entryId) + 1).find((item) => progress.data?.[item.id] === undefined)
      ?? nextLesson(found.course, null, progress.data);
    return following ? { course: found.course, entry: following } : undefined;
  })();
  const next = progress.data === undefined && (progress.isPending || progress.isError) ? undefined
    : recent && (!last || recent.updatedAt > last.at) ? findLesson(recent.id) : afterLast ?? (recent ? findLesson(recent.id) : selected);
  const resuming = next?.entry.id === recent?.id && !!recent;


  const missingProfileSteps = [
    !profile?.conversation_topics && t('a conversation topic'),
    !profile?.bio && t('a short bio'),
    languages.length === 0 && t('your languages'),
  ].filter(Boolean) as string[];

  return (
    <Screen>
      <ScrollView
        ref={scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={profileQuery.isRefetching || progress.isRefetching || summaryQuery.isRefetching}
            onRefresh={() => {
              profileQuery.refetch();
              progress.refetch();
              summaryQuery.refetch();
            }}
            tintColor={colors.primary}
          />
        }
      >
        {guest ? <GuestBanner /> : null}

        {/* Greeting with today's numbers in one line */}
        <View style={styles.greeting}>
          <AppText variant="title">{brand.gamified ? t('Ahoy, {name}!', { name: firstName }) : t('Hello, {name}!', { name: firstName })}</AppText>
          <View style={styles.chips}>
            <StatChip icon="🔥" value={summary?.streak ?? 0} label={t('Streak')}
              hint={t('Your streak: days in a row on which you finished a lesson. One new lesson today keeps it going.')} />
            <StatChip icon="💎" value={game.state.gems} label={t('Gems')}
              hint={t('You earn gems with lessons, chests and challenges. Spend them in the shop on outfits for Fabio.')} />
          </View>
        </View>

        <View style={wide ? styles.columns : styles.stack}>
        <View style={wide ? styles.mainColumn : styles.stack}>
        {brand.gamified ? <MedvedSays mood={summary?.goal_done_today ? 'cheer' : 'wave'} message={medvedMessage(summary, medvedPhrases(next?.course.id, getUiLanguage()).hello, pirateName)} /> : null}

        {/* The one thing to do: continue where you stopped on your path. */}
        <Enter style={styles.hero}>
          {brand.gamified ? <HeroSea /> : null}
          <AppText style={styles.heroLabel}>{next ? `${t('Continue learning')} · ${t(next.course.name)}` : t('Continue learning')}</AppText>
          {progress.isError ? <AppText color="danger">{t('Saved progress could not be loaded on this device.')}</AppText> : null}
          {next ? (
            <>
              <AppText style={styles.heroTitle} numberOfLines={2}>{next.entry.title}</AppText>
              <AppText style={styles.heroMeta}>{t(activityLabel(next.entry))} · {t('about {n} min', { n: activityDuration(next.entry.ex) })}</AppText>
            </>
          ) : null}
          <Pressable onPress={() => next ? router.push({ pathname: '/lesson/[id]', params: { id: next.entry.id } }) : router.push('/learn')}
            accessibilityRole="button" style={({ pressed }) => [styles.heroButton, pressed && styles.heroPressed]}>
            <AppText style={styles.heroButtonText}>{next ? (resuming ? t('▶ Resume lesson') : t('▶ Continue on my path')) : t('Open Learn')}</AppText>
          </Pressable>
          {next ? (
            <Pressable onPress={() => router.push('/learn')} accessibilityRole="button" hitSlop={6}>
              <AppText style={styles.heroLink}>{t('Show my path')} ›</AppText>
            </Pressable>
          ) : null}
        </Enter>

        {summary && summary.daily_goal_xp > 0 ? (
          <Card style={styles.card}>
            <View style={styles.planHead}>
              <AppText variant="bodyStrong">{t('Today')}</AppText>
              <AppText variant="caption" color={summary.goal_done_today ? 'success' : 'textSecondary'}>{summary.daily_xp} / {summary.daily_goal_xp} XP</AppText>
            </View>
            <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: summary.daily_goal_xp, now: Math.min(summary.daily_xp, summary.daily_goal_xp) }} style={styles.goalTrack}>
              <GrowBar share={summary.daily_xp / summary.daily_goal_xp} duration={900} delay={250} style={styles.goalFill} />
            </View>
          </Card>
        ) : null}

        {dailyReview.due > 0 ? (
          <PressableCard style={styles.moreCard} onPress={() => router.push('/daily-review')} accessibilityLabel={reviewLabel}>
            {brand.gamified ? <AppText style={styles.dailyIcon} accessible={false}>🔁</AppText> : null}
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{reviewLabel}</AppText>
              <AppText variant="caption" color="textSecondary">{t('About {m} min – repeating now makes them stick.', { m: Math.max(2, Math.ceil(dailyReview.items.length / 2)) })}</AppText>
            </View>
            <AppText variant="heading" color="primary" accessible={false}>›</AppText>
          </PressableCard>
        ) : null}

        {next ? <WeakSpotCard course={next.course} /> : null}
        {guest ? null : <WeekRecapCard />}

        <InstallPrompt />
        {game.state.totals.lessons >= 1 ? <ReminderPrompt /> : null}
        </View>
        {/* On tablets and computers the rest sits beside the lesson instead of far below it. */}
        <View style={wide ? styles.sideColumn : styles.stack}>
        {/* Corrections from partners are personal, so they stay here. */}
        {due > 0 ? (
          <Card style={styles.card}>
            <Button title={due === 1 ? t('Review 1 correction') : t('Review {n} corrections', { n: due })} size="sm" variant="secondary"
              onPress={() => router.push('/correction-review')} />
          </Card>
        ) : null}

        {/* Everything else is one tap away */}
        <PressableCard style={styles.moreCard} onPress={() => router.push('/goals')} accessibilityLabel={brand.gamified ? t('Quests & more') : t('Goals & more')}>
          <AppText style={styles.dailyIcon} accessible={false}>{brand.gamified ? '🏆' : '🎯'}</AppText>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">{brand.gamified ? t('Quests & more') : t('Goals & more')}</AppText>
            <AppText variant="caption" color="textSecondary">
              {brand.gamified ? t('Today’s plan, quests, chests, challenges, league and shop') : t('Today’s plan, words of the day and more to discover')}
            </AppText>
          </View>
          <AppText variant="heading" color="primary" accessible={false}>›</AppText>
        </PressableCard>

        <PressableCard style={styles.moreCard} onPress={() => openLibrary(next?.course)} accessibilityLabel={t('Public grammar library')}>
          <AppText style={styles.dailyIcon} accessible={false}>🌐</AppText>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">{t('Public grammar library')}</AppText>
            <AppText variant="caption" color="textSecondary">{t('Look up any rule – with tables, common mistakes and a quick check')}</AppText>
          </View>
          <AppText variant="heading" color="primary" accessible={false}>›</AppText>
        </PressableCard>

        <HomeProgress course={next?.course} entryId={next?.entry.id} />

        <PlusTeaser />

        {/* Complete profile */}
        {missingProfileSteps.length > 0 && game.state.totals.lessons >= 2 ? (
          <PressableCard
            style={styles.completeCard}
            onPress={() => router.push('/edit-profile')}
            accessibilityLabel={t("Complete your profile")}
          >
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{t("Complete your profile")}</AppText>
              <AppText variant="caption" color="textSecondary" numberOfLines={2}>
                {t('Add {steps} to get better matches.', { steps: missingProfileSteps.join(', ') })}
              </AppText>
            </View>
            <AppText variant="title" color="textMuted">›</AppText>
          </PressableCard>
        ) : null}

        <EcosystemLink />
        </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

function medvedMessage(
  summary: { daily_xp: number; daily_goal_xp: number; goal_done_today: boolean; streak: number } | undefined,
  hello: string,
  name: string,
) {
  if (!summary) return t("{hello} I'm {name}. Let's learn something today.", { hello, name });
  if (summary.goal_done_today) return t("You learned today – {n}-day streak. I'm proud of you!", { n: summary.streak });
  return summary.streak > 0
      ? t('Keep your {n}-day streak alive with one lesson!', { n: summary.streak })
      : t("{hello} I'm {name}. One short lesson starts your streak.", { hello, name });
}

/** A ship on the waves behind the "continue" card. */
function HeroSea() {
  const { styles } = useThemedStyles(createStyles);
  const ship = useBob(true, 7, 1700);
  const island = useBob(true, 3, 2300);
  return (
    <View pointerEvents="none" style={styles.sea} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[styles.wave, styles.waveBack]} />
      <View style={styles.wave} />
      <Animated.View style={[styles.seaIsland, island]}><AppText style={styles.seaSmall}>🏝️</AppText></Animated.View>
      <Animated.View style={[styles.seaShip, ship]}><AppText style={styles.seaIcon}>⛵</AppText></Animated.View>
    </View>
  );
}

function StatChip({ icon, value, label, hint }: { icon: string; value: number; label: string; hint: string }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <HintStat icon={icon} value={value} title={label} text={hint} style={styles.chip}>
      {/* Professional mode: a word instead of the emoji. */}
      {brand.gamified
        ? <AppText style={styles.chipIcon} accessible={false}>{icon}</AppText>
        : <AppText variant="caption" color="textSecondary" accessible={false}>{label}</AppText>}
      <AppText variant="bodyStrong">{value.toLocaleString('en-GB')}</AppText>
    </HintStat>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  moreCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  heroLink: { color: brand.gamified ? '#FFFFFF' : colors.primary, opacity: 0.9, fontSize: 14, fontWeight: '800', textAlign: 'center', marginTop: spacing.sm },
  container: {
    paddingHorizontal: screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  flex: { flex: 1 },
  stack: { gap: spacing.md },
  columns: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.lg },
  mainColumn: { flex: 3, gap: spacing.md },
  sideColumn: { flex: 2, gap: spacing.md },
  bold: { fontWeight: '800' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bell: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
  bellIcon: { fontSize: 18, lineHeight: 22 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logoIcon: {
    width: 32, height: 32, borderRadius: radius.md, backgroundColor: colors.action,
    alignItems: 'center', justifyContent: 'center',
  },
  greeting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.xs },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.sm, paddingVertical: 4,
    borderRadius: radius.full, backgroundColor: colors.surfaceMuted,
  },
  chipIcon: { fontSize: 14, lineHeight: 18 },
  card: { gap: spacing.sm },
  sea: { ...StyleSheet.absoluteFill, overflow: 'hidden', borderRadius: radius.xxl },
  wave: { position: 'absolute', right: -70, top: 62, width: 260, height: 260, borderRadius: 130, backgroundColor: 'rgba(63,167,214,0.20)' },
  waveBack: { right: -20, top: 40, width: 320, height: 320, borderRadius: 160, backgroundColor: 'rgba(63,167,214,0.14)' },
  seaShip: { position: 'absolute', right: 20, top: 14 },
  seaIsland: { position: 'absolute', right: 74, top: 14, opacity: 0.85 },
  seaIcon: { fontSize: 38, lineHeight: 46 },
  seaSmall: { fontSize: 20, lineHeight: 26 },
  hero: {
    gap: spacing.sm, padding: spacing.lg, borderRadius: radius.xxl,
    backgroundColor: brand.gamified ? '#0F4C75' : colors.surface, borderBottomWidth: brand.gamified ? 6 : 1, borderBottomColor: brand.gamified ? '#0A3352' : colors.borderSubtle,
    ...(brand.gamified ? {} : { borderWidth: 1, borderColor: colors.borderSubtle }),
  },
  heroLabel: { minHeight: brand.gamified ? 44 : undefined, paddingRight: brand.gamified ? 104 : 0, color: brand.gamified ? 'rgba(255,255,255,0.85)' : colors.textSecondary, fontSize: 13, lineHeight: 18, fontWeight: '800', letterSpacing: 0.5 },
  heroTitle: { color: brand.gamified ? '#FFFFFF' : colors.text, fontSize: 26, lineHeight: 32, fontWeight: '900' },
  heroMeta: { color: brand.gamified ? 'rgba(255,255,255,0.85)' : colors.textSecondary, fontSize: 13, lineHeight: 18, fontWeight: '700' },
  heroButton: {
    alignItems: 'center', justifyContent: 'center', minHeight: 54, marginTop: spacing.xs, borderRadius: radius.xl,
    backgroundColor: brand.gamified ? '#F2C230' : colors.action, borderBottomWidth: brand.gamified ? 5 : 0, borderBottomColor: '#B98A0B',
    ...(brand.gamified ? {} : { borderRadius: radius.full }),
  },
  heroPressed: { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
  heroButtonText: { color: brand.gamified ? '#0A3352' : '#FFFFFF', fontSize: 17, lineHeight: 22, fontWeight: '900' },
  completeCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dailyReview: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md,
    borderRadius: radius.lg, backgroundColor: colors.primarySoft,
  },
  dailyIcon: { fontSize: 26, lineHeight: 32 },
  quickActions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
  emptyLanguages: { alignItems: 'center', gap: spacing.md },
  languageGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  languageChip: {
    flexGrow: 1, flexBasis: '45%', flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    padding: spacing.sm, borderRadius: radius.lg, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.borderSubtle,
  },
  unlockCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  planHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  goalTrack: { height: 8, backgroundColor: colors.surfaceMuted, borderRadius: radius.full, overflow: 'hidden' },
  goalFill: { height: '100%', backgroundColor: colors.primary, borderRadius: radius.full },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  planCheck: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  planCheckOn: { backgroundColor: colors.success, borderColor: colors.success },
  planTick: { color: '#FFFFFF', fontWeight: '900', fontSize: 14, lineHeight: 18 },
  planDone: { color: colors.textSecondary, textDecorationLine: 'line-through' },
  shopCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.xl, backgroundColor: '#0F4C75', borderWidth: 2, borderColor: '#E0A800', borderBottomWidth: 6 },
  shopKicker: { color: '#F2C230', fontSize: 12, lineHeight: 16, fontWeight: '900', letterSpacing: 1 },
  shopTitle: { color: '#FFFFFF', fontSize: 18, lineHeight: 23, fontWeight: '900' },
  shopText: { color: 'rgba(255,255,255,0.85)', fontSize: 13, lineHeight: 18 },
  shopGems: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.full, backgroundColor: '#F2C230' },
  shopGemsText: { color: '#3D2E00', fontWeight: '900' },
});
