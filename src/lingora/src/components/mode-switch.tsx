import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { useAppMode, type AppMode } from '@/constants/brand';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

const options: { id: AppMode; title: string; text: string; icon: string }[] = [
  { id: 'play', title: 'Playful', text: 'Your pirate, gems, quests and islands.', icon: '🏴‍☠️' },
  { id: 'work', title: 'Professional', text: 'Calm dark design, no game elements. Same lessons.', icon: '◐' },
];

/** Choose between the playful app and GrammarBay Professional. Progress stays the same. */
export function ModeSwitch({ compact = false }: { compact?: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  const { mode, setMode } = useAppMode();
  return (
    <View style={styles.wrap} accessibilityRole="radiogroup" accessibilityLabel={t('App style')}>
      {options.map((option) => {
        const active = option.id === mode;
        return (
          <Pressable key={option.id} onPress={() => setMode(option.id)} accessibilityRole="radio" accessibilityState={{ checked: active }}
            style={({ pressed }) => [styles.option, active && styles.active, pressed && styles.pressed]}>
            <AppText style={styles.icon} accessible={false}>{option.icon}</AppText>
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{t(option.title)}</AppText>
              {compact ? null : <AppText variant="caption" color="textSecondary">{t(option.text)}</AppText>}
            </View>
            <View style={[styles.radio, active && styles.radioOn]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  wrap: { gap: spacing.sm },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md,
    borderRadius: radius.xl, borderWidth: 1.5, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  active: { borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  icon: { fontSize: 22, lineHeight: 28, width: 28, textAlign: 'center' },
  flex: { flex: 1, gap: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.border },
  radioOn: { borderColor: colors.primary, backgroundColor: colors.primary, boxShadow: `inset 0 0 0 3px ${colors.surface}` },
});
