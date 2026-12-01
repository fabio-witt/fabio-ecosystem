import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Medved } from '@/components/medved';
import { AppText, Card } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { usePirateName } from '@/features/game/public-pirate';
import { t } from '@/lib/i18n';

/** The pirate shop, easy to find: your own pirate, your gems and one tap to dress it up. */
export function ShopCard({ gems }: { gems: number }) {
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
export function TodayPlan({ lessonDone, reviewOpen, messageDone, guest }: { lessonDone: boolean; reviewOpen: boolean; messageDone: boolean; guest: boolean }) {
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

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  card: { gap: spacing.sm },
  heroPressed: { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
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
