import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useGame } from '@/features/game/store';
import { t } from '@/lib/i18n';
import { track } from '@/lib/insights';

import { useIsGuest } from './guest';

const KEY = 'grammarbay.saveProgressSnooze';
/** Guests see the prompt from their second lesson on, at most once a day. */
const FIRST_AFTER = 2;

function snoozed() {
  try {
    const until = Number(globalThis.localStorage?.getItem(KEY) ?? 0);
    return until > Date.now();
  } catch {
    return false;
  }
}

/**
 * After a lesson, guests are reminded that their progress lives only on this
 * device: one tap creates a free account and keeps everything.
 */
export function SaveProgressPrompt() {
  const guest = useIsGuest();
  const game = useGame();
  const { styles } = useThemedStyles(createStyles);
  const [hidden, setHidden] = useState(snoozed);
  const lessons = game.state.totals.lessons;
  if (!guest || hidden || lessons < FIRST_AFTER) return null;

  function later() {
    try { globalThis.localStorage?.setItem(KEY, String(Date.now() + 24 * 60 * 60 * 1000)); } catch { /* ignore */ }
    track('save_progress_later');
    setHidden(true);
  }

  return (
    <View style={styles.card} accessibilityRole="summary">
      <View style={styles.row}>
        <AppText style={styles.icon} accessible={false}>🔐</AppText>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">{t('Keep your {n} lessons', { n: lessons })}</AppText>
          <AppText variant="caption" color="textSecondary">
            {t('As a guest your progress lives only on this device. A free account keeps it safe – also on your phone.')}
          </AppText>
        </View>
      </View>
      <View style={styles.row}>
        <Button title={t('Save my progress')} size="sm" style={styles.flex}
          onPress={() => { track('save_progress_open'); router.push('/create-account'); }} />
        <Pressable onPress={later} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color="textSecondary">{t('Later')}</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: { gap: spacing.sm, padding: spacing.md, borderRadius: 14, backgroundColor: colors.surfaceMuted, marginBottom: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  icon: { fontSize: 24, lineHeight: 30 },
});
