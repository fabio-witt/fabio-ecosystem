/**
 * GrammarBay design tokens.
 *
 * Every color, spacing value, radius and text style in the app should come
 * from here. Change a value once and the whole app follows.
 */

import { createContext, useContext, useMemo } from 'react';
import type { TextStyle } from 'react-native';

const light = {
  // GrammarBay pirate design: deep sea blue, treasure gold and parchment.
  primary: '#0F5C8A',
  primarySoft: '#E2EFF7',
  action: '#0F5C8A',
  actionPressed: '#0A4467',
  onPrimary: '#FFFFFF',

  background: '#F6F1E6',
  surface: '#FFFDF8',
  surfaceMuted: '#EEE6D6',
  text: '#1D2430',
  textSecondary: '#4F5664',
  textMuted: '#646B78',
  textInverse: '#FFFFFF',
  border: '#D8CDB8',
  borderSubtle: '#E6DDCB',

  danger: '#A8322A',
  dangerSoft: '#F8E7E4',
  success: '#14704F',
  successSoft: '#E4F2EA',
  warning: '#82550F',
  warningSoft: '#FAF0DC',
};

export type ThemeColors = typeof light;
export type ColorName = keyof ThemeColors;

const dark: ThemeColors = {
  // Night at sea: navy water, lantern gold.
  primary: '#8FD0F5',
  primarySoft: '#16324A',
  action: '#1B76AD',
  actionPressed: '#145B86',
  onPrimary: '#FFFFFF',

  background: '#0B1622',
  surface: '#122233',
  surfaceMuted: '#1A2D42',
  text: '#F1EFE8',
  textSecondary: '#C3CAD3',
  textMuted: '#A3ADBA',
  textInverse: '#FFFFFF',
  border: '#33506D',
  borderSubtle: '#22384F',

  danger: '#FFABA3',
  dangerSoft: '#3E2224',
  success: '#8AD9B7',
  successSoft: '#1E3A33',
  warning: '#F2CA82',
  warningSoft: '#392F22',
};

/**
 * GrammarBay Professional: one calm dark look, inspired by Apple's product
 * pages – black background, graphite surfaces, white text, one blue accent.
 */
const professional: ThemeColors = {
  primary: '#2997FF',
  primarySoft: '#0B2239',
  action: '#0071E3',
  actionPressed: '#0058B0',
  onPrimary: '#FFFFFF',

  background: '#000000',
  surface: '#161617',
  surfaceMuted: '#232325',
  text: '#F5F5F7',
  textSecondary: '#A1A1A6',
  textMuted: '#86868B',
  textInverse: '#FFFFFF',
  border: '#3A3A3C',
  borderSubtle: '#2A2A2C',

  danger: '#FF6961',
  dangerSoft: '#3A1D1D',
  success: '#30D158',
  successSoft: '#0F2E1A',
  warning: '#FFD60A',
  warningSoft: '#332B00',
};

export const ThemeColorsContext = createContext(light);

export function getThemeColors(isDark: boolean, professionalMode = false) {
  if (professionalMode) return professional;
  return isDark ? dark : light;
}

export function useColors() {
  return useContext(ThemeColorsContext);
}

export function useThemedStyles<T>(createStyles: (colors: ThemeColors) => T) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors, createStyles]);
  return { colors, styles };
}

/** 4-point spacing scale. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

/** Horizontal padding for full screens. */
export const screenPadding = spacing.xl;

export const radius = {
  sm: 8,
  md: 10,
  lg: 12,
  xl: 14,
  xxl: 18,
  full: 999,
} as const;

export const typography = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: -0.75 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', letterSpacing: -0.4 },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  subheading: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 21, fontWeight: '500' },
  bodyStrong: { fontSize: 15, lineHeight: 21, fontWeight: '700' },
  callout: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
  small: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    letterSpacing: 0.25,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
