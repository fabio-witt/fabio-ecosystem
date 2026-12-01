import { useTabReselect } from '@/hooks/use-tab-reselect';
import { router, useLocalSearchParams } from 'expo-router';
import PeopleScreen from '@/features/community/find-partner-screen';
import { questionOfTheDay } from '@/features/community/daily-question';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { PostCard } from '@/components/post-card';
import {
  AppText,
  Avatar,
  EmptyState,
  ErrorState,
  LoadingState,
  PressableCard,
  Screen,
} from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { communityKeys, useFeed, type FeedFilter, type FeedPost } from '@/features/community/api';
import { useMyProfile } from '@/features/profile/api';
import { useRefreshOnFocus } from '@/hooks/use-refresh-on-focus';
import { t } from '@/lib/i18n';
import { useIsGuest } from '@/features/guest/guest';
import { GuestGate } from '@/features/guest/guest-gate';
import { LanguageFilter } from '@/features/community/language-filter';
import { ClubList } from '@/features/community/club-list';
import { ForumList } from '@/features/community/forum-list';

const FILTERS: { value: FeedFilter; label: string }[] = [
  { value: 'all', label: 'All posts' },
  { value: 'questions', label: '❓ Questions' },
  { value: 'mine', label: 'My posts' },
];

function CommunityScreenContent({ initialLanguage }: { initialLanguage?: number }) {
  const { colors, styles } = useThemedStyles(createStyles);
  const me = useMyProfile();
  const learning = me.data?.languages.find((item) => item.type === 'learning');
  const myLanguage: FeedFilter | null = learning ? `lang:${learning.languageId}` : null;
  const [chosen, setFilter] = useState<FeedFilter | null>(initialLanguage ? `lang:${initialLanguage}` : null);
  // Posts in the language you learn come first.
  const filter: FeedFilter = chosen ?? myLanguage ?? 'all';
  const filters = myLanguage && learning
    ? [{ value: myLanguage, label: `${learning.flagEmoji ?? '🌐'} ${t(learning.name)}` }, ...FILTERS]
    : FILTERS;
  const composeParams = learning ? { languageId: String(learning.languageId) } : {};
  const scroll = useRef<FlatList<FeedPost>>(null);
  useTabReselect('community', () => {
    setFilter(null);
    scroll.current?.scrollToOffset({ offset: 0, animated: true });
  });
  const feed = useFeed(filter);
  useRefreshOnFocus(communityKeys.feeds());

  const posts = feed.data?.pages.flat() ?? [];
  const question = questionOfTheDay();
  const myName = me.data?.profile?.full_name || me.data?.profile?.username || 'You';

  const header = (
    <View>
      <View style={styles.composeBox}>
        <PressableCard
          style={styles.composeTrigger}
          onPress={() => router.push({ pathname: '/post/compose', params: composeParams })}
          accessibilityLabel={t("Create a post")}
        >
          <Avatar name={myName} uri={me.data?.profile?.avatar_url} userId={me.data?.profile?.id} size={40} />
          <AppText variant="callout" color="textMuted" style={styles.flex}>
            {learning ? t('Write something in {language}…', { language: t(learning.name) }) : t("Write a post")}
          </AppText>
          <View style={styles.plus}>
            <AppText variant="heading" color="onPrimary">＋</AppText>
          </View>
        </PressableCard>
        <View style={styles.kinds}>
          {([
            ['❓', 'Ask', { kind: 'question' }],
            ['✏️', 'Correct me', { mode: 'correct' }],
            ['📸', 'Moment', {}],
          ] as const).map(([icon, label, extra]) => (
            <Pressable key={label} style={({ pressed }) => [styles.kindChip, pressed && styles.pressed]} accessibilityRole="button"
              onPress={() => router.push({ pathname: '/post/compose', params: { ...composeParams, ...extra } })}>
              <AppText variant="callout" style={styles.filterText}>{icon} {t(label)}</AppText>
            </Pressable>
          ))}
        </View>
      </View>

      <PressableCard style={styles.daily} onPress={() => router.push({ pathname: '/post/compose', params: { ...composeParams, topic: question } })}
        accessibilityLabel={t('Question of the day: {q}', { q: t(question) })}>
        <AppText style={styles.dailyIcon} accessible={false}>💬</AppText>
        <View style={styles.flex}>
          <AppText variant="label" color="primary">{t('Question of the day')}</AppText>
          <AppText variant="bodyStrong">{t(question)}</AppText>
          <AppText variant="caption" color="textSecondary">{t('Answer in the language you are learning – others can correct you.')}</AppText>
        </View>
        <AppText variant="bodyStrong" color="primary">{t('Answer')} ›</AppText>
      </PressableCard>

      <View style={styles.shortcuts}>
        <Pressable style={styles.shortcutLink} onPress={() => router.push('/forum')} accessibilityRole="button">
          <AppText variant="callout" color="primary" style={styles.filterText}>🗣 {t('Forum')} ›</AppText>
        </Pressable>
        <Pressable style={styles.shortcutLink} onPress={() => router.push('/meetups')} accessibilityRole="button">
          <AppText variant="callout" color="primary" style={styles.filterText}>🎙 {t('Live rooms')} ›</AppText>
        </Pressable>
      </View>

      <View style={styles.filters} accessibilityRole="tablist">
        {filters.map((item) => {
          const active = item.value === filter;
          return (
            <Pressable
              key={item.value}
              onPress={() => setFilter(item.value)}
              style={[styles.filter, active && styles.filterActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <AppText
                variant="caption"
                color={active ? 'onPrimary' : 'textSecondary'}
                style={styles.filterText}
              >
                {t(item.label)}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <Screen>
      <FlatList
        ref={scroll}
        data={feed.isPending || feed.isError ? [] : posts}
        keyExtractor={(post) => post.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={header}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          if (feed.hasNextPage && !feed.isFetchingNextPage) feed.fetchNextPage();
        }}
        refreshControl={
          <RefreshControl
            refreshing={feed.isRefetching && !feed.isFetchingNextPage}
            onRefresh={() => {
              feed.refetch();
            }}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          feed.isPending ? (
            <LoadingState />
          ) : feed.isError ? (
            <ErrorState
              title={t("Could not load posts")}
              message={feed.error.message}
              onRetry={() => feed.refetch()}
            />
          ) : filter.startsWith('lang:') ? (
            <EmptyState
              title={t("No posts in {language} yet", { language: t(learning?.name ?? '') })}
              message={t("Write the first one – other learners and native speakers will answer.")}
              actionLabel={t("Show all posts")}
              onAction={() => setFilter('all')}
            />
          ) : filter === 'mine' ? (
            <EmptyState
              title={t("You have not posted yet")}
              message={t("Share a learning win, a question or a cultural moment.")}
              actionLabel={t("Create a post")}
              onAction={() => router.push('/post/compose')}
            />
          ) : (
            <EmptyState
              title={t("No posts yet")}
              message={t("Be the first to share something!")}
              actionLabel={t("Create a post")}
              onAction={() => router.push('/post/compose')}
            />
          )
        }
        ListFooterComponent={
          feed.isFetchingNextPage ? (
            <ActivityIndicator color={colors.primary} style={styles.footerSpinner} />
          ) : undefined
        }
      />
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  social: { marginBottom: spacing.md },
  shortcuts: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  shortcutLink: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  composeBox: { gap: spacing.sm, marginBottom: spacing.lg },
  kinds: { flexDirection: 'row', gap: spacing.sm },
  kindChip: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.primarySoft },
  pressed: { opacity: 0.8 },
  shortcut: { flex: 1, gap: spacing.xxs },
  list: {
    flexGrow: 1,
    paddingHorizontal: screenPadding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  flex: {
    flex: 1,
  },
  switcher: { paddingHorizontal: screenPadding, paddingTop: spacing.sm, paddingBottom: spacing.sm, gap: spacing.sm },
  hidden: { display: 'none' },
  switchRow: { flexDirection: 'row', gap: spacing.sm },
  guestShortcuts: { paddingHorizontal: screenPadding, paddingVertical: spacing.sm },
  composeTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  plus: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.action,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  filter: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterActive: {
    backgroundColor: colors.action,
    borderColor: colors.primary,
  },
  filterText: {
    fontWeight: '700',
  },
  sectionRoot: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, paddingHorizontal: screenPadding, paddingTop: spacing.md },
  daily: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.lg, borderWidth: 2, borderColor: colors.primary },
  dailyIcon: { fontSize: 30, lineHeight: 36 },
  segmentBar: { flexDirection: 'row', gap: spacing.xs, padding: spacing.xs, marginHorizontal: screenPadding, marginTop: spacing.sm, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, alignSelf: 'center', width: '100%', maxWidth: 520 },
  segment: { flex: 1, minHeight: 42, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
  segmentText: { fontSize: 14 },
  segmentActive: { backgroundColor: colors.surface, boxShadow: '0 1px 4px rgba(0,0,0,0.12)' },
  footerSpinner: {
    marginVertical: spacing.xl,
  },
});

type Section = 'people' | 'feed' | 'qa' | 'groups';

const SECTIONS: [Section, string, string][] = [
  ['people', '🤝', 'Partners'],
  ['feed', '💬', 'For you'],
  ['qa', '❓', 'Questions'],
  ['groups', '👥', 'Groups'],
];

/**
 * Community, kept simple: four places and one language filter.
 * Partners (first): find anyone who learns with GrammarBay, write to them or
 * challenge them to a quiz duel – people who fit your languages come first.
 * For you: posts. Questions: the forum. Groups: clubs and live rooms.
 */
export default function CommunityScreen() {
  const guest = useIsGuest();
  const { styles } = useThemedStyles(createStyles);
  const params = useLocalSearchParams<{ tab?: string; section?: string; lang?: string }>();
  const fromParams = (): Section | null => {
    if (params.section === 'partners' || params.tab === 'partner') return 'people';
    const value = params.tab;
    if (value === 'bay') return 'feed';
    return value === 'people' || value === 'feed' || value === 'qa' || value === 'groups' ? value : null;
  };
  const [section, setSection] = useState<Section>(fromParams() ?? 'people');
  const shown: Section = fromParams() ?? section;

  // The language filter starts at "All languages": People ranks the best fits first anyway.
  const [picked, setPicked] = useState<number | null | undefined>(undefined);
  const fromLink = params.lang === 'all' ? null : Number(params.lang) || undefined;
  const language: number | null = picked !== undefined ? picked : fromLink !== undefined ? fromLink : null;

  function choose(next: Section) {
    setSection(next);
    router.setParams({ tab: next, section: '' });
  }
  function pickLanguage(id: number | null) {
    setPicked(id);
    router.setParams({ lang: id === null ? 'all' : String(id) });
  }

  return (
    <View style={styles.sectionRoot}>
      <View style={styles.topBar}>
        <AppText variant="title" accessibilityRole="header">{t('Community')}</AppText>
        <LanguageFilter value={language} onChange={pickLanguage} />
      </View>
      <View style={styles.segmentBar} accessibilityRole="tablist">
        {SECTIONS.map(([key, icon, label]) => (
          <Pressable key={key} onPress={() => choose(key)} accessibilityRole="tab" accessibilityState={{ selected: shown === key }}
            style={[styles.segment, shown === key && styles.segmentActive]}>
            <AppText variant="bodyStrong" numberOfLines={1} style={styles.segmentText} color={shown === key ? 'primary' : 'textSecondary'}>{icon} {t(label)}</AppText>
          </Pressable>
        ))}
      </View>
      <View style={styles.sectionRoot}>
        {shown === 'people' ? <PeopleScreen key={`p${language ?? 'all'}`} languageId={language} />
          : shown === 'qa' ? <ForumList key={`q${language ?? 'all'}`} languageId={language} />
          : shown === 'groups' ? <ClubList key={`g${language ?? 'all'}`} languageId={language} embedded />
          : guest ? <GuestGate title={t('Join the community with a free account')} message={t('Ask questions, share progress and help other learners.')} />
            : <CommunityScreenContent key={`f${language ?? 'all'}`} initialLanguage={language ?? undefined} />}
      </View>
    </View>
  );
}
