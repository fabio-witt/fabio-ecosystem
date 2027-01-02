import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import type { TypographyVariant } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { genderColors, germanNoun } from './de-nouns';
import { wordLists } from './word-lists';

/**
 * A vocabulary word as learners should see it: German nouns with their
 * article in its colour (der blue, die red, das green) and, if wanted, the plural.
 * Words of another script show how they sound (빵 · ppang).
 */
export function VocabWord({ courseId, word, variant = 'display', showPlural = false, align = 'center' }: {
  courseId: string;
  word: string;
  variant?: TypographyVariant;
  showPlural?: boolean;
  align?: 'center' | 'left';
}) {
  const noun = germanNoun(courseId, word);
  if (!noun) {
    const reading = wordLists(courseId).readings?.[word];
    if (!reading) return <AppText variant={variant} align={align}>{word}</AppText>;
    return (
      <View style={[styles.wrap, align === 'center' && styles.center]}>
        <AppText variant={variant} align={align}>{word}</AppText>
        <AppText variant="caption" color="textSecondary" align={align}>{reading}</AppText>
      </View>
    );
  }
  const color = genderColors[noun.gender];
  return (
    <View style={[styles.wrap, align === 'center' && styles.center]}>
      <AppText variant={variant} align={align} accessibilityLabel={`${noun.article} ${word}`}>
        <AppText variant={variant} style={{ color }}>{noun.article} </AppText>
        {word}
      </AppText>
      {showPlural ? (
        <AppText variant="caption" color="textSecondary" align={align}>
          {noun.gender === 'pl' ? t('only plural') : noun.plural ? t('Plural: die {plural}', { plural: noun.plural }) : t('no plural')}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 2 },
  center: { alignItems: 'center' },
});

/** Only the plural line of a German noun ("Plural: die Mütter"), nothing for other words. */
export function PluralNote({ courseId, word }: { courseId: string; word: string }) {
  const noun = germanNoun(courseId, word);
  if (!noun) return null;
  return (
    <AppText variant="caption" color="textSecondary" align="center">
      {noun.gender === 'pl' ? t('only plural') : noun.plural ? t('Plural: die {plural}', { plural: noun.plural }) : t('no plural')}
    </AppText>
  );
}
