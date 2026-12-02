import { router } from 'expo-router';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Flag } from '@/components/flag';
import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { useActiveCourse } from './active-course';
import { comingSoon, courses, entriesForUnit, speakersMillions, type CourseCategory } from './catalog';
import { useLearnProgress } from './progress';

const sections: { category: CourseCategory; title: string; note: string }[] = [
  { category: 'world', title: 'World languages', note: '' },
  { category: 'regional', title: 'Regional and minority languages', note: 'Spoken in one region, often alongside a national language.' },
  { category: 'revived', title: 'Classical, revived and endangered languages', note: 'Latin, and languages that had (almost) no native speakers left and are being brought back.' },
  { category: 'dialect', title: 'Dialects and varieties', note: 'Short courses on how a language sounds in different regions.' },
];

/** All courses with flags and progress, grouped: world languages, regional, revived, dialects. */
export function LanguagePicker({ onPicked, title = true }: { onPicked?: () => void; title?: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  const progress = useLearnProgress().data;
  const { course: active, choose } = useActiveCourse();

  return (
    <View style={styles.box}>
      {title ? <AppText variant="heading" align="center">{t('Which language do you want to learn?')}</AppText> : null}
      {sections.map((section) => {
        // Most lessons first in every group; small world courses (coming soon) at the end.
        const lessonCount = (course: (typeof courses)[number]) => course.units.flatMap(entriesForUnit).length;
        const list = courses.filter((course) => (course.category ?? 'world') === section.category)
          .sort((a, b) => Number(comingSoon(a)) - Number(comingSoon(b))
            || lessonCount(b) - lessonCount(a) || (speakersMillions[b.id] ?? 0) - (speakersMillions[a.id] ?? 0));
        if (!list.length) return null;
        return (
          <View key={section.category} style={styles.section}>
            {section.category !== 'world' || title ? (
              <View style={styles.sectionHead}>
                <AppText variant="subheading" accessibilityRole="header">{t(section.title)}</AppText>
                {section.note ? <AppText variant="small" color="textSecondary">{t(section.note)}</AppText> : null}
              </View>
            ) : null}
            <View style={styles.grid} accessibilityRole="radiogroup">
              {list.map((course) => {
                const entries = course.units.flatMap(entriesForUnit);
                const done = entries.filter(({ id }) => progress?.[id] !== undefined).length;
                const selected = active?.id === course.id;
                const parent = course.parent ? courses.find((item) => item.id === course.parent) : undefined;
                const soon = comingSoon(course);
                return (
                  <Pressable
                    key={course.id}
                    accessibilityRole="radio"
                    accessibilityState={{ selected, disabled: soon }}
                    disabled={soon}
                    accessibilityLabel={`${t(course.name)}, ${t('{done}/{total} lessons', { done, total: entries.length })}`}
                    onPress={() => {
                      choose(course.id);
                      onPicked?.();
                      router.navigate('/learn');
                    }}
                    style={({ pressed }) => [styles.tile, selected && styles.tileSelected, soon && styles.tileSoon, pressed && styles.pressed]}
                  >
                    <Flag code={course.id} emoji={course.flag} id={course.flagId} size={40} />
                    <AppText variant="callout" align="center" numberOfLines={2}
                      style={[styles.name, t(course.name).length > 11 && styles.nameLong]}>{t(course.name)}</AppText>
                    <AppText variant="small" color="textSecondary" align="center" numberOfLines={1} style={styles.count}>
                      {soon ? t('Coming soon')
                        : parent ? t('part of {course}', { course: t(parent.name) })
                        : course.starter ? t('New · {total} lessons', { total: entries.length })
                          : t('{done}/{total} lessons', { done, total: entries.length })}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** The picker as a pop-up, opened from the flag in the top left corner. */
export function LanguagePickerModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('Close')}>
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <ScrollView contentContainerStyle={styles.sheetContent}>
            <LanguagePicker onPicked={onClose} />
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  box: { gap: spacing.lg },
  section: { gap: spacing.sm },
  sectionHead: { gap: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: '31.5%', alignItems: 'center', gap: 4,
    paddingVertical: spacing.md, paddingHorizontal: 2,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4,
    borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  tileSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  tileSoon: { opacity: 0.45 },
  name: { fontWeight: '800', fontSize: 14, lineHeight: 18 },
  nameLong: { fontSize: 12, letterSpacing: -0.2 },
  count: { fontSize: 11, lineHeight: 14 },
  pressed: { transform: [{ translateY: 2 }] },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-start', padding: spacing.md, paddingTop: 64 },
  sheet: {
    width: '100%', maxWidth: 560, maxHeight: '85%', alignSelf: 'center',
    borderRadius: radius.xxl, backgroundColor: colors.background, overflow: 'hidden',
  },
  sheetContent: { padding: spacing.lg },
});
