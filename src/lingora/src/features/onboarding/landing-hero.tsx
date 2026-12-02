import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { BrandIcon } from '@/components/brand-icon';
import { Flag } from '@/components/flag';
import { LanguageToggle } from '@/components/language-toggle';
import { Medved } from '@/components/medved';
import { useBob } from '@/components/motion';
import { brand } from '@/constants/brand';
import { courses } from '@/features/learn/catalog';
import { t } from '@/lib/i18n';

/**
 * GrammarBay's front door: the first screen everyone sees. A pirate bay full of
 * language islands, Captain Fabio, the logo and one big button to start as a
 * guest. Professional mode shows a calm dark version without the pirate world.
 */
export function LandingHero({ onGuest, onLogin, guestLoading }: {
  onGuest: () => void;
  onLogin: () => void;
  guestLoading: boolean;
}) {
  const { width } = useWindowDimensions();
  const wide = width >= 700;
  const heroHeight = wide ? 560 : 440;
  if (!brand.gamified) return <CalmHero onGuest={onGuest} onLogin={onLogin} guestLoading={guestLoading} />;

  return (
    <View>
      {/* Short enough that Quick start and Log in are visible on a phone without scrolling. */}
      <View style={[styles.hero, { height: heroHeight }]}>
        <BayScene height={heroHeight} top={wide ? 64 : 100} />
        <View style={styles.topBar}>
          {/* Log in is visible right away, as easy to find as Quick start. */}
          <Pressable onPress={onLogin} accessibilityRole="button" hitSlop={6}
            style={({ pressed }) => [styles.topLogin, pressed && styles.goldPressed]}>
            <Text style={styles.topLoginText}>{t('Log in')}</Text>
          </Pressable>
          <View style={styles.toggleWrap}><LanguageToggle /></View>
        </View>

        <View style={styles.brandBlock}>
          <View style={styles.logoRow}>
            <BrandIcon size={wide ? 84 : 68} />
            <Text style={[styles.wordmark, { fontSize: wide ? 54 : 42 }]} accessibilityRole="header">GrammarBay</Text>
          </View>
          <Text style={styles.tagline}>{t('Learn languages like a pirate.')}</Text>
          <Text style={styles.subline}>{t('Sail to {n} language islands – free, from A1 to C2.', { n: courses.length })}</Text>
        </View>

        <View style={styles.captain} pointerEvents="box-none">
          <Medved mood="cheer" size={wide ? 130 : 112} />
        </View>
      </View>

      <View style={styles.ctaWrap}>
      <View style={styles.ctaCard}>
        <Pressable onPress={onGuest} disabled={guestLoading} accessibilityRole="button"
          accessibilityLabel={t('Quick start')}
          style={({ pressed }) => [styles.goldButton, pressed && styles.goldPressed, guestLoading && styles.goldBusy]}>
          <Text style={styles.goldText}>{guestLoading ? t('Setting sail…') : `🏴‍☠️  ${t('Quick start')}`}</Text>
        </Pressable>
        <Text style={styles.ctaHint}>{t('No account needed. You can create one later and keep your progress.')}</Text>
        <Pressable onPress={onLogin} accessibilityRole="button"
          style={({ pressed }) => [styles.loginButton, pressed && styles.goldPressed]}>
          <Text style={styles.loginButtonText}>🔑  {t('Log in')}</Text>
        </Pressable>
      </View>
      </View>

      <View style={styles.features}>
        {([
          ['🏝️', t('{n} language islands', { n: courses.length }), t('World languages, regional and endangered languages, dialects.')],
          ['🎓', t('A1 to C2, completely free'), t('Short lessons, vocabulary trainer, stories and exams.')],
          ['🦜', t('Your own pirate'), t('Choose a look and dress it with hats, parrots and treasure.')],
          ['🤝', t('Real language partners'), t('Chat with people who speak the language you learn.')],
        ] as const).map(([icon, title, text]) => (
          <View key={title} style={[styles.feature, wide && styles.featureWide]}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <Text style={styles.featureTitle}>{title}</Text>
            <Text style={styles.featureText}>{text}</Text>
          </View>
        ))}
      </View>

      <FlagRiver />
    </View>
  );
}

/** Sky, sun, sea, language islands and ships – drawn in SVG, gently animated. */
/** `height` is the hero's height: the drawn bay gets an explicit width from it (Safari ignores aspectRatio on absolutely positioned views). */
/**
 * The bay below the title. `top` moves the drawing down so the horizon sits
 * under the text; the sky and sea behind it follow the same horizon.
 */
function BayScene({ height, top = 0 }: { height: number; top?: number }) {
  const sceneHeight = height - top;
  const sceneWidth = (sceneHeight * 400) / 600;
  const horizon = top + (sceneHeight * 250) / 600;
  // World languages next to small ones: German, Spanish, Sardinian, Quechua, Breton.
  const islands: { x: number; y: number; s: number; flag: string }[] = [
    { x: 70, y: 330, s: 0.95, flag: 'de' }, { x: 320, y: 318, s: 0.85, flag: 'es' },
    { x: 200, y: 282, s: 0.65, flag: 'sc' }, { x: 40, y: 268, s: 0.5, flag: 'qu' }, { x: 360, y: 262, s: 0.45, flag: 'br' },
  ];
  return (
    <View style={StyleSheet.absoluteFill} accessible={false}>
      {/* Sky and sea fill the whole width; the drawn bay keeps its proportions in the middle. */}
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#0B2B45" /><Stop offset="0.55" stopColor="#1B76AD" /><Stop offset="1" stopColor="#7CC7E8" />
          </LinearGradient>
          <LinearGradient id="seaBg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#1E88C2" /><Stop offset="1" stopColor="#0A3352" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height={horizon} fill="url(#skyBg)" />
        <Rect x="0" y={horizon} width="100" height={height - horizon} fill="url(#seaBg)" />
      </Svg>
      <View style={[styles.sceneBox, { top, width: sceneWidth, height: sceneHeight, marginLeft: -sceneWidth / 2 }]}>
      <Svg width="100%" height="100%" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#0B2B45" />
            <Stop offset="0.55" stopColor="#1B76AD" />
            <Stop offset="1" stopColor="#7CC7E8" />
          </LinearGradient>
          <LinearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#1E88C2" />
            <Stop offset="1" stopColor="#0A3352" />
          </LinearGradient>
        </Defs>

        {/* Stars fading into day */}
        {[[30, 40], [90, 22], [150, 60], [250, 30], [330, 70], [370, 20], [210, 90]].map(([x, y]) => (
          <Circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="#FFFFFF" opacity={0.6} />
        ))}
        {/* Sun setting on the horizon (y = 250), between the islands and below the text */}
        <ClipPath id="aboveHorizon"><Rect x="0" y="0" width="400" height="250" /></ClipPath>
        <G clipPath="url(#aboveHorizon)">
          <Circle cx="290" cy="252" r="36" fill="#F2C230" opacity={0.25} />
          <Circle cx="290" cy="252" r="24" fill="#F7D35E" />
        </G>
        {/* Sea */}

        <G stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth="2" fill="none" strokeLinecap="round">
          {[[20, 290], [160, 300], [260, 340], [60, 380], [330, 400], [140, 440], [40, 500], [250, 470], [350, 540], [150, 560]].map(([x, y]) => (
            <Path key={`${x}-${y}`} d={`M${x} ${y} q8 -6 16 0 q8 6 16 0`} />
          ))}
        </G>
        {/* Captain Fabio's own island in front */}
        <Ellipse cx="200" cy="572" rx="120" ry="26" fill="#0A3352" opacity={0.4} />
        <Ellipse cx="200" cy="562" rx="112" ry="26" fill="#E8D29A" />
        <Ellipse cx="200" cy="556" rx="80" ry="14" fill="#F3E2B0" />
        <G transform="translate(300 548)">
          <Rect x="-14" y="-12" width="28" height="16" rx="2" fill="#8A5A2B" stroke="#5A3A1A" strokeWidth="1.2" />
          <Path d="M-14 -12 Q0 -24 14 -12 Z" fill="#9B6A3C" stroke="#5A3A1A" strokeWidth="1.2" />
          <Rect x="-3" y="-14" width="6" height="7" rx="1" fill="#F2C230" />
          <Circle cx="-9" cy="-14" r="2.2" fill="#F2C230" /><Circle cx="8" cy="-15" r="2.2" fill="#F2C230" />
        </G>
        <G transform="translate(104 552)">
          <Path d="M0 0 q4 -26 -4 -52" stroke="#7A4A24" strokeWidth="5" fill="none" strokeLinecap="round" />
          <Path d="M-4 -52 q-20 -7 -30 6 M-4 -52 q20 -9 30 4 M-4 -52 q-5 -18 -20 -19 M-4 -52 q9 -18 24 -15"
            stroke="#2E7D32" strokeWidth="6" fill="none" strokeLinecap="round" />
        </G>
        {/* Language islands with palm trees */}
        {islands.map((island) => (
          <G key={island.flag} transform={`translate(${island.x} ${island.y}) scale(${island.s})`}>
            <Ellipse cx="0" cy="8" rx="44" ry="12" fill="#0A3352" opacity={0.35} />
            <Ellipse cx="0" cy="2" rx="40" ry="14" fill="#E8D29A" />
            <Ellipse cx="-6" cy="-2" rx="24" ry="9" fill="#4CAF50" />
            <Path d="M12 0 q3 -16 -2 -30" stroke="#7A4A24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <Path d="M10 -30 q-13 -5 -20 4 M10 -30 q13 -6 20 3 M10 -30 q-3 -12 -13 -13 M10 -30 q6 -12 16 -10"
              stroke="#2E7D32" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <Path d="M-18 -4 L-18 -32" stroke="#5B3A1E" strokeWidth="2" />
          </G>
        ))}
      </Svg>
      {/* Flags on the islands, drawn like every flag in the app */}
      {islands.map((island) => (
        <View key={island.flag} style={[styles.islandFlag, { left: `${((island.x - 18 * island.s) / 400) * 100}%`, top: `${((island.y - 40 * island.s) / 600) * 100}%` }]}>
          <Flag code={island.flag} size={Math.round(26 * island.s)} />
        </View>
      ))}
      {/* Ships spread over the whole bay – left, right, near and far – so they
          never bunch up on narrow phone screens. */}
      <Ship left="4%" top="65%" size={54} delay={0} />
      <Ship left="68%" top="58%" size={44} delay={500} flip />
      <Ship left="30%" top="49%" size={30} delay={900} />
      <Ship left="82%" top="77%" size={34} delay={1300} flip />
      </View>
      <Waves />
    </View>
  );
}

/** A pirate ship bobbing on the waves. */
function Ship({ left, top, size, delay, flip }: { left: `${number}%`; top: `${number}%`; size: number; delay: number; flip?: boolean }) {
  const bob = useBob(true, 4, 1500 + delay);
  return (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute', left, top }, bob]}>
      <Svg width={size} height={size * 0.9} viewBox="0 0 34 30" style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
        <Path d="M3 20 L31 20 L26 28 L8 28 Z" fill="#7A4A24" />
        <Rect x="16" y="2" width="2" height="18" fill="#5B3A1E" />
        <Path d="M18 3 L30 12 L18 17 Z" fill="#F4F1EA" />
        <Path d="M16 4 L6 14 L16 17 Z" fill="#EDE6D6" />
        <Path d="M18 1 L25 2.5 L18 4.5 Z" fill="#141414" />
        <Circle cx="12" cy="24" r="1.2" fill="#F2C230" /><Circle cx="18" cy="24" r="1.2" fill="#F2C230" /><Circle cx="24" cy="24" r="1.2" fill="#F2C230" />
      </Svg>
    </Animated.View>
  );
}

/** A soft wave band rolling along the bottom of the bay. */
function Waves() {
  const reduce = useReducedMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    x.value = withRepeat(withTiming(-40, { duration: 3200, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [reduce, x]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.waves, style]}>
      <Svg width="120%" height="60" viewBox="0 0 480 60" preserveAspectRatio="none">
        <Path d="M0 30 Q30 14 60 30 T120 30 T180 30 T240 30 T300 30 T360 30 T420 30 T480 30 L480 60 L0 60 Z" fill="#0A3352" opacity={0.6} />
        <Path d="M0 40 Q30 26 60 40 T120 40 T180 40 T240 40 T300 40 T360 40 T420 40 T480 40 L480 60 L0 60 Z" fill="#082A44" />
      </Svg>
    </Animated.View>
  );
}

/** All course flags in one row that slowly drifts by. */
function FlagRiver() {
  const reduce = useReducedMotion();
  const x = useSharedValue(0);
  const list = courses.filter((course) => course.flag);
  useEffect(() => {
    if (reduce) return;
    x.value = withRepeat(withTiming(-list.length * 22, { duration: list.length * 900, easing: Easing.linear }), -1, false);
  }, [reduce, x, list.length]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return (
    <View style={styles.river} accessibilityLabel={t('{n} language islands', { n: courses.length })}>
      <Text style={styles.riverTitle}>{t('Choose your island')}</Text>
      <View style={styles.riverClip}>
        <Animated.View style={[styles.riverRow, style]}>
          {[...list, ...list].map((course, index) => (
            <View key={`${course.id}-${index}`} style={styles.riverFlag}><Flag code={course.id} emoji={course.flag} id={course.flagId} size={30} /></View>
          ))}
        </Animated.View>
      </View>
    </View>
  );
}

/** Professional mode: black, one accent, no game world. */
function CalmHero({ onGuest, onLogin, guestLoading }: { onGuest: () => void; onLogin: () => void; guestLoading: boolean }) {
  return (
    <View style={styles.calm}>
      <View style={styles.topBar}>
        <Pressable onPress={onLogin} accessibilityRole="button" hitSlop={6} style={({ pressed }) => [styles.topLogin, pressed && styles.goldPressed]}>
          <Text style={styles.topLoginText}>{t('Log in')}</Text>
        </Pressable>
        <View style={styles.toggleWrap}><LanguageToggle /></View>
      </View>
      <View style={styles.calmBody}>
        <BrandIcon size={72} />
        <Text style={styles.calmTitle} accessibilityRole="header">GrammarBay</Text>
        <Text style={styles.calmPro}>PROFESSIONAL</Text>
        <Text style={styles.calmTagline}>{t('Languages for work. Focused, calm and free.')}</Text>
        <Pressable onPress={onGuest} disabled={guestLoading} accessibilityRole="button" style={({ pressed }) => [styles.calmButton, pressed && styles.goldPressed]}>
          <Text style={styles.calmButtonText}>{guestLoading ? t('Starting…') : t('Start without an account')}</Text>
        </Pressable>
        <Pressable onPress={onLogin} accessibilityRole="button" style={({ pressed }) => [styles.calmLoginButton, pressed && styles.goldPressed]}>
          <Text style={styles.calmLoginText}>{t('I already have an account – log in')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { overflow: 'hidden', backgroundColor: '#0B2B45' },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 16 },
  topLogin: { paddingHorizontal: 18, paddingVertical: 9, borderRadius: 999, backgroundColor: '#FFFFFF', borderBottomWidth: 3, borderBottomColor: '#C9D6E2' },
  topLoginText: { color: '#0F4C75', fontSize: 15, fontWeight: '900' },
  loginButton: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 15, borderRadius: 16, borderWidth: 2, borderColor: '#0F4C75', borderBottomWidth: 4, backgroundColor: '#FFFFFF' },
  loginButtonText: { color: '#0F4C75', fontSize: 17, fontWeight: '900', textAlign: 'center' },
  calmLoginButton: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 14, borderRadius: 999, borderWidth: 1.5, borderColor: '#2997FF', marginTop: 4 },
  calmLoginText: { color: '#2997FF', fontSize: 16, fontWeight: '700' },
  toggleWrap: { backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 999 },
  brandBlock: { alignItems: 'center', paddingHorizontal: 22, marginTop: 18, gap: 8 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  wordmark: { color: '#FFFFFF', fontWeight: '900', letterSpacing: -1.5, textShadowColor: 'rgba(0,0,0,0.35)', textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 8 },
  tagline: { color: '#F7D35E', fontSize: 22, fontWeight: '900', textAlign: 'center', marginTop: 4 },
  subline: { color: '#E6F2FA', fontSize: 15, fontWeight: '600', textAlign: 'center', maxWidth: 340, lineHeight: 21 },
  captain: { position: 'absolute', bottom: 22, alignSelf: 'center' },
  islandFlag: { position: 'absolute' },
  sceneBox: { position: 'absolute', top: 0, left: '50%' },
  waves: { position: 'absolute', left: 0, bottom: -4, width: '100%' },
  ctaWrap: { marginTop: -26, paddingHorizontal: 18 },
  ctaCard: {
    width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 12, borderRadius: 26, alignItems: 'center',
    backgroundColor: '#FFFFFF', borderWidth: 3, borderColor: '#E0A800',
    shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 18, shadowOffset: { width: 0, height: 8 },
  },
  goldButton: {
    alignSelf: 'stretch', alignItems: 'center', paddingVertical: 18, borderRadius: 18,
    backgroundColor: '#F2C230', borderBottomWidth: 6, borderBottomColor: '#B98A00',
  },
  goldPressed: { transform: [{ translateY: 3 }], borderBottomWidth: 3 },
  goldBusy: { opacity: 0.75 },
  goldText: { color: '#3A2500', fontSize: 20, fontWeight: '900', letterSpacing: 0.2 },
  ctaHint: { color: '#555967', fontSize: 13, textAlign: 'center' },
  features: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 18, marginTop: 22, width: '100%', maxWidth: 980, alignSelf: 'center' },
  feature: { flexBasis: '46%', flexGrow: 1, gap: 4, padding: 14, borderRadius: 18, backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#D9E8F2', borderBottomWidth: 4 },
  featureWide: { flexBasis: '22%' },
  featureIcon: { fontSize: 30 },
  featureTitle: { fontSize: 15, fontWeight: '900', color: '#0B2B45' },
  featureText: { fontSize: 13, color: '#555967', lineHeight: 18 },
  river: { marginTop: 22, gap: 10 },
  riverTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 1.4, color: '#0F4C75', textAlign: 'center', textTransform: 'uppercase' },
  riverClip: { overflow: 'hidden' },
  riverRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 10 },
  riverFlag: { padding: 6, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D9E8F2' },
  calm: { backgroundColor: '#000000', paddingBottom: 40 },
  calmBody: { alignItems: 'center', gap: 12, paddingHorizontal: 26, paddingTop: 56 },
  calmTitle: { color: '#F5F5F7', fontSize: 44, fontWeight: '800', letterSpacing: -1.5, marginTop: 8 },
  calmPro: { color: '#86868B', fontSize: 13, fontWeight: '700', letterSpacing: 3 },
  calmTagline: { color: '#D2D2D7', fontSize: 19, textAlign: 'center', marginTop: 6, marginBottom: 18 },
  calmButton: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 16, borderRadius: 999, backgroundColor: '#0071E3' },
  calmButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '600' },
});
