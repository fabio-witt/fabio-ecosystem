import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { Medved } from '@/components/medved';
import { PartPreview } from '@/components/pirate-parts';
import { AppText, Button, Screen, ScreenHeader } from '@/components/ui';
import { PlusTeaser } from '@/features/plus/plus-teaser';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useGame } from '@/features/game/store';
import { courseName, itemName, useCultureRewards } from '@/features/game/culture-rewards';
import { Flag } from '@/components/flag';
import { useMyOutfit, usePirateName } from '@/features/game/public-pirate';
import { beardStyles, hairColors, skinTones, wardrobe, wardrobeSlots, type WardrobeItem } from '@/features/game/wardrobe';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';

/** The pirate shop: your own pirate's look (free) and items bought with gems. */
export default function ShopScreen() {
  const { styles, colors } = useThemedStyles(createStyles);
  const game = useGame();
  const { gems, owned, equipped } = game.state;
  const mine = useMyOutfit();
  const name = usePirateName();
  const [draftName, setDraftName] = useState(game.state.pirateName ?? '');
  // Tap an item to try it on; nothing is bought until "Buy" is pressed.
  const [trying, setTrying] = useState<WardrobeItem | null>(null);
  const culture = useCultureRewards();
  const isOwned = (item: WardrobeItem) => item.course ? culture.unlocked(item) : owned.includes(item.id) || (item.price === 0 && !item.plus && !item.level);
  const needsExam = (item: WardrobeItem) => !!item.course && !culture.unlocked(item);
  const isWearing = (item: WardrobeItem) => equipped[item.slot] === item.id || (item.id === 'hat-tricorn' && !equipped.hat);
  const locked = (item: WardrobeItem) => (!!item.level && (game.state.levelSeen ?? 1) < item.level);
  const needsPlus = (item: WardrobeItem) => !!item.plus && !game.isPlus;

  function choose(item: WardrobeItem) {
    feedback('tap');
    if (isOwned(item) || (item.plus && game.isPlus)) {
      if (isWearing(item) && item.id !== 'hat-tricorn') game.unequip(item.slot);
      else game.buy(item.id, 0, item.slot);
      setTrying(null);
      return;
    }
    setTrying(trying?.id === item.id ? null : item);
  }

  function buyTrying() {
    if (!trying) return;
    if (needsPlus(trying)) { router.push('/plus'); return; }
    if (gems < trying.price || locked(trying)) return;
    game.buy(trying.id, trying.price, trying.slot);
    feedback('win');
    setTrying(null);
  }

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('Pirate shop')} />
      {/* The fitting room stays on top while you scroll through the shop. */}
      <View style={styles.fitting}>
        <View style={styles.hero}>
          <Medved mood={trying ? 'happy' : 'cheer'} size={124} preview={trying ?? undefined} />
          <View style={styles.balance}>
            <AppText variant="label" style={styles.kicker}>{trying ? t('TRYING ON') : t('YOUR TREASURE')}</AppText>
            {trying ? (
              <>
                <AppText variant="heading" numberOfLines={1}>{itemName(trying)}</AppText>
                {needsExam(trying) ? (
                  <AppText variant="caption" color="textSecondary">{t('Pass the final exam in {language} to unlock it.', { language: courseName(trying.course) })}</AppText>
                ) : locked(trying) ? (
                  <AppText variant="caption" color="textSecondary">{t('Unlocks at level {n}.', { n: trying.level! })}</AppText>
                ) : needsPlus(trying) ? (
                  <Button title={t('✦ Free with Plus')} size="sm" onPress={buyTrying} />
                ) : (
                  <>
                    <Button title={t('Buy for 💎 {n}', { n: trying.price })} size="sm" disabled={gems < trying.price} onPress={buyTrying} />
                    {gems < trying.price ? (
                      <AppText variant="small" color="textSecondary">{t('You need {n} more gems.', { n: trying.price - gems })}</AppText>
                    ) : null}
                  </>
                )}
                <Pressable onPress={() => setTrying(null)} accessibilityRole="button" hitSlop={6}>
                  <AppText variant="caption" color="primary" style={styles.bold}>{t('Take it off')}</AppText>
                </Pressable>
              </>
            ) : (
              <>
                <AppText style={styles.gems}>💎 {gems}</AppText>
                <AppText variant="small" color="textSecondary">{t('Tap an item to try it on. Earn gems with lessons, chests and quests.')}</AppText>
              </>
            )}
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <PlusTeaser context="shop" />
        {/* Free: your pirate's name and look. Others see your pirate as your profile picture. */}
        <View style={styles.lookCard}>
          <AppText variant="heading">{t('Name and look')}</AppText>
          <AppText variant="small" color="textSecondary">{t('Free to change any time. Everyone sees your pirate as your profile picture, unless you upload a photo.')}</AppText>
          <TextInput
            value={draftName}
            onChangeText={setDraftName}
            onBlur={() => game.setPirateName(draftName)}
            onSubmitEditing={() => game.setPirateName(draftName)}
            placeholder={name}
            placeholderTextColor={colors.textMuted}
            maxLength={20}
            style={styles.input}
            accessibilityLabel={t("Your pirate's name")}
          />
          <AppText variant="caption" color="textSecondary">{t('Skin')}</AppText>
          <View style={styles.swatches}>
            {skinTones.map((tone, i) => (
              <Swatch key={tone} color={tone} selected={mine.look.skin === i} label={t('Skin tone {n}', { n: i + 1 })} onPress={() => game.setLook({ skin: i })} />
            ))}
          </View>
          <AppText variant="caption" color="textSecondary">{t('Hair and beard colour')}</AppText>
          <View style={styles.swatches}>
            {hairColors.map((tone, i) => (
              <Swatch key={tone} color={tone} selected={mine.look.hair === i} label={t('Hair colour {n}', { n: i + 1 })} onPress={() => game.setLook({ hair: i })} />
            ))}
          </View>
          <View style={styles.swatches}>
            {beardStyles.map((beard) => (
              <Chip key={beard.id} label={t(beard.name)} selected={mine.look.beard === beard.id} onPress={() => game.setLook({ beard: beard.id })} />
            ))}
            <Chip label={t('Golden earring')} selected={mine.look.earring} onPress={() => game.setLook({ earring: !mine.look.earring })} />
          </View>
        </View>
        <Button title={t('🧊 Streak freeze and chests → Rewards')} variant="secondary" onPress={() => router.push('/rewards')} />

        {[{ slot: 'culture' as const, title: '🎓 Culture rewards' }, ...wardrobeSlots, { slot: 'legacy' as const, title: '🎒 Your classic items' }].map(({ slot, title }) => {
          const items = slot === 'legacy'
            ? wardrobe.filter((item) => item.legacy && owned.includes(item.id))
            : slot === 'culture'
              // Rewards of the courses you learn: free once you pass the course's final exam.
              ? wardrobe.filter((item) => culture.relevant(item))
              : wardrobe.filter((item) => item.slot === slot && !item.legacy && !item.course);
          if (!items.length) return null;
          return (
          <View key={slot} style={styles.section}>
            <AppText variant="heading">{t(title)}</AppText>
            <View style={styles.grid}>
              {items.map((item) => {
                const has = isOwned(item);
                const wearing = isWearing(item);
                const plusOnly = needsPlus(item);
                const needsLevel = locked(item);
                const tryingThis = trying?.id === item.id;
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${itemName(item)}. ${wearing ? t('Wearing') : has ? t('Wear') : t('Try on')}`}
                    onPress={() => choose(item)}
                    style={({ pressed }) => [styles.item, wearing && styles.itemWearing, tryingThis && styles.itemTrying, needsLevel && styles.itemLocked, item.plus && styles.itemPlus, pressed && styles.pressed]}
                  >
                    {item.slot === 'banner' ? <View style={styles.preview}><Flag code={item.course} size={46} /></View>
                      : item.art || item.slot === 'scarf' || item.slot === 'shirt' ? <View style={styles.preview}><PartPreview item={item} size={52} /></View>
                      : <AppText style={styles.itemIcon}>{item.icon}</AppText>}
                    <AppText variant="caption" align="center" numberOfLines={1} style={styles.bold}>{itemName(item)}</AppText>
                    <View style={[styles.price, wearing && styles.priceWearing, has && !wearing && styles.priceOwned]}>
                      <AppText variant="small" style={[styles.bold, wearing && styles.onGold]}>
                        {needsExam(item) ? t('🎓 Final exam') : needsLevel ? t('🔒 Level {n}', { n: item.level! }) : plusOnly ? '✦ Plus' : wearing ? t('Wearing ✓') : has ? t('Wear') : `💎 ${item.price}`}
                      </AppText>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

function Swatch({ color, selected, label, onPress }: { color: string; selected: boolean; label: string; onPress: () => void }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={label} hitSlop={4}
      style={[styles.swatchDot, { backgroundColor: color }, selected && styles.swatchSelected]} />
  );
}

function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.chipSelected]}>
      <AppText variant="small" style={styles.bold}>{selected ? '✓ ' : ''}{label}</AppText>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  lookCard: { gap: spacing.sm, padding: spacing.lg, borderRadius: radius.xl, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  input: { borderWidth: 1, borderColor: colors.borderSubtle, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, color: colors.text, fontSize: 16 },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  swatchDot: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: colors.borderSubtle },
  swatchSelected: { borderWidth: 3, borderColor: '#E0A800' },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, borderWidth: 1, borderColor: colors.borderSubtle, backgroundColor: colors.surfaceMuted },
  chipSelected: { borderColor: '#E0A800', backgroundColor: colors.primarySoft },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.lg },
  bold: { fontWeight: '800' },
  pressed: { transform: [{ translateY: 2 }] },
  hero: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.lg, padding: spacing.lg,
    borderRadius: radius.xxl, backgroundColor: colors.primarySoft, borderWidth: 2, borderColor: '#E0A800',
  },
  kicker: { color: '#B98A00', fontWeight: '900' },
  preview: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: radius.lg, backgroundColor: colors.surfaceMuted },
  balance: { flex: 1, gap: 2 },
  gems: { fontSize: 32, lineHeight: 40, fontWeight: '900', color: colors.text },
  section: { gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: {
    width: '31%', minWidth: 96, alignItems: 'center', gap: spacing.xs, padding: spacing.md,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  itemWearing: { borderColor: '#F2B705', borderBottomColor: '#B98A00' },
  itemLocked: { opacity: 0.5 },
  itemTrying: { borderColor: '#3FA7D6', borderBottomColor: '#1B76AD' },
  fitting: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: screenPadding, paddingTop: spacing.sm },
  itemPlus: { borderColor: '#3FA7D6' },
  itemIcon: { fontSize: 38, lineHeight: 46 },
  swatch: { width: 28, height: 6, borderRadius: 3 },
  price: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: colors.surfaceMuted },
  priceOwned: { backgroundColor: colors.successSoft },
  priceWearing: { backgroundColor: '#F2B705' },
  onGold: { color: '#3D2E00' },
});
