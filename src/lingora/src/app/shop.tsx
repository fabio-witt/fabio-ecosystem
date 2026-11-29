import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { Pirate } from '@/components/pirate';
import { PirateArt } from '@/components/pirate-art';
import { AppText, Button, Screen, ScreenHeader } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useMyOutfit, usePirateName } from '@/features/game/public-pirate';
import { useGame } from '@/features/game/store';
import {
  beardStyles, hairColors, skinTones, wardrobe, wardrobeSlots,
  type PirateOutfit, type WardrobeItem,
} from '@/features/game/wardrobe';
import { t } from '@/lib/i18n';

/**
 * Your own pirate: change the look for free, try clothes on and buy them with gems.
 * Everyone sees your pirate as your profile picture (unless you upload a photo).
 */
export default function ShopScreen() {
  const { styles, colors } = useThemedStyles(createStyles);
  const game = useGame();
  const { gems, owned, equipped } = game.state;
  const mine = useMyOutfit();
  const name = usePirateName();
  const [draftName, setDraftName] = useState(game.state.pirateName ?? '');
  const [trying, setTrying] = useState<WardrobeItem | null>(null);

  const preview: PirateOutfit = useMemo(
    () => (trying ? { ...mine, equipped: { ...mine.equipped, [trying.slot]: trying.id } } : mine),
    [mine, trying],
  );

  const status = trying ? itemStatus(trying) : null;

  function itemStatus(item: WardrobeItem) {
    const has = owned.includes(item.id) || (item.price === 0 && !item.plus && !item.level);
    return {
      has,
      wearing: equipped[item.slot] === item.id,
      needsPlus: !!item.plus && !game.isPlus,
      needsLevel: !!item.level && (game.state.levelSeen ?? 1) < item.level,
      affordable: gems >= item.price,
    };
  }

  function primaryAction() {
    if (!trying || !status) return;
    if (status.needsPlus) return router.push('/plus');
    if (status.wearing) game.unequip(trying.slot);
    else game.buy(trying.id, status.has || trying.plus || trying.level ? 0 : trying.price, trying.slot);
    setTrying(null);
  }

  function actionTitle() {
    if (!trying || !status) return '';
    if (status.needsLevel) return t('🔒 Unlocks at level {n}', { n: trying.level! });
    if (status.needsPlus) return t('✦ Free with Plus');
    if (status.wearing) return t('Take off');
    if (status.has || trying.plus || trying.level) return t('Wear');
    if (!status.affordable) return t('You need {n} more gems', { n: trying.price - gems });
    return t('Buy for 💎 {n}', { n: trying.price });
  }

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('My pirate')} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          {trying ? (
            <PirateArt outfit={preview} size={150} mood="cheer" label={t('Preview: {item}', { item: t(trying.name) })} />
          ) : (
            <Pirate mood="cheer" size={150} />
          )}
          <View style={styles.balance}>
            <AppText variant="heading" numberOfLines={1}>{name}</AppText>
            <AppText style={styles.gems}>💎 {gems}</AppText>
            <AppText variant="small" color="textSecondary">{t('Earn gems with lessons, chests, quests and badges.')}</AppText>
          </View>
        </View>

        {trying && status ? (
          <View style={styles.tryBar}>
            <AppText variant="bodyStrong" style={styles.flex}>{trying.icon} {t(trying.name)}</AppText>
            <Button title={t('Back')} variant="ghost" size="sm" onPress={() => setTrying(null)} />
            <Button
              title={actionTitle()}
              size="sm"
              disabled={status.needsLevel || (!status.has && !status.wearing && !status.needsPlus && !trying.plus && !trying.level && !status.affordable)}
              onPress={primaryAction}
            />
          </View>
        ) : null}

        <View style={styles.section}>
          <AppText variant="heading">{t('Name and look')}</AppText>
          <AppText variant="small" color="textSecondary">{t('Free to change any time. Everyone sees your pirate as your profile picture, unless you upload a photo.')}</AppText>
          <View style={styles.nameRow}>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              onBlur={() => game.setPirateName(draftName)}
              onSubmitEditing={() => game.setPirateName(draftName)}
              placeholder="Fabio"
              placeholderTextColor={colors.textMuted}
              maxLength={20}
              style={styles.input}
              accessibilityLabel={t("Your pirate's name")}
            />
          </View>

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
          <View style={styles.grid}>
            {beardStyles.map((beard) => (
              <Tile
                key={beard.id}
                outfit={{ ...mine, look: { ...mine.look, beard: beard.id } }}
                title={t(beard.name)}
                badge={mine.look.beard === beard.id ? t('Wearing ✓') : t('Free')}
                selected={mine.look.beard === beard.id}
                onPress={() => game.setLook({ beard: beard.id })}
              />
            ))}
            <Tile
              outfit={{ ...mine, look: { ...mine.look, earring: !mine.look.earring } }}
              title={mine.look.earring ? t('Remove earring') : t('Golden earring')}
              badge={t('Free')}
              onPress={() => game.setLook({ earring: !mine.look.earring })}
            />
          </View>
        </View>

        <Button title={t('🧊 Streak freeze and chests → Rewards')} variant="secondary" onPress={() => router.push('/rewards')} />

        {wardrobeSlots.map(({ slot, title }) => (
          <View key={slot} style={styles.section}>
            <AppText variant="heading">{t(title)}</AppText>
            <View style={styles.grid}>
              {wardrobe.filter((item) => item.slot === slot).map((item) => {
                const s = itemStatus(item);
                const badge = s.needsLevel ? t('🔒 Level {n}', { n: item.level! })
                  : s.needsPlus ? '✦ Plus'
                    : s.wearing ? t('Wearing ✓')
                      : s.has ? t('Wear')
                        : item.plus || item.level || item.price === 0 ? t('Free') : `💎 ${item.price}`;
                return (
                  <Tile
                    key={item.id}
                    outfit={{ ...mine, equipped: { ...mine.equipped, [slot]: item.id } }}
                    title={t(item.name)}
                    badge={badge}
                    selected={trying?.id === item.id}
                    wearing={s.wearing}
                    owned={s.has}
                    plus={!!item.plus}
                    locked={s.needsLevel || (!s.has && !s.affordable && !s.needsPlus && !item.plus && !item.level)}
                    onPress={() => setTrying(item)}
                  />
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

function Swatch({ color, selected, label, onPress }: { color: string; selected: boolean; label: string; onPress: () => void }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={4}
      style={[styles.swatch, { backgroundColor: color }, selected && styles.swatchSelected]}
    />
  );
}

function Tile({ outfit, title, badge, selected, wearing, owned, plus, locked, onPress }: {
  outfit: PirateOutfit;
  title: string;
  badge: string;
  selected?: boolean;
  wearing?: boolean;
  owned?: boolean;
  plus?: boolean;
  locked?: boolean;
  onPress: () => void;
}) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${badge}`}
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.item, wearing && styles.itemWearing, plus && styles.itemPlus, selected && styles.itemSelected, locked && styles.itemLocked, pressed && styles.pressed]}
    >
      <PirateArt outfit={outfit} size={72} />
      <AppText variant="caption" align="center" numberOfLines={1} style={styles.bold}>{title}</AppText>
      <View style={[styles.price, wearing && styles.priceWearing, owned && !wearing && styles.priceOwned]}>
        <AppText variant="small" style={[styles.bold, wearing && styles.onGold]}>{badge}</AppText>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.lg },
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  pressed: { transform: [{ translateY: 2 }] },
  hero: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.lg, padding: spacing.lg,
    borderRadius: radius.xxl, backgroundColor: colors.primarySoft,
  },
  balance: { flex: 1, gap: 2 },
  gems: { fontSize: 32, lineHeight: 40, fontWeight: '900', color: colors.text },
  tryBar: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm, padding: spacing.md,
    borderRadius: radius.xl, borderWidth: 2, borderColor: '#F2B705', backgroundColor: colors.surface,
  },
  section: { gap: spacing.sm },
  nameRow: { flexDirection: 'row', gap: spacing.sm },
  input: {
    flex: 1, minHeight: 48, paddingHorizontal: spacing.md, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, fontSize: 16,
  },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  swatch: { width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: colors.surface },
  swatchSelected: { borderColor: colors.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: {
    width: '31%', minWidth: 96, alignItems: 'center', gap: spacing.xs, padding: spacing.sm,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  itemWearing: { borderColor: '#F2B705', borderBottomColor: '#B98A00' },
  itemSelected: { borderColor: colors.primary },
  itemLocked: { opacity: 0.5 },
  itemPlus: { borderColor: '#8E7CF8' },
  price: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.full, backgroundColor: colors.surfaceMuted },
  priceOwned: { backgroundColor: colors.successSoft },
  priceWearing: { backgroundColor: '#F2B705' },
  onGold: { color: '#3D2E00' },
});
