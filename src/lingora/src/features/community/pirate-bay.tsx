import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { MedvedSays } from '@/components/medved';
import { useBob } from '@/components/motion';
import { AppText, Avatar, Button, Card, LoadingState } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useStartConversation } from '@/features/chats/api';
import { useLanguages } from '@/features/community/api';
import { useIsGuest } from '@/features/guest/guest';
import { courses } from '@/features/learn/catalog';
import { courseForLanguage } from '@/features/learn/next-lesson';
import { usePartnerSearch, type Partner } from '@/features/partners/api';
import { useMyProfile } from '@/features/profile/api';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';

const W = 360;
const H = 300;
// Where each course's island lies in the bay (drawing units).
const SPOTS: [number, number][] = [
  [58, 58], [150, 44], [244, 62], [318, 112],
  [86, 140], [190, 128], [276, 178], [44, 222],
  [138, 214], [222, 246], [318, 252], [120, 286],
  [306, 30], [222, 300],
];
const SHIPS: { x: number; y: number; flip?: boolean; delay: number }[] = [
  { x: 108, y: 96, delay: 0 }, { x: 236, y: 112, flip: true, delay: 300 }, { x: 40, y: 168, delay: 600 },
  { x: 330, y: 200, flip: true, delay: 150 }, { x: 186, y: 190, delay: 450 }, { x: 272, y: 286, flip: true, delay: 750 },
];

type Island = { courseId: string; languageId: number; name: string; flag: string; x: number; y: number };

/**
 * The Pirate Bay: every language is an island in a bay. Sail to one, meet the
 * crew (learners and native speakers of that language), send them a message
 * in a bottle or drop by the tavern (posts in that language).
 */
export function PirateBay() {
  const { styles } = useThemedStyles(createStyles);
  const languages = useLanguages();
  const me = useMyProfile();
  const learning = me.data?.languages.find((item) => item.type === 'learning');

  const islands = useMemo<Island[]>(() => {
    const rows = languages.data ?? [];
    return courses.flatMap((course, index) => {
      const language = rows.find((row) => courseForLanguage(row.name)?.id === course.id);
      const spot = SPOTS[index % SPOTS.length];
      return language ? [{ courseId: course.id, languageId: language.id, name: course.name, flag: course.flag, x: spot[0], y: spot[1] }] : [];
    });
  }, [languages.data]);
  const [chosen, setChosen] = useState<number | null>(null);
  const selected = islands.find((island) => island.languageId === (chosen ?? learning?.languageId)) ?? islands[0];

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <MedvedSays mood="cheer" size={72}
        message={t('Ahoy! Every island is a language. Sail to one, meet its crew and send a message in a bottle.')} />

      <View style={styles.map} accessibilityLabel={t('Map of the Pirate Bay')}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H + 24}`} preserveAspectRatio="none" accessible={false}>
          <Defs>
            <LinearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#1B76AD" />
              <Stop offset="1" stopColor="#0A3352" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width={W} height={H + 24} fill="url(#sea)" />
          {/* Waves */}
          <G stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth="1.6" fill="none" strokeLinecap="round">
            {[[20, 20], [200, 14], [300, 40], [24, 110], [130, 170], [300, 150], [60, 270], [180, 300], [250, 220], [340, 296]].map(([x, y]) => (
              <Path key={`${x}-${y}`} d={`M${x} ${y} q6 -5 12 0 q6 5 12 0`} />
            ))}
          </G>
          {islands.map((island) => {
            const active = island.languageId === selected?.languageId;
            return (
              <G key={island.courseId}>
                {active ? <Ellipse cx={island.x} cy={island.y + 4} rx="40" ry="20" fill="none" stroke="#F2C230" strokeWidth="3" strokeDasharray="6 4" /> : null}
                <Ellipse cx={island.x} cy={island.y + 6} rx="32" ry="13" fill="#0E3A5C" opacity={0.35} />
                <Ellipse cx={island.x} cy={island.y + 2} rx="30" ry="13" fill="#E8D29A" />
                <Ellipse cx={island.x - 4} cy={island.y - 1} rx="19" ry="8" fill="#4CAF50" />
                {/* Palm tree */}
                <Path d={`M${island.x + 10} ${island.y + 1} q2 -10 -1 -18`} stroke="#7A4A24" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                <Path d={`M${island.x + 9} ${island.y - 17} q-9 -3 -14 3 M${island.x + 9} ${island.y - 17} q9 -4 14 2 M${island.x + 9} ${island.y - 17} q-2 -8 -9 -9 M${island.x + 9} ${island.y - 17} q4 -8 11 -7`}
                  stroke="#2E7D32" strokeWidth="3" fill="none" strokeLinecap="round" />
              </G>
            );
          })}
        </Svg>
        {SHIPS.map((ship) => <Ship key={`${ship.x}-${ship.y}`} {...ship} />)}
        {islands.map((island) => {
          const active = island.languageId === selected?.languageId;
          return (
            <Pressable key={island.courseId} onPress={() => { feedback('tap'); setChosen(island.languageId); }}
              accessibilityRole="button" accessibilityState={{ selected: active }}
              accessibilityLabel={t('{language} island', { language: t(island.name) })}
              style={[styles.islandLabel, { left: `${(island.x / W) * 100}%`, top: `${((island.y + 12) / (H + 24)) * 100}%` }]}>
              <View style={[styles.labelPill, active && styles.labelPillActive]}>
                <AppText variant="small" numberOfLines={1} style={[styles.labelText, active && styles.labelTextActive]}>{island.flag} {t(island.name)}</AppText>
              </View>
            </Pressable>
          );
        })}
      </View>

      {languages.isPending ? <LoadingState /> : selected ? <IslandPanel island={selected} /> : null}
    </ScrollView>
  );
}

/** A small pirate ship bobbing on the waves. */
function Ship({ x, y, flip, delay }: { x: number; y: number; flip?: boolean; delay: number }) {
  const { styles } = useThemedStyles(createStyles);
  const bob = useBob(true, 3, 1400 + delay);
  return (
    <Animated.View pointerEvents="none" style={[styles.ship, { left: `${(x / W) * 100}%`, top: `${(y / (H + 24)) * 100}%` }, bob]}>
      <Svg width={34} height={30} viewBox="0 0 34 30" style={flip ? styles.flip : undefined}>
        <Path d="M3 20 L31 20 L26 28 L8 28 Z" fill="#7A4A24" />
        <Rect x="16" y="2" width="2" height="18" fill="#5B3A1E" />
        <Path d="M18 3 L30 12 L18 17 Z" fill="#F4F1EA" />
        <Path d="M16 4 L6 14 L16 17 Z" fill="#EDE6D6" />
        <Path d="M18 1 L25 2.5 L18 4.5 Z" fill="#141414" />
      </Svg>
    </Animated.View>
  );
}

/** The chosen island: its crew, the tavern and a message in a bottle. */
function IslandPanel({ island }: { island: Island }) {
  const { styles } = useThemedStyles(createStyles);
  const guest = useIsGuest();
  const search = usePartnerSearch({ languageId: island.languageId, country: null, query: '' });
  const crew = (search.data?.pages.flat() ?? []).slice(0, 6);
  const start = useStartConversation();

  function bottle(partner: Partner) {
    if (guest) { router.push('/create-account'); return; }
    feedback('tap');
    start.mutate(partner.id, {
      onSuccess: (conversationId) => router.push({ pathname: '/chat/[id]', params: { id: conversationId } }),
      onError: (error) => Alert.alert(t('Could not start the chat'), error.message),
    });
  }

  return (
    <View style={styles.panel}>
      <View style={styles.panelHead}>
        <AppText style={styles.panelFlag}>{island.flag}</AppText>
        <View style={styles.flex}>
          <AppText variant="label" style={styles.gold}>{t('ISLAND')}</AppText>
          <AppText variant="heading">{t('{language} Island', { language: t(island.name) })}</AppText>
        </View>
      </View>

      <View style={styles.actions}>
        <Button title={t('🍺 Tavern')} variant="secondary" size="sm" style={styles.flex}
          onPress={() => router.push({ pathname: '/community', params: { tab: 'feed', lang: String(island.languageId) } })} />
        <Button title={t('📜 Post a message')} size="sm" style={styles.flex}
          onPress={() => (guest ? router.push('/create-account') : router.push({ pathname: '/post/compose', params: { languageId: String(island.languageId) } }))} />
      </View>

      <AppText variant="bodyStrong">⛵ {t('Ships anchored here')}</AppText>
      {search.isPending ? <LoadingState /> : crew.length === 0 ? (
        <Card><AppText color="textSecondary">{t('No ships here yet. Post a message in the tavern – the first crews will see it.')}</AppText></Card>
      ) : crew.map((partner) => {
        const name = partner.full_name || partner.username || 'GrammarBay user';
        return (
          <Pressable key={partner.id} onPress={() => router.push({ pathname: '/user/[id]', params: { id: partner.id } })}
            accessibilityRole="button" style={({ pressed }) => [styles.crewRow, pressed && styles.pressed]}>
            <Avatar name={name} uri={partner.avatar_url} size={44} />
            <View style={styles.flex}>
              <AppText variant="bodyStrong" numberOfLines={1}>{name}</AppText>
              <AppText variant="small" color="textSecondary" numberOfLines={1}>
                {t('Speaks')} {partner.native_languages.map((item) => `${item.flag ?? ''} ${t(item.name)}`).join(', ')}
              </AppText>
            </View>
            <Pressable onPress={() => bottle(partner)} accessibilityRole="button"
              accessibilityLabel={t('Send {name} a message in a bottle', { name })} style={({ pressed }) => [styles.bottle, pressed && styles.pressed]}>
              <AppText variant="small" style={styles.bottleText}>🍾 {t('Message')}</AppText>
            </Pressable>
          </Pressable>
        );
      })}
      {crew.length ? (
        <Button title={t('See every sailor →')} variant="ghost" onPress={() => router.push({ pathname: '/community', params: { tab: 'partner' } })} />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.lg },
  map: {
    width: '100%', aspectRatio: W / (H + 24), borderRadius: radius.xxl, overflow: 'hidden',
    borderWidth: 3, borderColor: '#B98A00', backgroundColor: '#0A3352',
  },
  islandLabel: { position: 'absolute', width: 96, marginLeft: -48, alignItems: 'center', paddingTop: 2 },
  labelPill: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: radius.full, backgroundColor: 'rgba(10,34,56,0.78)' },
  labelPillActive: { backgroundColor: '#F2C230' },
  labelText: { color: '#FFFFFF', fontWeight: '800', fontSize: 11 },
  labelTextActive: { color: '#0B2238' },
  ship: { position: 'absolute', marginLeft: -17, marginTop: -15 },
  flip: { transform: [{ scaleX: -1 }] },
  panel: { gap: spacing.md, padding: spacing.lg, borderRadius: radius.xxl, borderWidth: 2, borderColor: colors.borderSubtle, backgroundColor: colors.surface },
  panelHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  panelFlag: { fontSize: 38, lineHeight: 46 },
  gold: { color: '#B98A00', fontWeight: '900' },
  actions: { flexDirection: 'row', gap: spacing.sm },
  crewRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  bottle: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: colors.action },
  bottleText: { color: '#FFFFFF', fontWeight: '800' },
});
