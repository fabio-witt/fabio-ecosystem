import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { spacing } from '@/constants/theme';
import { useDeviceState } from '@/lib/device-state';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';
import { canPromptInstall, isAppleMobile, isInstalled, onInstallChange, promptInstall } from '@/lib/install';
import { useSession } from '@/providers/session-provider';

const SNOOZE_DAYS = 5;

/**
 * Offer to put GrammarBay on the home screen, so it opens like an app (full
 * screen, own icon, reminders on iPhone). Shown on Home from the first visit;
 * “Not now” hides it for a few days. `always` (settings) ignores that pause.
 * Hidden once installed and on browsers that cannot install.
 */
export function InstallPrompt({ always = false }: { always?: boolean }) {
  const { user } = useSession();
  const [snoozedAt, setSnoozedAt] = useDeviceState<number>(user?.id, 'install-prompt-snoozed', 0);
  const [now] = useState(() => Date.now());
  const [, refresh] = useState(0);
  useEffect(() => onInstallChange(() => refresh((value) => value + 1)), []);

  const snoozed = !always && now - snoozedAt < SNOOZE_DAYS * 86_400_000;
  if (Platform.OS !== 'web' || snoozed || isInstalled()) return null;
  const apple = isAppleMobile();
  if (!apple && !canPromptInstall()) return null;

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <AppText style={styles.icon} accessible={false}>📲</AppText>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">{t('Put GrammarBay on your home screen')}</AppText>
          <AppText variant="caption" color="textSecondary">
            {t('It opens like an app, full screen and one tap away – and it can remind you to keep your streak.')}
          </AppText>
        </View>
      </View>
      {apple ? (
        <View style={styles.steps}>
          <AppText variant="callout">{t('1. Tap the Share button (the square with the arrow) in Safari – on newer iPhones it is under “…”.')}</AppText>
          <AppText variant="callout">{t('2. Choose “Add to Home Screen” (scroll down if needed) and tap Add.')}</AppText>
        </View>
      ) : (
        <Button title={t('Install GrammarBay')} size="sm" onPress={async () => {
          feedback('tap');
          if (await promptInstall()) setSnoozedAt(Date.now());
        }} />
      )}
      {always ? null : <Button title={t('Not now')} variant="ghost" size="sm" onPress={() => setSnoozedAt(Date.now())} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { fontSize: 30, lineHeight: 36 },
  flex: { flex: 1, gap: 2 },
  steps: { gap: 4, paddingLeft: spacing.xs },
});
