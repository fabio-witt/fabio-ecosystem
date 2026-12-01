import { brand } from '@/constants/brand';
import { router } from 'expo-router';
import { useRef, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Flag } from '@/components/flag';
import { PirateSays } from '@/components/pirate';
import { AppText, Button, Card, PressableCard, Screen } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { courses, entriesForUnit } from '@/features/learn/catalog';
import { CoursePath } from '@/features/learn/course-path';
import { useActiveCourse } from '@/features/learn/active-course';
import { useLearnProgress } from '@/features/learn/progress';
import { useMyProfile } from '@/features/profile/api';
import { courseForLanguage } from '@/features/learn/next-lesson';
import { useTabReselect } from '@/hooks/use-tab-reselect';
import { t } from '@/lib/i18n';
import { ReminderPrompt } from '@/features/notifications/reminder-prompt';

export default function LearnScreen() {
  const active = useActiveCourse();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useTabReselect('learn', () => {
    active.browse(true);
    scroll.current?.scrollTo({ y: 0, animated: true });
  });
  const progress = useLearnProgress();
  const profile = useMyProfile().data;
  const course = active.browsing ? undefined : active.course;

  if (course) {
    const props = {
      course,
      startingLevel: profile?.languages.find((language) => language.type === 'learning' && courseForLanguage(language.name)?.id === course.id)?.level,
      onBack: () => active.browse(true),
      scores: progress.data,
      progressUnavailable: progress.isError,
    };
    return (
      <Screen>
        <CoursePath key={course.id} {...props} />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView ref={scroll} contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.flex}>
            <AppText variant="label" color="primary">{brand.professional ? t('GrammarBay Professional') : t("GrammarFirst")}</AppText>
            <AppText variant="display" accessibilityRole="header">{t("Learn")}</AppText>
          </View>
        </View>
        <PirateSays mood="point" message={t("Pick a language and I'll guide you, step by step.")} />
        <ReminderPrompt />
        <Button title={t('Review mistakes')} variant="secondary" onPress={() => router.push('/practice-review')} />
        <Button title={t("Review chat corrections")} variant="secondary" onPress={() => router.push('/correction-review')} />
        {progress.isError && (
          <AppText color="danger">{t("Saved progress could not be loaded on this device.")}</AppText>
        )}
        {courses.map((item) => {
          const entries = item.units.flatMap(entriesForUnit);
          const completed = entries.filter(({ id }) => progress.data?.[id] !== undefined).length;
          return (
            <PressableCard key={item.id} onPress={() => active.choose(item.id)}>
              <View style={styles.courseRow}>
                <Flag code={item.id} emoji={item.flag} id={item.flagId} size={40} />
                <View style={styles.flex}>
                  <AppText variant="heading">{t(item.name)}</AppText>
                  <AppText variant="caption" color="textSecondary">
                    {t('{done} / {total} completed', { done: completed, total: entries.length })}
                  </AppText>
                  <View style={styles.bar}>
                    <View style={[styles.barFill, { width: `${entries.length ? (completed / entries.length) * 100 : 0}%` }]} />
                  </View>
                </View>
                <AppText variant="title" color="primary" accessible={false}>›</AppText>
              </View>
            </PressableCard>
          );
        })}
      </ScrollView>
    </Screen>
  );
}



const styles = StyleSheet.create({
  content: { padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  courseRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { height: 8, marginTop: spacing.xs, borderRadius: radius.full, backgroundColor: 'rgba(127,127,127,0.18)', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.full, backgroundColor: '#F2B705' },
});
