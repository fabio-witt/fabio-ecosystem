import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBob, useBreathe, usePop, useTrick, useWiggle } from '@/components/motion';
import { PirateArt } from '@/components/pirate-art';
import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';
import { brand } from '@/constants/brand';
import { useMyOutfit, usePirateName } from '@/features/game/public-pirate';

export type PirateMood = 'happy' | 'cheer' | 'sad';

/**
 * The learner's own pirate, dressed in what they bought with gems. He breathes,
 * wiggles now and then, jumps when cheering and does a trick when tapped.
 */
function PirateFigure({ mood = 'happy', size = 96 }: { mood?: PirateMood; size?: number }) {
  const outfit = useMyOutfit();
  const name = usePirateName();
  const breathe = useBreathe(mood !== 'sad');
  const jump = useBob(mood === 'cheer', 8, 350);
  const wiggle = useWiggle(mood === 'happy');
  const trick = useTrick();
  // While a trick plays he smiles widely, even if he was sad before.
  const [playing, setPlaying] = useState(false);
  const shown = playing ? 'cheer' : mood;

  function poke() {
    trick.play();
    setPlaying(true);
    setTimeout(() => setPlaying(false), 900);
  }

  return (
    <Pressable
      onPress={poke}
      accessibilityRole="button"
      accessibilityLabel={t('{name}, your pirate. Tap to see a trick.', { name })}
      hitSlop={8}
    >
      <Animated.View style={[{ width: size, height: size }, jump]}>
        <Animated.View style={trick.style}>
          <Animated.View style={wiggle}>
            <Animated.View style={breathe}>
              <PirateArt outfit={outfit} mood={shown} size={size} />
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

/** Professional mode: a calm mark instead of the pirate (no outfits, no tricks). */
function CoachMark({ size = 96 }: { mood?: PirateMood; size?: number }) {
  return (
    <View accessible={false} style={{ width: size * 0.7, height: size * 0.7, borderRadius: size * 0.2, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' }}>
      <AppText style={{ fontSize: size * 0.26, lineHeight: size * 0.34, fontWeight: '600', color: '#F5F5F7' }}>Aa</AppText>
    </View>
  );
}

/** The learner's own pirate; a neutral mark in Professional mode (see constants/brand.ts). */
export function Pirate(props: { mood?: PirateMood; size?: number }) {
  return brand.gamified ? <PirateFigure {...props} /> : <CoachMark {...props} />;
}

/** The learner's pirate with a speech bubble, used for greetings and feedback. */
export function PirateSays({ message, mood = 'happy', size = 84 }: {
  message: string;
  mood?: PirateMood;
  size?: number;
}) {
  const { styles } = useThemedStyles(createStyles);
  const pop = usePop(message);
  const name = usePirateName();
  return (
    <View style={styles.row}>
      <Pirate mood={mood} size={size} />
      <Animated.View style={[styles.bubble, pop]} accessible accessibilityLabel={t('{name} says: {message}', { name, message })}>
        <View style={styles.tail} />
        <AppText variant="bodyStrong">{message}</AppText>
      </Animated.View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bubble: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
  tail: {
    position: 'absolute',
    left: -7,
    top: '50%',
    marginTop: -7,
    width: 14,
    height: 14,
    transform: [{ rotate: '45deg' }],
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
});
