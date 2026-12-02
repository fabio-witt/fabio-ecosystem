import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText, PressableCard } from '@/components/ui';
import { brand } from '@/constants/brand';
import { spacing } from '@/constants/theme';
import { useIsGuest } from '@/features/guest/guest';
import { t } from '@/lib/i18n';

import { useMyPlus } from './api';
import { PLUS_CHECKOUT } from './config';

/**
 * A small, friendly pointer to GrammarBay Plus (Home, shop). Never in the way:
 * one card, hidden for members and in Professional mode.
 */
export function PlusTeaser({ context = 'home' }: { context?: 'home' | 'shop' }) {
  const { isPlus } = useMyPlus();
  const guest = useIsGuest();
  if (isPlus || !brand.gamified) return null;
  return (
    <PressableCard style={styles.card} onPress={() => router.push('/plus')}
      accessibilityLabel={t('GrammarBay Plus: exclusive pirate skins and double gems for {price} a year', { price: PLUS_CHECKOUT.yearly.price })}>
      <AppText style={styles.icon} accessible={false}>✦</AppText>
      <View style={styles.flex}>
        <AppText variant="bodyStrong" style={styles.title}>{context === 'shop' ? t('Plus skins for your pirate') : t('GrammarBay Plus')}</AppText>
        <AppText variant="caption" style={styles.text}>
          {guest
            ? t('Exclusive skins, double gems and more AI chats. Create a free account to join.')
            : t('Exclusive skins, double gems and more AI chats – {price} a year.', { price: PLUS_CHECKOUT.yearly.price })}
        </AppText>
      </View>
      <AppText variant="heading" style={styles.title} accessible={false}>›</AppText>
    </PressableCard>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: '#0F4C75', borderColor: '#0A3352' },
  icon: { fontSize: 26, lineHeight: 32, color: '#F2B705', fontWeight: '900' },
  flex: { flex: 1, gap: 2 },
  title: { color: '#FFFFFF' },
  text: { color: 'rgba(255,255,255,0.85)' },
});
