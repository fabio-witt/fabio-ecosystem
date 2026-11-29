import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import type { CheckResult, Hint } from './answer-check';

/** One sentence that tells the learner what exactly was off. */
export function describeHint(hint: Hint | undefined): string | undefined {
  switch (hint?.kind) {
    case 'typo': return t('Small typo – counted as right. Check the spelling below.');
    case 'accent': return t('Almost! Watch the accents and special letters.');
    case 'capital': return t('Right word – but German nouns start with a capital letter.');
    case 'missing-article': return t('The article is missing: {article}', { article: hint.article });
    case 'article': return t('Wrong article: “{given}” – it is “{expected}”.', hint);
    case 'ending': return t('Check the ending: -{expected}, not -{given}.', hint);
    case 'word': return t('“{given}” does not fit here – it is “{expected}”.', hint);
    case 'missing-word': return t('A word is missing: “{expected}”.', hint);
    case 'extra-word': return t('One word too many: “{given}”.', hint);
    case 'order': return t('All the right words – only the word order is different.');
    default: return undefined;
  }
}

/** Letters that are hard to type on many keyboards, per course. */
const specialLetters: Record<string, string[]> = {
  de: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
  gsw: ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü'],
  fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ô', 'ë', 'ï', 'œ'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  it: ['à', 'è', 'é', 'ì', 'ò', 'ù'],
  pt: ['á', 'â', 'ã', 'à', 'ç', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú'],
  pl: ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'],
  ga: ['á', 'é', 'í', 'ó', 'ú'],
  sh: ['č', 'ć', 'đ', 'š', 'ž'],
  hr: ['č', 'ć', 'đ', 'š', 'ž'],
};

export { canType } from './answer-check';

export function SpecialLetters({ courseId, onInsert }: { courseId: string; onInsert: (letter: string) => void }) {
  const { styles } = useThemedStyles(createStyles);
  const letters = specialLetters[courseId];
  if (!letters) return null;
  return (
    <View style={styles.letters}>
      {letters.map((letter) => (
        <Pressable key={letter} onPress={() => onInsert(letter)} accessibilityRole="button" accessibilityLabel={letter}
          style={({ pressed }) => [styles.letter, pressed && styles.pressed]}>
          <AppText variant="bodyStrong">{letter}</AppText>
        </Pressable>
      ))}
    </View>
  );
}

/** The coloured verdict line with the hint for a checked answer. */
export function VerdictLine({ result }: { result: CheckResult }) {
  const hint = describeHint(result.hint);
  const title = result.verdict === 'correct' ? t('Correct!') : result.verdict === 'typo' ? t('Almost perfect!') : t('Not quite.');
  return (
    <View style={{ gap: 2 }}>
      <AppText variant="bodyStrong" color={result.verdict === 'wrong' ? 'danger' : 'success'}>{title}</AppText>
      {hint ? <AppText variant="callout">{hint}</AppText> : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  letters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  letter: {
    minWidth: 40, minHeight: 40, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.sm,
    borderRadius: radius.md, borderWidth: 1, borderBottomWidth: 3, borderColor: colors.border, backgroundColor: colors.surface,
  },
  pressed: { transform: [{ translateY: 2 }] },
});
