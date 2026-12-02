import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Button, Card, EmptyState, Screen, ScreenHeader } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { verbBookFor } from '@/features/learn/verbs';
import { t } from '@/lib/i18n';
import { canSpeak, speak } from '@/lib/speech';

/** One verb with every tense. */
export default function VerbScreen() {
  const { styles } = useThemedStyles(createStyles);
  const { course = '', verb = '' } = useLocalSearchParams<{ course?: string; verb?: string }>();
  const book = verbBookFor(course);
  const known = book?.verbs.some(([item]) => item === verb);
  if (!book || !known) {
    return (
      <Screen edges={['top', 'bottom', 'left', 'right']}>
        <ScreenHeader title={t('Verbs')} />
        <EmptyState title={t('Verb not found')} message={t('Go back to the verb list and pick another one.')} />
      </Screen>
    );
  }
  const tables = book.conjugate(verb);
  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={tables.infinitive} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.head}>
          <View style={styles.flex}>
            <AppText variant="title">{tables.infinitive}</AppText>
            <AppText color="textSecondary">{tables.meaning}</AppText>
          </View>
          {canSpeak(course) ? <Button title="🔊" variant="secondary" size="sm" accessibilityLabel={t('Listen')} onPress={() => speak(tables.infinitive, course)} /> : null}
        </View>
        <View style={styles.chips}>
          {tables.extra.map(([label, value]) => (
            <View key={label} style={styles.chip}>
              <AppText variant="small" color="textSecondary">{label}</AppText>
              <AppText variant="bodyStrong">{value}</AppText>
            </View>
          ))}
        </View>
        <View style={styles.grid}>
          {tables.tenses.map((tense) => (
            <Card key={tense.name} style={styles.tense}>
              <AppText variant="bodyStrong" color="primary">{tense.name}</AppText>
              {tense.hint ? <AppText variant="caption" color="textSecondary">{t(tense.hint)}</AppText> : null}
              {tense.rows.map(([person, form]) => (
                <View key={person} style={styles.row}>
                  <AppText variant="caption" color="textSecondary" style={styles.person}>{person}</AppText>
                  <AppText variant="bodyStrong" style={styles.flex}>{form}</AppText>
                </View>
              ))}
            </Card>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  content: { width: '100%', maxWidth: 960, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.md, backgroundColor: colors.surfaceMuted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tense: { flexGrow: 1, flexBasis: 280, gap: 4 },
  row: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  person: { width: 110 },
  flex: { flex: 1 },
});
