import { EcosystemLink } from '@/components/ecosystem-link';
import { Screen } from '@/components/ui';
import { Flag } from '@/components/flag';
import { passedLevels } from '@/features/learn/exams';
import { LanguageBadges } from '@/features/learn/badges';
import { useLearnProgress, useLearnSummary } from '@/features/learn/progress';
import { courses, entriesForUnit } from '@/features/learn/catalog';
import { useCourseContent } from '@/features/learn/course-gate';
import { useGame } from '@/features/game/store';
import { collectVocabulary } from '@/features/vocabulary/learned';
import { useMyProfile } from '@/features/profile/api';
import { ExchangeDetailsCard } from '@/features/profile/exchange-details-card';
import { useTabReselect } from '@/hooks/use-tab-reselect';
import { useThemedStyles, type ThemeColors } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';
import { router, useFocusEffect } from 'expo-router';
import { useMemo, useRef, useCallback, useState, type ComponentRef } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { t } from '@/lib/i18n';
import { LocationMap } from '@/features/profile/location-map';
import { ReviewsSection } from '@/features/partners/reviews-section';
import { AchievementsGrid } from '@/features/game/achievements-grid';
import { useIsGuest } from '@/features/guest/guest';
import { GuestBanner } from '@/features/guest/guest-gate';
import { PirateArt } from '@/components/pirate-art';
import { useMyOutfit, usePirateName } from '@/features/game/public-pirate';
import { RefreshButton } from '@/components/refresh-button';

type ProfileData = {
  full_name: string | null;
  username: string | null;
  bio: string | null;
  country: string | null;
  city: string | null;
  interests: string[] | null;
  native_language: string | null;
  learning_languages: string[] | null;
  avatar_url: string | null;
};

type StatisticsData = {
  current_streak: number;
  longest_streak: number;
  total_xp: number;
  completed_lessons: number;
};

type LanguageData = {
  id: string;
  name: string;
  flag_emoji: string | null;
  language_type: string;
  proficiency_level: string | null;
};

export default function ProfileScreen() {
  const guest = useIsGuest();
  const myPirate = useMyOutfit();
  const pirateName = usePirateName();
  const { data: myProfile } = useMyProfile();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useTabReselect('profile', () => {
    scroll.current?.scrollTo({ y: 0, animated: true });
  });
  const { colors, styles } = useThemedStyles(createStyles);
  const { user } = useSession();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [statistics, setStatistics] = useState<StatisticsData | null>(null);
  const learnSummary = useLearnSummary().data;
  const [languages, setLanguages] = useState<LanguageData[]>([]);
  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const [posts, setPosts] = useState(0);
  const [showAwards, setShowAwards] = useState(false);
  const game = useGame();
  const progress = useLearnProgress().data;
  // Words and grammar rules across every course you have started.
  const startedCourses = useMemo(() => startedCourseIds(progress, game.state.learnedWords), [progress, game.state.learnedWords]);
  const { version } = useCourseContent(startedCourses);
  const learned = useMemo(() => learnedTotals(startedCourses, version, progress, game.state.learnedWords),
    [startedCourses, version, progress, game.state.learnedWords]);

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace('/login');
        return;
      }

      const [
        profileResult,
        statisticsResult,
        followersResult,
        followingResult,
        postsResult,
        languagesResult,
      ] = await Promise.all([
        supabase
          .from('profiles')
          .select(
            'full_name, username, bio, country, city, interests, native_language, learning_languages, avatar_url'
          )
          .eq('id', user.id)
          .maybeSingle(),

        supabase
          .from('user_statistics')
          .select(
            'current_streak, longest_streak, total_xp, completed_lessons'
          )
          .eq('user_id', user.id)
          .maybeSingle(),

        supabase
          .from('follows')
          .select('*', { count: 'exact', head: true })
          .eq('following_id', user.id),

        supabase
          .from('follows')
          .select('*', { count: 'exact', head: true })
          .eq('follower_id', user.id),

        supabase
          .from('posts')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),

        supabase
          .from('user_languages')
          .select(
            'language_type, proficiency_level, languages(id, name, flag_emoji)'
          )
          .eq('user_id', user.id),
      ]);

      if (profileResult.error) throw profileResult.error;
      if (statisticsResult.error) throw statisticsResult.error;
      if (followersResult.error) throw followersResult.error;
      if (followingResult.error) throw followingResult.error;
      if (postsResult.error) throw postsResult.error;
      if (languagesResult.error) throw languagesResult.error;

      setProfile(profileResult.data);
      setStatistics(statisticsResult.data);
      setFollowers(followersResult.count ?? 0);
      setFollowing(followingResult.count ?? 0);
      setPosts(postsResult.count ?? 0);

      const formattedLanguages = (languagesResult.data ?? [])
        .filter((item: any) => item.languages)
        .map((item: any) => ({
          id: item.languages.id,
          name: item.languages.name,
          flag_emoji: item.languages.flag_emoji,
          language_type: item.language_type,
          proficiency_level: item.proficiency_level,
        }));

      setLanguages(formattedLanguages);
    } catch (error: any) {
      Alert.alert(
        t("Error"),
        error.message ?? 'Your profile could not be loaded.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload whenever the tab is shown, so a newly started course language appears.
  useFocusEffect(useCallback(() => {
    void loadProfile();
  }, [loadProfile]));

  function openConnections(type: 'followers' | 'following') {
    if (!user) return;
    router.push({
      pathname: '/connections/[id]',
      params: { id: user.id, type, name: profile?.full_name || 'My connections' },
    });
  }

  async function signOut() {
    Alert.alert(
      t("Log out"),
      guest
        ? t('You are a guest. If you log out, your progress on this device is lost. Create a free account first to keep it.')
        : t("Do you really want to log out?"),
      [
        { text: t('Cancel'), style: 'cancel' },
        {
          text: t('Log out'),
          style: 'destructive',
          onPress: async () => {
            // On success, Stack.Protected shows the login screen automatically.
            const { error } = await supabase.auth.signOut();

            if (error) {
              Alert.alert(t("Error"), error.message);
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const profileChecks: [boolean, string][] = [
    [!!profile?.avatar_url, t('a photo')],
    [!!profile?.bio, t('a short bio')],
    [(profile?.interests ?? []).length > 0, t('your interests')],
    [languages.length > 0, t('your languages')],
    [!!profile?.country, t('your country')],
  ];
  const profileShare = profileChecks.filter(([ok]) => ok).length / profileChecks.length;
  const missing = profileChecks.filter(([ok]) => !ok).map(([, label]) => label);

  const displayName = profile?.full_name || 'GrammarBay User';
  const username = profile?.username || 'username';
  const location = [profile?.city, profile?.country]
    .filter(Boolean)
    .join(', ');

  return (
    <Screen>
      <ScrollView
        ref={scroll}
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {guest ? <GuestBanner /> : null}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t("My Profile")}</Text>
          <RefreshButton onPress={loadProfile} loading={loading} label={t('Refresh profile')} />
        </View>

        <View style={styles.profileCard}>
          {/* Everyone has both: a profile picture (photo) and their own pirate. */}
          <View style={styles.pictureRow}>
            <Pressable style={styles.pictureItem} onPress={() => router.push('/edit-profile')} accessibilityRole="button"
              accessibilityLabel={profile?.avatar_url ? t('Change photo') : t('Upload photo')}>
              <View style={styles.avatar}>
                {profile?.avatar_url ? (
                  <Image source={{ uri: profile.avatar_url }} style={styles.avatarImage} />
                ) : (
                  <Text style={styles.photoPlaceholder}>📷</Text>
                )}
              </View>
              <Text style={styles.pictureLabel}>{profile?.avatar_url ? t('Change photo') : t('Upload photo')}</Text>
            </Pressable>
            <Pressable style={styles.pictureItem} onPress={() => router.push('/shop')} accessibilityRole="button" accessibilityLabel={t('Dress your pirate')}>
              <View style={[styles.avatar, styles.pirateFrame]}>
                <PirateArt outfit={myPirate} size={90} />
              </View>
              <Text style={styles.pictureLabel}>{pirateName}</Text>
            </Pressable>
          </View>

          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.username}>@{username}</Text>

          {location ? (
            <Text style={styles.location}>📍 {location}</Text>
          ) : null}

          {profile?.bio ? (
            <Text style={styles.bio}>{profile.bio}</Text>
          ) : (
            <Text style={styles.emptyText}>
              {t("Add a bio to tell people about yourself.")}
            </Text>
          )}

          {missing.length ? (
            <View style={styles.completeBox}>
              <Text style={styles.completeTitle}>{t('Profile {n}% complete', { n: Math.round(profileShare * 100) })}</Text>
              <View style={styles.completeTrack}><View style={[styles.completeFill, { width: `${Math.max(6, profileShare * 100)}%` }]} /></View>
              <Text style={styles.completeHint}>{t('Add {steps} – partners answer complete profiles much more often.', { steps: missing.slice(0, 2).join(', ') })}</Text>
            </View>
          ) : null}

          <Pressable
            style={styles.editButton}
            onPress={() => router.push('/edit-profile')}
          >
            <Text style={styles.editButtonText}>{t("✎ Edit Profile")}</Text>
          </Pressable>
          {user ? (
            <Pressable onPress={() => router.push({ pathname: '/user/[id]', params: { id: user.id } })} accessibilityRole="button" style={styles.previewLink}>
              <Text style={styles.previewText}>{t('👁 See how others see my profile')}</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("My Languages")}</Text>

          {languages.length === 0 ? (
            <Text style={styles.emptyText}>
              {t("No languages added yet. You can add them later.")}
            </Text>
          ) : (
            languages.map((language) => (
              <View key={language.id} style={styles.languageCard}>
                <Flag name={language.name} emoji={language.flag_emoji} size={34} style={styles.languageFlag} />

                <View style={styles.languageInfo}>
                  <Text style={styles.languageName}>
                    {t(language.name)}
                  </Text>

                  <Text style={styles.languageLevel}>
                    {language.language_type === 'native'
                      ? t("Native language")
                      : t('Learning · {level}', { level: language.proficiency_level ?? t('No level set') })}
                  </Text>
                  {language.language_type !== 'native' ? <CertifiedLevels languageName={language.name} /> : null}
                </View>

                <View
                  style={[
                    styles.languageBadge,
                    language.language_type === 'native'
                      ? styles.nativeBadge
                      : styles.learningBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.languageBadgeText,
                      language.language_type === 'native'
                        ? styles.nativeBadgeText
                        : styles.learningBadgeText,
                    ]}
                  >
                    {language.language_type === 'native'
                      ? t("Native")
                      : language.proficiency_level ?? '—'}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        <Pressable onPress={() => router.push('/shop')} accessibilityRole="button" style={styles.shopBanner}>
          <Text style={styles.shopBannerIcon}>🏴‍☠️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.shopBannerTitle}>{t('Pirate shop')}</Text>
            <Text style={styles.shopBannerText}>{t('Hats, sabres, pistols and parrots – try them on for free.')}</Text>
          </View>
          <Text style={styles.shopBannerTitle}>›</Text>
        </Pressable>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{posts}</Text>
            <Text style={styles.statLabel}>{t("Posts")}</Text>
          </View>

          <Pressable
            style={styles.statCard}
            onPress={() => openConnections('followers')}
            accessibilityRole="button"
            accessibilityLabel={t('{n} followers. Show list', { n: followers })}
          >
            <Text style={styles.statNumber}>{followers}</Text>
            <Text style={styles.statLabel}>{t("Followers")}</Text>
          </Pressable>

          <Pressable
            style={styles.statCard}
            onPress={() => openConnections('following')}
            accessibilityRole="button"
            accessibilityLabel={t('{n} following. Show list', { n: following })}
          >
            <Text style={styles.statNumber}>{following}</Text>
            <Text style={styles.statLabel}>{t("Following")}</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("My progress")}</Text>

          <View style={styles.statsGrid}>
            {([
              [learnSummary?.streak ?? statistics?.current_streak ?? 0, t('🔥 Day Streak'), undefined],
              [Math.max(statistics?.completed_lessons ?? 0, game.state.totals.lessons), t('📚 Lessons'), '/learn'],
              [learned.words, t('📖 Words'), '/my-words'],
              [learned.rules, t('📘 Grammar rules'), '/learn'],
              [game.state.gems, t('💎 Gems'), '/shop'],
              [statistics?.longest_streak ?? 0, t('🏆 Best Streak'), undefined],
            ] as const).map(([value, label, href]) => (
              <Pressable key={label} style={styles.learningCard} disabled={!href} accessibilityRole={href ? 'button' : undefined}
                onPress={() => href && router.push(href)}>
                <Text style={styles.learningNumber}>{value.toLocaleString('de-CH')}</Text>
                <Text style={styles.learningLabel}>{label}{href ? ' ›' : ''}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("My Interests")}</Text>

          <View style={styles.interests}>
            {(profile?.interests ?? []).length > 0 ? (
              profile!.interests!.map((interest, index) => (
                <View
                  key={`${interest}-${index}`}
                  style={styles.interestTag}
                >
                  <Text style={styles.interestText}>{t(interest)}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>
                {t("No interests added yet.")}
              </Text>
            )}
          </View>
        </View>

        <LocationMap city={profile?.city} country={profile?.country} />
        <ExchangeDetailsCard details={myProfile?.profile} />
        {user ? <ReviewsSection userId={user.id} name={profile?.full_name || t('You')} isMe /> : null}

        {user ? (
          <View style={styles.section}>
            <Pressable onPress={() => setShowAwards((value) => !value)} accessibilityRole="button" accessibilityState={{ expanded: showAwards }} style={styles.foldHead}>
              <Text style={styles.sectionTitle}>{t('🏅 Badges and achievements')}</Text>
              <Text style={styles.foldIcon}>{showAwards ? '▴' : '▾'}</Text>
            </Pressable>
            {showAwards ? (
              <>
                <LanguageBadges userId={user.id} isMe />
                <AchievementsGrid />
              </>
            ) : null}
          </View>
        ) : null}

        <View style={styles.menu}>
          {([
            ['📈', t('My statistics'), '/stats'],
            ['✦', t('GrammarBay Plus'), '/plus'],
            ['🎁', t('Invite friends – 7 days Plus for both'), '/invite'],
            ['⭐', t('VIP'), '/vip'],
            ['⚙️', t('Settings'), '/settings'],
            ['💬', t('Send feedback'), '/feedback'],
          ] as const).map(([icon, label, href], index) => (
            <Pressable key={href} onPress={() => router.push(href)} accessibilityRole="button"
              style={({ pressed }) => [styles.menuRow, index > 0 && styles.menuDivider, pressed && styles.menuPressed]}>
              <Text style={styles.menuIcon}>{icon}</Text>
              <Text style={styles.menuLabel}>{label}</Text>
              <Text style={styles.foldIcon}>›</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutButton} onPress={signOut}>
          <Text style={styles.logoutText}>{t("Log out")}</Text>
        </Pressable>
        <EcosystemLink />
      </ScrollView>
    </Screen>
  );
}

type Scores = Record<string, number> | undefined;
type StoredWords = Record<string, string[]> | undefined;

/** Courses with a finished lesson or saved words. */
function startedCourseIds(progress: Scores, words: StoredWords) {
  return courses.filter((course) => words?.[course.id]?.length
    || course.units.some((unit) => entriesForUnit(unit).some((entry) => progress?.[entry.id] !== undefined))).map((course) => course.id);
}

/** Words and rules of these courses; `version` changes when the content of a course arrives. */
function learnedTotals(ids: string[], version: number, progress: Scores, stored: StoredWords) {
  const done = (id: string) => progress?.[id] !== undefined;
  let words = 0;
  let rules = 0;
  for (const course of version < 0 ? [] : courses) {
    if (!ids.includes(course.id)) continue;
    words += collectVocabulary(course, done, stored?.[course.id] ?? []).length;
    rules += course.units.flatMap((unit) => unit.lessons).filter((lesson) => done(lesson.id)).length;
  }
  return { words, rules };
}

/** Levels whose final exam you passed: "✓ A2 Certified" – tap to open the certificate. */
function CertifiedLevels({ languageName }: { languageName: string }) {
  const progress = useLearnProgress();
  const course = courses.find((item) => item.name === languageName && !item.parent);
  const passed = course ? passedLevels(course, progress.data) : [];
  if (!course || !passed.length) return null;
  return (
    <View style={certStyles.row}>
      {passed.map((level) => (
        <Pressable key={level} accessibilityRole="button" accessibilityLabel={t('{level} certified – open certificate', { level })}
          onPress={() => router.push({ pathname: '/certificate', params: { course: course.id, level } })}
          style={({ pressed }) => [certStyles.pill, pressed && { opacity: 0.8 }]}>
          <Text style={certStyles.text}>✓ {t('{level} Certified', { level })}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const certStyles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#E3F5E9', borderWidth: 1, borderColor: '#2E9D5B' },
  text: { color: '#1E7A43', fontWeight: '800', fontSize: 13 },
});

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  pictureRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 8 },
  pictureItem: { alignItems: 'center', gap: 6 },
  pictureLabel: { fontSize: 13, fontWeight: '700', color: colors.primary },
  photoPlaceholder: { fontSize: 34 },
  pirateFrame: { backgroundColor: colors.primarySoft },
  shopBanner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 18, backgroundColor: '#0F4C75', borderWidth: 2, borderColor: '#E0A800', borderBottomWidth: 5 },
  shopBannerIcon: { fontSize: 30 },
  shopBannerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '900' },
  shopBannerText: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 2 },
  completeBox: { alignSelf: 'stretch', gap: 8, marginTop: 16, padding: 14, borderRadius: 14, backgroundColor: colors.primarySoft },
  completeTitle: { color: colors.text, fontWeight: '800', fontSize: 14 },
  completeTrack: { height: 8, borderRadius: 4, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  completeFill: { height: '100%', borderRadius: 4, backgroundColor: colors.action },
  completeHint: { color: colors.textSecondary, fontSize: 13 },
  foldHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  foldIcon: { color: colors.textMuted, fontSize: 20, fontWeight: '700' },
  menu: { borderRadius: 18, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.surface, marginTop: 8, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  menuDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.borderSubtle },
  menuPressed: { backgroundColor: colors.surfaceMuted },
  menuIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  menuLabel: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '600' },
  vipRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  sectionGap: { height: 32, marginTop: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderSubtle, marginBottom: 24 },
  vipButton: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 50,
    // Every block keeps clear space to the next one.
    gap: 20,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  refresh: {
    fontSize: 28,
    color: colors.primary,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.action,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    color: colors.onPrimary,
    fontSize: 38,
    fontWeight: '800',
  },
  name: {
    fontSize: 23,
    fontWeight: '800',
    color: colors.text,
  },
  username: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 4,
  },
  location: {
    color: colors.textSecondary,
    marginTop: 10,
  },
  bio: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  previewLink: { alignSelf: 'center', paddingVertical: 10 },
  previewText: { color: colors.primary, fontWeight: '700' },
  editButton: {
    backgroundColor: colors.action,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 28,
    marginTop: 20,
  },
  editButtonText: {
    color: colors.onPrimary,
    fontWeight: '700',
    fontSize: 15,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  learningCard: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: 15,
    padding: 18,
  },
  learningNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: colors.primary,
  },
  learningLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
  },
  languageCard: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  languageFlag: {
    marginLeft: 0,
    marginRight: 14,
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  languageLevel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  languageBadge: {
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 11,
  },
  nativeBadge: {
    backgroundColor: colors.successSoft,
  },
  learningBadge: {
    backgroundColor: colors.primarySoft,
  },
  languageBadgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  nativeBadgeText: {
    color: colors.success,
  },
  learningBadgeText: {
    color: colors.primary,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  interestTag: {
    backgroundColor: colors.primarySoft,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  interestText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  logoutButton: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  logoutText: {
    color: colors.danger,
    fontWeight: '700',
    fontSize: 15,
  },
});
