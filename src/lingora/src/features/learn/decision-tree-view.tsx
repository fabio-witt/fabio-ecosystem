import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';

import { back, isAnswer, step, trail, treeForLesson } from './decision-tree';

/**
 * After a mistake on a rule pair with a decision tree: a button that opens the
 * same "decide step by step" questions as the public grammar page, one at a time.
 */
export function DecisionTreeHelp({ lessonId }: { lessonId?: string }) {
  const { styles } = useThemedStyles(createStyles);
  const tree = treeForLesson(lessonId);
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState<string[]>(() => (tree ? [tree.start] : []));
  if (!tree) return null;

  if (!open) {
    return (
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}>
        <AppText variant="bodyStrong" color="primary">{t('🧭 Not sure? Decide step by step')}</AppText>
      </Pressable>
    );
  }

  const node = tree.nodes[path[path.length - 1]];
  const chosen = trail(tree, path);
  return (
    <View style={styles.box} accessibilityLiveRegion="polite">
      <AppText variant="small" color="primary" style={styles.label}>{t('🧭 Decision guide')}</AppText>
      {chosen.length ? <AppText variant="caption" color="textSecondary">{chosen.join(' › ')}</AppText> : null}
      {isAnswer(node) ? (
        <View style={styles.answer}>
          <AppText variant="bodyStrong">{t('Use: {answer}', { answer: node.answer })}</AppText>
          <AppText variant="callout">{node.why}</AppText>
          <AppText variant="callout" style={styles.example}>{node.ex}</AppText>
        </View>
      ) : node ? (
        <View style={styles.answer}>
          <AppText variant="bodyStrong">{node.q}</AppText>
          {node.options.map((option) => (
            <Pressable key={option.go} accessibilityRole="button" onPress={() => setPath((current) => step(tree, current, option.go))}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
              <AppText variant="callout">{option.label}</AppText>
            </Pressable>
          ))}
        </View>
      ) : null}
      <View style={styles.row}>
        {path.length > 1 ? (
          <Pressable accessibilityRole="button" onPress={() => setPath(back)} style={styles.link}>
            <AppText variant="caption" color="primary">{t('← Back')}</AppText>
          </Pressable>
        ) : null}
        {path.length > 1 ? (
          <Pressable accessibilityRole="button" onPress={() => setPath([tree.start])} style={styles.link}>
            <AppText variant="caption" color="primary">{t('↺ Start again')}</AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  toggle: { paddingVertical: spacing.xs },
  box: { gap: spacing.xs, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.surface },
  label: { fontWeight: '800' },
  answer: { gap: spacing.xs },
  example: { fontStyle: 'italic' },
  option: {
    minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    borderRadius: radius.md, borderWidth: 1, borderBottomWidth: 3, borderColor: colors.border, backgroundColor: colors.background,
  },
  row: { flexDirection: 'row', gap: spacing.md },
  link: { paddingVertical: spacing.xs },
  pressed: { transform: [{ translateY: 2 }] },
});
