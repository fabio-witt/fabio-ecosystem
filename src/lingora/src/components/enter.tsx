/**
 * Entrances and small effects for lessons: things slide, pop or flip in,
 * a right answer sparkles. Everything stays still with reduced motion.
 */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming,
} from 'react-native-reanimated';

export type EnterFrom = 'below' | 'left' | 'right' | 'pop' | 'flip';

/** Shows its children with a short entrance when it is mounted. */
export function Enter({ from = 'below', delay = 0, duration = 340, style, children }: {
  from?: EnterFrom; delay?: number; duration?: number; style?: StyleProp<ViewStyle>; children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const shown = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) { shown.value = 1; return; }
    const easing = from === 'pop' ? Easing.out(Easing.back(1.8)) : Easing.out(Easing.cubic);
    shown.value = withDelay(delay, withTiming(1, { duration, easing }));
  }, [reduced, from, delay, duration, shown]);
  const animated = useAnimatedStyle(() => {
    const rest = 1 - shown.value;
    return {
      opacity: Math.min(1, Math.max(0, shown.value * 1.4)),
      transform: [
        { translateX: from === 'left' ? -36 * rest : from === 'right' ? 36 * rest : 0 },
        { translateY: from === 'below' ? 16 * rest : 0 },
        { scale: from === 'pop' ? 0.6 + 0.4 * shown.value : 1 },
        { rotateX: from === 'flip' ? `${-85 * rest}deg` : '0deg' },
      ],
    };
  });
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** A quick jump in size each time `on` becomes true (right option, solved pair). */
export function Pulse({ on, style, children }: { on: boolean; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const reduced = useReducedMotion();
  const size = useSharedValue(1);
  useEffect(() => {
    if (!on || reduced) return;
    size.value = withSequence(
      withTiming(1.05, { duration: 130, easing: Easing.out(Easing.quad) }),
      withTiming(0.98, { duration: 110 }),
      withTiming(1, { duration: 140 }),
    );
  }, [on, reduced, size]);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: size.value }] }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

const SPARKS = ['#F2B705', '#2E9D5B', '#3FA7D6', '#FF7A00', '#F2B705', '#8338EC', '#2E9D5B', '#F2B705', '#3FA7D6', '#E3342F'];

/** A small burst of coins and stars from the middle of its parent. Never blocks taps. */
export function Sparkles({ spread = 90 }: { spread?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <View pointerEvents="none" style={styles.sparkles} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {SPARKS.map((color, index) => <Spark key={index} index={index} color={color} spread={spread} />)}
    </View>
  );
}

function Spark({ index, color, spread }: { index: number; color: string; spread: number }) {
  const way = useSharedValue(0);
  const angle = (index / SPARKS.length) * Math.PI * 2 + (index % 2 ? 0.25 : 0);
  const reach = spread * (0.65 + ((index * 37) % 40) / 100);
  useEffect(() => {
    way.value = withTiming(1, { duration: 650, easing: Easing.out(Easing.cubic) });
  }, [way]);
  const animated = useAnimatedStyle(() => ({
    opacity: way.value < 0.6 ? 1 : (1 - way.value) / 0.4,
    transform: [
      { translateX: Math.cos(angle) * reach * way.value },
      { translateY: Math.sin(angle) * reach * 0.6 * way.value + 22 * way.value * way.value },
      { rotate: `${way.value * 220}deg` },
      { scale: 1.1 - way.value * 0.5 },
    ],
  }));
  return <Animated.View style={[styles.spark, { backgroundColor: color, borderRadius: index % 3 ? 5 : 2 }, animated]} />;
}

/** A bar that grows to `share` (0 to 1) instead of jumping there. */
export function GrowBar({ share, style, duration = 500, delay = 0 }: { share: number; style?: StyleProp<ViewStyle>; duration?: number; delay?: number }) {
  const reduced = useReducedMotion();
  const width = useSharedValue(reduced ? share : 0);
  useEffect(() => {
    width.value = reduced ? share : withDelay(delay, withTiming(share, { duration, easing: duration > 1000 ? Easing.linear : Easing.out(Easing.cubic) }));
  }, [share, reduced, duration, delay, width]);
  const animated = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(1, width.value)) * 100}%` }));
  return <Animated.View style={[style, animated]} />;
}

/** Soft blinking, for the gap that waits for its word. */
export function Waiting({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const reduced = useReducedMotion();
  const glow = useSharedValue(1);
  useEffect(() => {
    if (reduced) return;
    glow.value = withRepeat(withTiming(0.45, { duration: 800, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [reduced, glow]);
  const animated = useAnimatedStyle(() => ({ opacity: glow.value }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  sparkles: { position: 'absolute', left: '50%', top: '50%', width: 0, height: 0, zIndex: 5 },
  spark: { position: 'absolute', left: -5, top: -5, width: 10, height: 10 },
});
