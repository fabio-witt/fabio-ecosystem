import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { brand } from '@/constants/brand';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';

type CardProps = ViewProps & {
  padded?: boolean;
};

/** White rounded surface for grouped content. */
export function Card({ padded = true, style, ...props }: CardProps) {
  const { styles } = useThemedStyles(createStyles);
  return <View {...props} style={[styles.card, padded && styles.padded, style]} />;
}

type PressableCardProps = Omit<PressableProps, 'style'> & {
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Card that reacts to taps, e.g. list rows that open a detail screen. */
export function PressableCard({ padded = true, style, ...props }: PressableCardProps) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={({ pressed }) => [
        styles.card,
        padded && styles.padded,
        pressed && styles.pressed,
        style,
      ]}
    />
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    // A little depth, so cards sit on the background instead of melting into it.
    boxShadow: brand.professional ? undefined : '0 1px 2px rgba(20, 40, 60, 0.05), 0 6px 18px rgba(20, 40, 60, 0.06)',
  },
  padded: {
    padding: spacing.lg,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
});
