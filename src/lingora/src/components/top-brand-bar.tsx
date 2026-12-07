import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Avatar } from '@/components/ui';
import { spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { BrandIcon } from './brand-logo';
import { Flag } from './flag';
import { useActiveCourse } from '@/features/learn/active-course';
import { LanguagePickerModal } from '@/features/learn/language-picker';
import { useUnreadActivity } from '@/features/notifications/inbox';
import { useMyProfile } from '@/features/profile/api';
import { useSession } from '@/providers/session-provider';
import { brand } from '@/constants/brand';

export { TopInsetProvider } from './top-inset';

/** Global header: home and language picker on the left, inbox and profile on the right. */
export function TopBrandBar() {
  const { styles } = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const { course } = useActiveCourse();
  const [picking, setPicking] = useState(false);
  const unread = useUnreadActivity();
  const { user } = useSession();
  const profile = useMyProfile().data?.profile;
  return (
    <View style={[styles.bar, { paddingTop: insets.top + 6 }]}>
      <View style={styles.flagButton}>
        {/* The pirate logo always leads home. */}
        <Pressable onPress={() => router.navigate('/')} accessibilityRole="button" hitSlop={6} accessibilityLabel={t('Home')}>
          <BrandIcon size={32} />
        </Pressable>
        {/* The name (and the flag) open the languages you can learn. */}
        <Pressable onPress={() => setPicking(true)} accessibilityRole="button" hitSlop={6} style={styles.flagButton}
          accessibilityLabel={course ? t('Learning {language}. Change language', { language: t(course.name) }) : t('Choose a language')}>
          <AppText style={styles.name}>GrammarBay</AppText>
          {course ? <Flag code={course.id} emoji={course.flag} id={course.flagId} size={22} /> : null}
          <AppText variant="caption" color="textSecondary" accessible={false}>▾</AppText>
        </Pressable>
      </View>
      <LanguagePickerModal visible={picking} onClose={() => setPicking(false)} />
      <View style={styles.actions}>
      <Pressable onPress={() => router.push('/notifications')} accessibilityRole="button"
        accessibilityLabel={unread > 0 ? t('Activity inbox, {n} new', { n: unread }) : t('Activity inbox')} hitSlop={8} style={styles.bell}>
        <AppText style={styles.bellIcon} accessible={false}>🔔</AppText>
        {unread > 0 ? (
          <View style={styles.badge} accessible={false}>
            <AppText style={styles.badgeText}>{unread > 9 ? '9+' : unread}</AppText>
          </View>
        ) : null}
      </Pressable>
      <Pressable onPress={() => router.navigate('/profile')} accessibilityRole="button"
        accessibilityLabel={t('Profile')} style={styles.profileButton}>
        <View style={styles.profileAvatar}>
          <Avatar name={profile?.full_name} uri={profile?.avatar_url} userId={brand.gamified ? user?.id : undefined} size={38} noBadge />
        </View>
      </Pressable>
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  bar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.sm, paddingBottom: 6,
    backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle,
  },
  flagButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  profileButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  profileAvatar: { width: 38, height: 38, borderRadius: 19, overflow: 'hidden' },
  name: { fontSize: 18, lineHeight: 26, fontWeight: '900', letterSpacing: -0.5 },
  bell: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
  bellIcon: { fontSize: 17, lineHeight: 21 },
  badge: {
    position: 'absolute', top: -3, right: -3, minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 4,
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#E5484D', borderWidth: 2, borderColor: colors.background,
  },
  badgeText: { color: '#FFFFFF', fontSize: 10, lineHeight: 12, fontWeight: '800' },
});
