import { router, useFocusEffect } from 'expo-router';
import * as Linking from 'expo-linking';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Pirate } from '@/components/pirate';
import { AppText, Button, Card, Screen, ScreenHeader } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useIsGuest } from '@/features/guest/guest';
import { useMyPlus } from '@/features/plus/api';
import { checkoutUrl, PLAN_COMPARISON, PLUS_BENEFITS, PLUS_CHECKOUT, plusCheckoutReady } from '@/features/plus/config';
import { PlusBadge } from '@/features/plus/plus-badge';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';
import { useSession } from '@/providers/session-provider';
import { track } from '@/lib/insights';


const FAQ: [string, string][] = [
  ['Is learning still free?', 'Yes, completely. Every lesson from A1 to C2, every language, reviews, level tests and the community stay free, with no daily limit. Plus only adds extras.'],
  ['What does Plus cost?', '4,99 € a year, renewed once a year. No monthly payments, no hidden costs.'],
  ['Can I cancel any time?', 'Yes, with one tap in the customer portal. Plus stays active until the end of the year you paid for.'],
  ['What happens if I stop Plus?', 'Nothing is lost. Your XP, streak, crowns, words and bought items stay. Plus skins go back to the wardrobe until you renew.'],
];

/** GrammarBay Plus: Free vs Plus, the plans and the way to subscribe. */
export default function PlusScreen() {
  const { styles } = useThemedStyles(createStyles);
  const { user } = useSession();
  const guest = useIsGuest();
  const { isPlus, membership, refetch } = useMyPlus();
  const [open, setOpen] = useState<number | null>(null);

  // Coming back from the checkout: look for the new membership.
  useFocusEffect(useCallback(() => { if (user) void refetch(); track('plus_viewed'); }, [refetch, user]));

  const chosen = PLUS_CHECKOUT.yearly;
  function subscribe() {
    if (!user || !chosen.url) return;
    feedback('tap');
    track('checkout_started', { plan: 'yearly' });
    void Linking.openURL(checkoutUrl(chosen.url, user.id, user.email));
  }

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('GrammarBay Plus')} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Pirate mood="cheer" size={96} />
          <PlusBadge tier="plus" />
          <AppText variant="title" align="center" style={styles.onHero}>
            {isPlus ? t('You are a Plus member. Thank you!') : t('Extras for your pirate')}
          </AppText>
          <AppText align="center" style={styles.onHeroSoft}>
            {isPlus
              ? membership?.expiresAt
                ? t('Your membership is active until {date}.', { date: new Date(membership.expiresAt).toLocaleDateString() })
                : t('Your membership is active.')
              : t('Learning stays free. Plus adds exclusive skins, double gems and more AI conversations – for 4,99 € a year.')}
          </AppText>
        </View>

        {!isPlus && plusCheckoutReady ? (
          <>
            <View style={[styles.plan, styles.planSelected]}>
              <View style={styles.save}><AppText variant="small" style={styles.saveText}>{t('One price, all year')}</AppText></View>
              <AppText variant="caption" color="textSecondary">{t('GrammarBay Plus')}</AppText>
              <AppText variant="title">{chosen.price}</AppText>
              <AppText variant="small" color="textSecondary">{t('per year')}</AppText>
              <AppText variant="small" color="primary" style={styles.bold}>{t(chosen.monthly)}</AppText>
            </View>
            {!user ? (
              <Button title={t('Log in')} size="lg" fullWidth onPress={() => router.push('/login')} />
            ) : guest ? (
              <Button title={t('Create a free account first')} size="lg" fullWidth onPress={() => router.push('/create-account')} />
            ) : (
              <Button title={t('Get Plus for {price} a year', { price: chosen.price })} size="lg" fullWidth onPress={subscribe} />
            )}
            <AppText variant="small" color="textMuted" align="center">
              {t('Secure payment with Stripe. Cancel any time. Plus is activated within a minute after payment.')}
            </AppText>
          </>
        ) : null}

        <Card style={styles.table}>
          <View style={[styles.tableRow, styles.tableHead]}>
            <AppText variant="bodyStrong" style={styles.feature}>{t('What you get')}</AppText>
            <AppText variant="bodyStrong" style={styles.col} align="center">{t('Free')}</AppText>
            <AppText variant="bodyStrong" style={[styles.col, styles.plusCol]} align="center">Plus</AppText>
          </View>
          {PLAN_COMPARISON.map(([feature, free, plus]) => (
            <View key={feature} style={styles.tableRow}>
              <AppText variant="callout" style={styles.feature}>{t(feature)}</AppText>
              <AppText variant="callout" color="textSecondary" style={styles.col} align="center">{t(free)}</AppText>
              <AppText variant="callout" style={[styles.col, styles.plusCol, styles.bold]} align="center">{t(plus)}</AppText>
            </View>
          ))}
        </Card>

        {PLUS_BENEFITS.map(([icon, title, text]) => (
          <Card key={title} style={styles.benefit}>
            <AppText style={styles.icon} accessible={false}>{icon}</AppText>
            <View style={styles.flex}>
              <AppText variant="bodyStrong">{t(title)}</AppText>
              <AppText variant="caption" color="textSecondary">{t(text)}</AppText>
            </View>
            {isPlus ? <AppText color="success" style={styles.check}>✓</AppText> : null}
          </Card>
        ))}

        {isPlus ? (
          PLUS_CHECKOUT.manageUrl ? (
            <Button title={t('Manage or cancel subscription')} variant="secondary" fullWidth
              onPress={() => void Linking.openURL(PLUS_CHECKOUT.manageUrl)} />
          ) : null
        ) : !plusCheckoutReady ? (
          <Card style={styles.soon}>
            <AppText variant="bodyStrong" align="center">{t('Plus subscriptions open soon')}</AppText>
            <AppText variant="caption" color="textSecondary" align="center">
              {t('Until then everything is free. You can support GrammarBay with a small donation.')}
            </AppText>
            <Button title={t('⭐ Support GrammarBay')} fullWidth onPress={() => router.push('/vip')} />
          </Card>
        ) : null}

        <AppText variant="heading">{t('Questions')}</AppText>
        {FAQ.map(([question, answer], index) => (
          <Pressable key={question} onPress={() => setOpen(open === index ? null : index)} accessibilityRole="button"
            accessibilityState={{ expanded: open === index }}>
            <Card style={styles.faq}>
              <AppText variant="bodyStrong">{open === index ? '− ' : '+ '}{t(question)}</AppText>
              {open === index ? <AppText color="textSecondary">{t(answer)}</AppText> : null}
            </Card>
          </Pressable>
        ))}

        <AppText variant="caption" color="textMuted" align="center">
          {t("Plus will never buy a higher place in partner search. Fair matching stays the same for everyone.")}
        </AppText>
        <View style={styles.links}>
          <AppText variant="small" color="primary" onPress={() => router.push('/terms')}>{t('Terms of use')}</AppText>
          <AppText variant="small" color="textMuted"> · </AppText>
          <AppText variant="small" color="primary" onPress={() => router.push('/privacy')}>{t('Privacy policy')}</AppText>
        </View>
      </ScrollView>
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  bold: { fontWeight: '800' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, gap: spacing.md, paddingBottom: spacing.xxxl },
  hero: {
    alignItems: 'center', gap: spacing.sm, padding: spacing.xl, borderRadius: radius.xxl,
    backgroundColor: '#0F4C75', borderBottomWidth: 5, borderBottomColor: '#0A3352',
  },
  onHero: { color: '#FFFFFF' },
  onHeroSoft: { color: 'rgba(255,255,255,0.85)' },
  benefit: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { fontSize: 28, lineHeight: 34 },
  check: { fontSize: 20, fontWeight: '900' },
  plans: { flexDirection: 'row', gap: spacing.sm, paddingTop: spacing.sm },
  plan: {
    flex: 1, alignItems: 'center', gap: 2, padding: spacing.md, paddingTop: spacing.lg, borderRadius: radius.xl,
    borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  planSelected: { borderColor: '#3FA7D6', backgroundColor: colors.primarySoft },
  save: { position: 'absolute', top: -11, paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: '#F2B705' },
  saveText: { color: '#3D2E00', fontWeight: '800' },
  timeline: { gap: spacing.sm },
  timelineRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  timelineIcon: { fontSize: 22, lineHeight: 28 },
  table: { gap: 0, paddingVertical: spacing.xs },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
  tableHead: { borderBottomWidth: 2 },
  feature: { flex: 1 },
  col: { width: 74 },
  plusCol: { color: '#3FA7D6' },
  faq: { gap: spacing.xs },
  soon: { gap: spacing.sm },
  links: { flexDirection: 'row', justifyContent: 'center' },
});
