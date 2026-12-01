import { StyleSheet, View, type StyleProp, type TextStyle } from 'react-native';

import { AppText } from '@/components/ui';

/**
 * Splits a lesson pattern ("Salude! · Bona die | Comente ses? – Bene.") into
 * groups (separated by "|") of items (separated by "·").
 */
export function patternGroups(structure: string): string[][] {
  return structure
    .split(/\s+\|\s+/)
    .map((group) => group.split(/\s+·\s+/).map((item) => item.trim()).filter(Boolean))
    .filter((group) => group.length > 0);
}

/** A lesson pattern with every word combination on its own line, groups slightly apart. */
export function PatternLines({ structure, textStyle }: { structure: string; textStyle?: StyleProp<TextStyle> }) {
  const groups = patternGroups(structure);
  return (
    <View style={styles.groups}>
      {groups.map((group, g) => (
        <View key={g} style={styles.group}>
          {group.map((item, i) => <AppText key={i} style={textStyle}>{item}</AppText>)}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  groups: { gap: 10 },
  group: { gap: 2 },
});
