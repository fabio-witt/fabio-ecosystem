import { EcosystemLink } from '@/components/ecosystem-link';
import { brand } from '@/constants/brand';
import { ModeSwitch } from '@/components/mode-switch';
import { WordsOfTheDay } from '@/features/vocabulary/words-of-the-day';
import { Flag } from '@/components/flag';
import { HintStat } from '@/components/hint';
import { Medved, MedvedSays } from '@/components/medved';
import { usePirateName } from '@/features/game/public-pirate';
import { useCorrectionCards } from '@/features/learn/correction-review';
import { activityDuration, courseForLanguage, nextLesson, type LessonDraft } from '@/features/learn/next-lesson';
import { activityLabel, entriesForUnit, findLesson } from '@/features/learn/catalog';
import { useDeviceState } from '@/lib/device-state';
import { useLearnProgress, useLearnSummary } from '@/features/learn/progress';
import { useTabReselect } from '@/hooks/use-tab-reselect';
import { useRef, type ComponentRef } from 'react';
import { Redirect, router } from 'expo-router';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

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
import { profileKeys, useMyProfile, type ProfileLanguage } from '@/features/profile/api';
import { hasSkippedOnboarding } from '@/features/onboarding/storage';
import { useRefreshOnFocus } from '@/hooks/use-refresh-on-focus';
import { useSession } from '@/providers/session-provider';
import { getUiLanguage, t } from '@/lib/i18n';
import { medvedPhrases } from '@/features/learn/medved-phrases';
import { QuestsCard } from '@/features/game/quests-card';
import { ChallengesCard } from '@/features/game/challenges-card';
import { RewardsCard } from '@/features/game/rewards-card';
import { dayKey, useGame } from '@/features/game/store';
import { DailyCards } from '@/features/game/daily-cards';
import { DiscoverGrid } from '@/features/learn/discover-grid';
import { LeagueCard } from '@/features/game/league-card';
import { useIsGuest } from '@/features/guest/guest';
import { GuestBanner } from '@/features/guest/guest-gate';
import { LanguagePicker } from '@/features/learn/language-picker';
import { useDailyReview } from '@/features/learn/daily-review';

const UNLOCK_AFTER = 3;

/** The pirate shop, easy to find: your own pirate, your gems and one tap to dress it up. */
function ShopCard({ gems }: { gems: number }) {
  const { styles } = useThemedStyles(createStyles);
  const name = usePirateName();
  return (
    <Pressable onPress={() => router.push('/shop')} accessibilityRole="button" accessibilityLabel={t('Open the pirate shop')}
      style={({ pressed }) => [styles.shopCard, pressed && styles.heroPressed]}>
      <Medved mood="happy" size={70} />
      <View style={styles.flex}>
        <AppText style={styles.shopKicker}>🏴‍☠️ {t('PIRATE SHOP')}</AppText>
        <AppText style={styles.shopTitle}>{t('Dress up {name}', { name })}</AppText>
        <AppText style={styles.shopText}>{t('Hats, sabres, pistols and parrots – try them on for free.')}</AppText>
      </View>
      <View style={styles.shopGems}><AppText style={styles.shopGemsText}>💎 {gems}</AppText></View>
    </Pressable>
  );
}

/** Today in three small steps: one lesson, one review, one message. */
function TodayPlan({ lessonDone, reviewOpen, messageDone, guest }: { lessonDone: boolean; reviewOpen: boolean; messageDone: boolean; guest: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  const steps: [boolean, string, () => void][] = [
    [lessonDone, t('1 lesson'), () => router.push('/learn')],
    [!reviewOpen, t('Review your words'), () => router.push('/daily-review')],
    ...(guest ? [] : [[messageDone, t('Write 1 message'), () => router.push('/chats')]] as [boolean, string, () => void][]),
  ];
  const done = steps.filter(([ok]) => ok).length;
  return (
    <Card style={styles.card}>
      <View style={styles.planHead}>
        <AppText variant="heading">{t('Today')}</AppText>
        <AppText variant="caption" color={done === steps.length ? 'success' : 'textSecondary'} style={styles.bold}>
          {done === steps.length ? t('All done – great job! 🎉') : t('{n} of {total} done', { n: done, total: steps.length })}
        </AppText>
      </View>
      {steps.map(([ok, label, open]) => (
        <Pressable key={label} onPress={open} disabled={ok} accessibilityRole="button" accessibilityState={{ checked: ok }} style={styles.planRow}>
          <View style={[styles.planCheck, ok && styles.planCheckOn]}><AppText style={styles.planTick}>{ok ? '✓' : ''}</AppText></View>
          <AppText variant="callout" style={[styles.flex, ok && styles.planDone]}>{label}</AppText>
          {ok ? null : <AppText variant="heading" color="primary" accessible={false}>›</AppText>}
        </Pressable>
      ))}
    </Card>
  );
}

function describeLanguage(language: ProfileLanguage) {
  if (language.type === 'native') return t('Native');
  return language.level ? t('Learning · {level}', { level: language.level }) : t('Learning');
}

export default function HomeScreen() {
  const daily = useDailyReview();
  const pirateName = usePirateName();
  const game = useGame();
  const guest = useIsGuest();
  const summary = useLearnSummary().data;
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
  const next = recent && (!last || recent.updatedAt > last.at) ? findLesson(recent.id) : afterLast ?? (recent ? findLesson(recent.id) : selected);
  // When today's lesson is done (or there is none), due reviews come first.
  const reviewNext = !recent && daily.due > 0 && (!next || !!summary?.goal_done_today);

  const lessonsDone = Math.max(game.state.totals.lessons, Object.keys(progress.data ?? {}).length);
  const beginner = lessonsDone < UNLOCK_AFTER;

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
            refreshing={profileQuery.isRefetching}
            onRefresh={() => {
              profileQuery.refetch();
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

        {brand.gamified ? <MedvedSays mood={summary?.goal_done_today ? 'cheer' : 'happy'} message={medvedMessage(summary, medvedPhrases(next?.course.id, getUiLanguage()).hello, pirateName)} /> : null}

        {/* The one thing to do next comes first */}
        <View style={styles.hero}>
          <AppText style={styles.heroLabel}>{reviewNext ? t('Daily review') : next ? `${next.course.flag}  ${t('Continue learning')} · ${t(next.course.name)}` : t('Continue learning')}</AppText>
          {reviewNext ? (
            <AppText style={styles.heroTitle}>{t('{n} questions due', { n: daily.due })}</AppText>
          ) : next ? (
            <>
              <AppText style={styles.heroTitle} numberOfLines={2}>{next.entry.title}</AppText>
              <AppText style={styles.heroMeta}>{t(activityLabel(next.entry))} · {t('about {n} min', { n: activityDuration(next.entry.ex) })}</AppText>
            </>
          ) : null}

          <Pressable onPress={() => reviewNext ? router.push('/daily-review') : next ? router.push({ pathname: '/lesson/[id]', params: { id: next.entry.id } }) : router.push('/learn')}
            accessibilityRole="button" style={({ pressed }) => [styles.heroButton, pressed && styles.heroPressed]}>
            <AppText style={styles.heroButtonText}>{reviewNext ? t('Daily review') : next ? (recent ? t('▶ Resume lesson') : t('▶ Start next lesson')) : t('Open Learn')}</AppText>
          </Pressable>
        </View>

        {brand.gamified ? <ShopCard gems={game.state.gems} /> : null}

        <TodayPlan lessonDone={!!summary?.goal_done_today} reviewOpen={daily.items.length > 0}
          messageDone={game.state.messageDay === dayKey()} guest={guest} />

        {daily.items.length > 0 || due > 0 ? (
        <Card style={styles.card}>
          {!reviewNext && daily.items.length > 0 ? (
            <Pressable onPress={() => router.push('/daily-review')} accessibilityRole="button" style={styles.dailyReview}>
              <AppText style={styles.dailyIcon} accessible={false}>🔁</AppText>
              <View style={styles.flex}>
                <AppText variant="bodyStrong">{t('Daily review')}</AppText>
                <AppText variant="caption" color="textSecondary">
                  {daily.due > 0
                    ? t('{n} due · about {m} min', { n: daily.due, m: Math.max(2, Math.ceil(daily.items.length / 2)) })
                    : t('{n} new words · about {m} min', { n: daily.items.length, m: Math.max(2, Math.ceil(daily.items.length / 2)) })}
                </AppText>
              </View>
              <AppText variant="heading" color="primary" accessible={false}>›</AppText>
            </Pressable>
          ) : null}
          {due > 0 ? (
            <Button title={due === 1 ? t('Review 1 correction') : t('Review {n} corrections', { n: due })} size="sm" variant="secondary"
              onPress={() => router.push('/correction-review')} />
          ) : null}
        </Card>
        ) : null}

        <WordsOfTheDay />
        {/* New learners see only the essentials; the game extras unlock after a few lessons.
            Professional mode stays calm and shows no game cards (see constants/brand.ts). */}
        {!brand.gamified ? null : beginner ? (
          <Card style={styles.unlockCard}>
            <AppText style={styles.dailyIcon} accessible={false}>🔒</AppText>
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{t('More unlocks after {n} lessons', { n: UNLOCK_AFTER })}</AppText>
              <AppText variant="caption" color="textSecondary">{t('Quests, chests, challenges and the league. {n} to go!', { n: UNLOCK_AFTER - lessonsDone })}</AppText>
            </View>
          </Card>
        ) : (
          <>
            <DailyCards />
            <RewardsCard />
            <QuestsCard />
          </>
        )}
        <Card style={styles.card}>
          <LanguagePicker />
        </Card>
        {beginner ? null : (
          <>
            {brand.gamified ? <><ChallengesCard /><LeagueCard compact /></> : null}
            <DiscoverGrid />
          </>
        )}
        <Card style={styles.card}>
          <AppText variant="heading">{t('App style')}</AppText>
          <ModeSwitch compact />
        </Card>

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

        {/* Languages */}
        <View style={styles.sectionHeader}>
          <AppText variant="heading">{t("My languages")}</AppText>
          <Pressable onPress={() => router.push('/edit-profile')} accessibilityRole="button" hitSlop={8}>
            <AppText variant="caption" color="primary" style={styles.bold}>{t("Manage")}</AppText>
          </Pressable>
        </View>

        {languages.length === 0 ? (
          <Card style={styles.emptyLanguages}>
            <AppText variant="callout" color="textSecondary" align="center">
              {t("Add the languages you speak and want to learn, so we can match you with the right partners.")}
            </AppText>
            <Button title={t("Add languages")} variant="secondary" size="sm" onPress={() => router.push('/edit-profile')} />
          </Card>
        ) : (
          <View style={styles.languageGrid}>
            {languages.map((language) => (
              <View key={`${language.languageId}-${language.type}`} style={styles.languageChip}>
                <Flag emoji={language.flagEmoji} size={24} />
                <View style={styles.flex}>
                  <AppText variant="callout" style={styles.bold} numberOfLines={1}>{t(language.name)}</AppText>
                  <AppText variant="small" color="textSecondary" numberOfLines={1}>{describeLanguage(language)}</AppText>
                </View>
              </View>
            ))}
          </View>
        )}
        <Button title={t("Find a partner")} variant="secondary" onPress={() => router.push({ pathname: '/community', params: { tab: 'partner' } })} />
        <EcosystemLink />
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
  container: {
    paddingHorizontal: screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  flex: { flex: 1 },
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
  hero: {
    gap: spacing.sm, padding: spacing.lg, borderRadius: radius.xxl,
    backgroundColor: brand.gamified ? '#0F4C75' : colors.surface, borderBottomWidth: brand.gamified ? 6 : 1, borderBottomColor: brand.gamified ? '#0A3352' : colors.borderSubtle,
    ...(brand.gamified ? {} : { borderWidth: 1, borderColor: colors.borderSubtle }),
  },
  heroLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, lineHeight: 18, fontWeight: '800', letterSpacing: 0.5 },
  heroTitle: { color: '#FFFFFF', fontSize: 26, lineHeight: 32, fontWeight: '900' },
  heroMeta: { color: 'rgba(255,255,255,0.85)', fontSize: 13, lineHeight: 18, fontWeight: '700' },
  heroButton: {
    alignItems: 'center', justifyContent: 'center', minHeight: 54, marginTop: spacing.xs, borderRadius: radius.xl,
    backgroundColor: brand.gamified ? '#FFFFFF' : colors.action, borderBottomWidth: brand.gamified ? 5 : 0, borderBottomColor: '#C9C2F5',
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
