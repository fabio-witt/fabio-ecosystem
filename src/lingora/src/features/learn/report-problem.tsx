import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { radius, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

type Kind = 'answer' | 'sentence' | 'translation' | 'explanation' | 'other';
const kinds: [Kind, string][] = [
  ['answer', 'My answer is right too'],
  ['sentence', 'The sentence is wrong'],
  ['translation', 'The translation is wrong'],
  ['explanation', 'The explanation is wrong'],
  ['other', 'Something else'],
];

/** The element id lets the lesson leave Enter to this form (exercise.tsx). */
export const REPORT_ID = 'report-problem';

/**
 * Report a mistake right where it is: the exercise, the expected answer and
 * your own answer are sent along, so one tap is enough. Without an exercise
 * it is about the whole lesson.
 */
export function ReportProblem({ courseId, entryId, prompt, expected, given }: {
  courseId: string; entryId: string; prompt?: string; expected?: string; given?: string;
}) {
  const { colors, styles } = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Kind>();
  const [suggestion, setSuggestion] = useState('');
  const [native, setNative] = useState(false);
  const send = useMutation({
    mutationFn: async () => {
      if (!kind) return;
      const { error } = await supabase.from('lesson_reports').insert({
        course_id: courseId, entry_id: entryId, kind,
        prompt: prompt?.slice(0, 500), expected: expected?.slice(0, 500), given: given?.slice(0, 500),
        suggestion: suggestion.trim().slice(0, 1000), native_speaker: native,
      });
      if (!error) return;
      // Until the table exists on the server, the report goes to the feedback inbox.
      if (error.code !== 'PGRST205' && error.code !== '42P01') throw error;
      const { error: second } = await supabase.from('feedback').insert({
        context: 'Lesson content',
        message: [`[${courseId} · ${entryId}] ${kind}${native ? ' · native speaker' : ''}`, prompt, expected && `= ${expected}`, given && `Given: ${given}`, suggestion.trim()]
          .filter(Boolean).join('\n').slice(0, 2000),
      });
      if (second) throw second;
    },
  });

  if (send.isSuccess) return <AppText variant="caption" color="success" accessibilityLiveRegion="polite">{t('✓ Thank you! The mistake was reported.')}</AppText>;
  if (!open) {
    return <View nativeID={REPORT_ID} style={styles.start}><Button title={t('⚑ Report a mistake')} size="sm" variant="ghost" onPress={() => setOpen(true)} /></View>;
  }
  return (
    <View nativeID={REPORT_ID} style={styles.box}>
      <AppText variant="bodyStrong">{t('What is wrong here?')}</AppText>
      <View style={styles.chips} accessibilityRole="radiogroup">
        {kinds.filter(([id]) => id !== 'answer' || !!given).map(([id, label]) => (
          <Pressable key={id} onPress={() => setKind(id)} accessibilityRole="radio" accessibilityState={{ checked: kind === id }}
            style={[styles.chip, kind === id && styles.chipOn]}>
            <AppText variant="caption" color={kind === id ? 'primary' : 'text'}>{t(label)}</AppText>
          </Pressable>
        ))}
      </View>
      <TextInput style={styles.input} value={suggestion} onChangeText={setSuggestion} multiline maxLength={1000}
        placeholder={t('How should it be? (optional)')} placeholderTextColor={colors.textMuted}
        accessibilityLabel={t('How should it be? (optional)')} />
      <Pressable onPress={() => setNative(!native)} accessibilityRole="checkbox" accessibilityState={{ checked: native }} style={styles.check} hitSlop={6}>
        <AppText>{native ? '☑' : '☐'} {t('I speak this language as a native')}</AppText>
      </Pressable>
      {send.isError ? <AppText color="danger">{t('Sending did not work. Please try again in a moment.')}</AppText> : null}
      <View style={styles.chips}>
        <Button title={t('Send')} size="sm" disabled={!kind} loading={send.isPending} onPress={() => send.mutate()} />
        <Button title={t('Cancel')} size="sm" variant="ghost" onPress={() => setOpen(false)} />
      </View>
    </View>
  );
}

/**
 * Courses that have been in use for long and were written and revised many
 * times. All others tell learners that no native speaker has checked them.
 * Add a course here once a native speaker went through it.
 */
const establishedCourses = new Set(['de', 'en', 'es', 'fr', 'it', 'pt', 'nl', 'ru', 'gsw']);

/** An honest note above courses nobody has proofread yet. */
export function UncheckedNote({ courseId }: { courseId: string }) {
  const { styles } = useThemedStyles(createStyles);
  if (establishedCourses.has(courseId)) return null;
  return (
    <AppText variant="caption" color="textSecondary" style={styles.note}>
      {t('ℹ️ No native speaker has checked this course yet. Found a mistake? Tap “⚑ Report a mistake” in the lesson.')}
    </AppText>
  );
}

type OpenReport = {
  course_id: string; entry_id: string; prompt: string; expected: string | null; count: number; natives: number;
  kinds: Kind[]; given: string[] | null; suggestions: string[] | null;
};

/** For admins: open reports, the most trustworthy first. */
export function LessonReports() {
  const { styles } = useThemedStyles(createStyles);
  const client = useQueryClient();
  const reports = useQuery({
    queryKey: ['admin-lesson-reports'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('admin_lesson_reports');
      if (error) throw error;
      return (data ?? []) as unknown as OpenReport[];
    },
  });
  const resolve = useMutation({
    mutationFn: async (item: OpenReport) => {
      const { error } = await supabase.rpc('admin_resolve_lesson_report', { p_entry: item.entry_id, p_prompt: item.prompt });
      if (error) throw error;
    },
    onSettled: () => client.invalidateQueries({ queryKey: ['admin-lesson-reports'] }),
  });
  // The table does not exist yet: reports are in the feedback list below.
  if (reports.isError && 'code' in reports.error && reports.error.code === 'PGRST202') return null;
  return (
    <Card style={styles.list}>
      <AppText variant="heading">{t('Reported mistakes')}</AppText>
      {reports.isError ? <AppText color="danger">{reports.error.message}</AppText> : null}
      {reports.data?.length === 0 ? <AppText color="textSecondary">{t('No open reports.')}</AppText> : null}
      {reports.data?.map((item) => (
        <View key={item.entry_id + item.prompt} style={styles.item}>
          <AppText variant="caption" color="textSecondary">
            {item.entry_id} · {item.count}×{item.natives ? ` · ${t('native speakers: {n}', { n: item.natives })}` : ''} · {item.kinds.map((kind) => t(kinds.find(([id]) => id === kind)?.[1] ?? kind)).join(', ')}
          </AppText>
          {item.prompt ? <AppText variant="bodyStrong">{item.prompt}</AppText> : null}
          {item.expected ? <AppText>{t('Correct answer:')} {item.expected}</AppText> : null}
          {item.given?.length ? <AppText>{t('Your answer:')} {item.given.join(' | ')}</AppText> : null}
          {item.suggestions?.map((text) => <AppText key={text}>💬 {text}</AppText>)}
          <View style={styles.chips}>
            <Button title={t('Open lesson')} size="sm" variant="secondary" onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: item.entry_id, view: 'grammar' } })} />
            <Button title={t('Done')} size="sm" variant="ghost" disabled={resolve.isPending} onPress={() => resolve.mutate(item)} />
          </View>
        </View>
      ))}
    </Card>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  start: { alignSelf: 'flex-start' },
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, alignItems: 'center' },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border },
  chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  input: {
    ...typography.body, minHeight: 64, textAlignVertical: 'top', color: colors.text, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.sm,
  },
  check: { paddingVertical: spacing.xs },
  note: { paddingHorizontal: spacing.sm },
  list: { gap: spacing.sm },
  item: { gap: 2, paddingVertical: spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderSubtle },
});
