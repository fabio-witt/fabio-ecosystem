import { useEffect, useState } from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { AppText } from '@/components/ui';

/**
 * The ↻ refresh arrow. It spins while loading – at least one full turn, so a
 * quick reload is still visible.
 */
export function RefreshButton({ onPress, loading, label, style, color = 'primary' }: {
  onPress: () => unknown;
  loading: boolean;
  label: string;
  style?: StyleProp<ViewStyle>;
  color?: 'primary' | 'textSecondary';
}) {
  const turn = useSharedValue(0);
  const [minimum, setMinimum] = useState(false);
  const spinning = loading || minimum;

  useEffect(() => {
    if (spinning) {
      turn.value = 0;
      turn.value = withRepeat(withTiming(360, { duration: 700, easing: Easing.linear }), -1, false);
    } else {
      cancelAnimation(turn);
      turn.value = withTiming(0, { duration: 0 });
    }
  }, [spinning, turn]);

  const animated = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));

  function press() {
    setMinimum(true);
    setTimeout(() => setMinimum(false), 700);
    void onPress();
  }

  return (
    <Pressable style={style} onPress={press} disabled={spinning} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ busy: spinning }} hitSlop={8}>
      <Animated.View style={animated}>
        <AppText variant="title" color={color}>↻</AppText>
      </Animated.View>
    </Pressable>
  );
}
