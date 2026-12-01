import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { AppText } from '@/components/ui';

import { countryFlags, languageAliases, languageCodeByName, languageFlags, regionFlags } from './flag-art';

/** Turns a flag emoji like 🇩🇪 into its country code, "de". */
function countryCode(emoji: string) {
  const letters = [...emoji.trim()].map((char) => char.codePointAt(0) ?? 0);
  if (letters.length !== 2 || letters.some((code) => code < 0x1f1e6 || code > 0x1f1ff)) return null;
  return letters.map((code) => String.fromCharCode(code - 0x1f1e6 + 97)).join('');
}

/** A neutral pennant for anything without artwork, so no emoji is ever shown. */
const fallbackFlag = '<svg viewBox="0 0 30 20"><path fill="#0B2B45" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="5.4" fill="none" stroke="#F2B705" stroke-width="1"/><path fill="none" stroke="#F2B705" stroke-width=".8" d="M9.6 10h10.8M15 4.6c-2.4 3-2.4 7.8 0 10.8M15 4.6c2.4 3 2.4 7.8 0 10.8"/></svg>';

function byCode(code?: string | null) {
  if (!code) return undefined;
  // "de-CH" → de; course ids like "gsw-dia" stay as they are.
  const lower = code.toLowerCase();
  if (languageFlags[lower]) return languageFlags[lower];
  const key = /^[a-z]{2,3}[-_][a-z]{2}$/.test(lower) ? lower.slice(0, lower.search(/[-_]/)) : lower;
  const alias = languageAliases[key];
  return languageFlags[key] ?? (alias ? regionFlags[alias] ?? countryFlags[alias] : undefined);
}

/**
 * The artwork for a language or course: its own language flag first (Sardinian,
 * Sami, Quechua …), then a region (flagId), then the country of the emoji.
 */
export function flagXml({ code, id, emoji, name }: { code?: string | null; id?: string; emoji?: string | null; name?: string | null }) {
  const country = emoji ? countryCode(emoji) : null;
  return byCode(code)
    ?? (id ? regionFlags[id] ?? countryFlags[id] : undefined)
    ?? byCode(name ? languageCodeByName[name] : undefined)
    ?? (country ? countryFlags[country] : undefined);
}

/**
 * A flag drawn as artwork with rounded corners. Pass the language code (or the
 * course id) so regional languages get their own flag instead of the state's.
 */
export function Flag({ emoji, id, code, name, size = 28, style }: {
  emoji?: string | null;
  /** Artwork for a region without an emoji flag (see regionFlags). */
  id?: string;
  /** Language code or course id, e.g. "sc" for Sardinian. */
  code?: string | null;
  /** English language name, for rows that have no code. */
  name?: string | null;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const xml = flagXml({ code, id, emoji, name }) ?? fallbackFlag;
  const height = Math.round(size * 0.7);
  return (
    <View
      accessible={false}
      style={[styles.frame, { width: size, height, borderRadius: Math.max(3, Math.round(size / 6)) }, style]}
    >
      <SvgXml
        xml={xml.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" ')}
        width={size}
        height={height}
      />
    </View>
  );
}

/** A flag followed by a label, for chips and one-line rows. */
export function FlagLabel({ code, name, emoji, id, label, size = 20, children }: {
  code?: string | null; name?: string | null; emoji?: string | null; id?: string; label?: string; size?: number; children?: ReactNode;
}) {
  return (
    <View style={styles.row}>
      <Flag code={code} name={name} emoji={emoji} id={id} size={size} />
      {label ? <AppText variant="callout" numberOfLines={1} style={styles.label}>{label}</AppText> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  label: { fontWeight: '700', flexShrink: 1 },
  frame: {
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
  },
});
