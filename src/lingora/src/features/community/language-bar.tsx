import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { Flag } from '@/components/flag';
import { AppText } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useLanguages } from '@/features/community/api';
import { useMyProfile } from '@/features/profile/api';
import { t } from '@/lib/i18n';

/**
 * "Which language do you want to practise right now?" – one row of chips
 * at the top of Community. Your own languages come first, then all others.
 * `null` means all languages.
 */
export function CommunityLanguageBar({ value, onChange }: { value: number | null; onChange: (id: number | null) => void }) {
  const { styles } = useThemedStyles(createStyles);
  const languages = useLanguages();
  const me = useMyProfile();

  const ordered = useMemo(() => {
    const mine = me.data?.languages ?? [];
    const learning = mine.filter((item) => item.type === 'learning').map((item) => item.languageId);
    const native = mine.filter((item) => item.type !== 'learning').map((item) => item.languageId);
    const rank = (id: number) => (learning.includes(id) ? 0 : native.includes(id) ? 1 : 2);
    return [...(languages.data ?? [])].sort((a, b) => rank(a.id) - rank(b.id) || t(a.name).localeCompare(t(b.name)));
  }, [languages.data, me.data]);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.row}
      accessibilityLabel={t('Which language do you want to practise?')}>
      <Chip label={`🌍 ${t('All languages')}`} active={value === null} onPress={() => onChange(null)} />
      {ordered.map((language) => (
        <Chip key={language.id} flag={{ code: language.language_code, name: language.name, emoji: language.flag_emoji }} label={t(language.name)} active={value === language.id}
          onPress={() => onChange(language.id)} />
      ))}
    </ScrollView>
  );
}

function Chip({ label, active, onPress, flag }: {
  label: string; active: boolean; onPress: () => void;
  flag?: { code?: string | null; name?: string | null; emoji?: string | null };
}) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: active }}
      style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && styles.pressed]}>
      {flag ? <Flag {...flag} size={20} /> : null}
      <AppText variant="callout" style={styles.bold} color={active ? 'onPrimary' : 'text'} numberOfLines={1}>{label}</AppText>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  bar: { flexGrow: 0, flexShrink: 0 },
  row: { gap: spacing.xs, paddingHorizontal: screenPadding, paddingVertical: spacing.xs, alignItems: 'center' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  chipActive: { backgroundColor: colors.action, borderColor: colors.action },
  pressed: { opacity: 0.8 },
  bold: { fontWeight: '700' },
});
