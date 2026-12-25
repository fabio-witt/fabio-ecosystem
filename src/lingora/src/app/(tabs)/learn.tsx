import { LanguagePicker } from '@/features/learn/language-picker';
import { brand } from '@/constants/brand';
import { router } from 'expo-router';
import { useRef, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { PirateSays } from '@/components/pirate';
import { AppText, Button, Screen } from '@/components/ui';
import { radius, screenPadding, spacing } from '@/constants/theme';
import { CoursePath } from '@/features/learn/course-path';
import { CourseGate } from '@/features/learn/course-gate';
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

  // Switching the course: its lessons are downloaded first.
  if (course && !active.ready) return <CourseGate ids={[course.id]}>{null}</CourseGate>;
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
        {progress.isError && (
          <AppText color="danger">{t("Saved progress could not be loaded on this device.")}</AppText>
        )}
        {/* The same grouped list as the language button at the top: world languages by speakers, then regional ones. */}
        <LanguagePicker title={false} />
        {/* Reviews come after the courses, as one small row. */}
        <View style={styles.reviewRow}>
          <Button title={t('Review mistakes')} variant="ghost" size="sm" onPress={() => router.push('/practice-review')} style={styles.flex} />
          <Button title={t("Review chat corrections")} variant="ghost" size="sm" onPress={() => router.push('/correction-review')} style={styles.flex} />
        </View>
      </ScrollView>
    </Screen>
  );
}



const styles = StyleSheet.create({
  content: { padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  reviewRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  courseRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { height: 8, marginTop: spacing.xs, borderRadius: radius.full, backgroundColor: 'rgba(127,127,127,0.18)', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.full, backgroundColor: '#F2B705' },
});
