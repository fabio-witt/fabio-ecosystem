import { Linking, Platform, Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui';
import { spacing } from '@/constants/theme';
import { t } from '@/lib/i18n';

/** grammarbay.com opens the app; Fabio Witt's ecosystem page lives at /fabio-witt/ (a static copy of the start page, see scripts/make-fabio-witt-entry.cjs). */
const PATH = '/fabio-witt/';

export function openEcosystem() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.location.href = new URL(PATH, window.location.origin).href;
    return;
  }
  void Linking.openURL(`https://grammarbay.com${PATH}`);
}

/** Small "an offer by Fabio Witt" link to the bigger ecosystem website. */
export function EcosystemLink() {
  return (
    <Pressable onPress={openEcosystem} accessibilityRole="link" hitSlop={8} style={styles.link}>
      <AppText variant="caption" color="textSecondary" align="center">
        {t('GrammarBay is part of the Fabio Witt ecosystem')} <AppText variant="caption" color="primary">{t('Visit Fabio Witt →')}</AppText>
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { paddingVertical: spacing.md, alignSelf: 'center' },
});
