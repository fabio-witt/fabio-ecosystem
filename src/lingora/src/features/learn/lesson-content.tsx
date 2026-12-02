import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { findLesson, type Lesson, type Reading } from '@/features/learn/catalog';
import { letterPair } from '@/features/learn/content/alphabets';
import { PatternLines } from '@/features/learn/pattern-lines';
import { t } from '@/lib/i18n';
import { canSpeak, speak, useVoicesReady } from '@/lib/speech';

/** The explanation of a lesson: rule, pattern, examples, alphabet and tables (or a reading text). */
export function LessonContent({ entry }: { entry: Lesson | Reading }) {
  const { styles } = useThemedStyles(createStyles);
  if ('text' in entry) {
    return (
      <Card style={styles.group}>
        <AppText>{entry.text.replace(/\*\*/g, '')}</AppText>
        {entry.tr && (
          <>
            <AppText variant="label" color="primary">{t("English translation")}</AppText>
            <AppText color="textSecondary">{entry.tr}</AppText>
          </>
        )}
      </Card>
    );
  }

  return (
    <>
      <Card style={styles.group}>
        <AppText variant="heading">{t("The rule")}</AppText>
        <AppText>{entry.rule}</AppText>
        {entry.structure ? <PatternLines structure={entry.structure} textStyle={{ fontWeight: '700' }} /> : null}
        {entry.tip ? <AppText color="textSecondary">{entry.tip}</AppText> : null}
      </Card>
      {entry.examples.length > 0 && (
        <Card style={styles.group}>
          <AppText variant="heading">{t("Examples")}</AppText>
          {entry.examples.map(([example, translation], index) => (
            <View key={index}>
              <AppText variant="bodyStrong">{example}</AppText>
              {translation && <AppText color="textSecondary">{translation}</AppText>}
            </View>
          ))}
        </Card>
      )}
      {entry.alphabet ? <AlphabetGrid letters={entry.alphabet} courseId={findLesson(entry.id)?.course.id ?? ''} /> : null}
      {entry.more ? <AppText>{entry.more}</AppText> : null}
      {entry.table && (
        <ScrollView horizontal>
          <View>
            {[entry.table.head, ...entry.table.rows].map((row, index) => (
              <View key={index} style={styles.row}>
                {row.map((cell, cellIndex) => (
                  <AppText key={cellIndex} style={styles.cell} variant={index === 0 ? 'bodyStrong' : 'body'}>{cell}</AppText>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </>
  );
}

/** Alphabet tiles: tap a letter to hear it and its example word. */
function AlphabetGrid({ letters, courseId }: { letters: NonNullable<Lesson['alphabet']>; courseId: string }) {
  useVoicesReady();
  const { styles } = useThemedStyles(createStyles);
  const audio = canSpeak(courseId);
  return (
    <Card style={styles.group}>
      <AppText variant="heading">{t('The alphabet')}</AppText>
      <AppText variant="caption" color="textSecondary">
        {audio ? t('Tap a letter to hear it with an example word.') : t('Read each letter with its sound and an example word.')}
      </AppText>
      <View style={styles.letters}>
        {letters.map((item) => (
          <Pressable
            key={item.letter}
            disabled={!audio}
            onPress={() => speak(`${item.letter.toLocaleUpperCase()}. ${item.example}`, courseId, undefined, 0.8)}
            accessibilityRole={audio ? 'button' : undefined}
            accessibilityLabel={`${letterPair(item.letter)}. ${item.sound}. ${item.example}${item.meaning ? `, ${item.meaning}` : ''}`}
            style={({ pressed }) => [styles.letterTile, pressed && styles.letterPressed]}
          >
            <AppText style={styles.letterText}>{letterPair(item.letter)}</AppText>
            <AppText variant="small" color="primary" align="center" style={styles.letterSound}>{item.sound}</AppText>
            <AppText variant="small" align="center" style={styles.bold} numberOfLines={2}>
              {audio ? '🔊 ' : ''}{item.example}
            </AppText>
            {item.meaning ? <AppText variant="small" color="textSecondary" align="center" numberOfLines={2}>{item.meaning}</AppText> : null}
          </Pressable>
        ))}
      </View>
    </Card>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  group: { gap: spacing.sm },
  bold: { fontWeight: '700' },
  letters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  letterTile: {
    width: '31.5%', alignItems: 'center', gap: 2, paddingVertical: spacing.sm, paddingHorizontal: 4,
    borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  letterPressed: { transform: [{ translateY: 2 }], borderColor: colors.primary },
  letterText: { fontSize: 26, lineHeight: 32, fontWeight: '900', color: colors.text },
  letterSound: { fontSize: 11, lineHeight: 14 },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: colors.border },
  cell: { width: 136, padding: spacing.sm },
});
