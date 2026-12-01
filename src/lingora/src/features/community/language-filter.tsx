import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';

import { Flag } from '@/components/flag';
import { AppText } from '@/components/ui';
import { radius, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useLanguages, type Language } from '@/features/community/api';
import { useMyProfile } from '@/features/profile/api';
import { t } from '@/lib/i18n';

/**
 * One small button instead of a long row of 58 languages: "🌍 All languages ▾".
 * Tapping it opens a sheet with your own languages first and a search for the rest.
 * `null` means all languages.
 */
export function LanguageFilter({ value, onChange }: { value: number | null; onChange: (id: number | null) => void }) {
  const { colors, styles } = useThemedStyles(createStyles);
  const languages = useLanguages();
  const me = useMyProfile();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const mineIds = useMemo(() => new Set((me.data?.languages ?? []).map((item) => item.languageId)), [me.data]);
  const all = languages.data ?? [];
  const current = all.find((language) => language.id === value);
  const mine = all.filter((language) => mineIds.has(language.id));
  const search = query.trim().toLowerCase();
  const others = all
    .filter((language) => !mineIds.has(language.id))
    .filter((language) => !search || t(language.name).toLowerCase().includes(search) || language.name.toLowerCase().includes(search))
    .sort((a, b) => t(a.name).localeCompare(t(b.name)));

  function pick(id: number | null) {
    onChange(id);
    setOpen(false);
    setQuery('');
  }

  return (
    <>
      <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={t('Choose a language')}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        {current ? <Flag code={current.language_code} name={current.name} emoji={current.flag_emoji} size={20} /> : <AppText>🌍</AppText>}
        <AppText variant="callout" style={styles.bold} numberOfLines={1}>{current ? t(current.name) : t('All languages')}</AppText>
        <AppText variant="caption" color="textSecondary">▾</AppText>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} accessibilityLabel={t('Close')}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <AppText variant="heading">{t('Which language?')}</AppText>
            <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
              <Row label={t('All languages')} active={value === null} onPress={() => pick(null)} />
              {mine.length ? <AppText variant="label" color="primary" style={styles.group}>{t('Your languages')}</AppText> : null}
              {mine.map((language) => <LanguageRow key={language.id} language={language} active={value === language.id} onPress={() => pick(language.id)} />)}
              <AppText variant="label" color="primary" style={styles.group}>{t('More languages')}</AppText>
              <TextInput value={query} onChangeText={setQuery} placeholder={t('Search a language')} placeholderTextColor={colors.textMuted}
                style={styles.search} accessibilityLabel={t('Search a language')} autoCorrect={false} />
              {others.map((language) => <LanguageRow key={language.id} language={language} active={value === language.id} onPress={() => pick(language.id)} />)}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function LanguageRow({ language, active, onPress }: { language: Language; active: boolean; onPress: () => void }) {
  return (
    <Row label={t(language.name)} active={active} onPress={onPress}
      flag={<Flag code={language.language_code} name={language.name} emoji={language.flag_emoji} size={24} />} />
  );
}

function Row({ label, active, onPress, flag }: { label: string; active: boolean; onPress: () => void; flag?: React.ReactNode }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: active }}
      style={({ pressed }) => [styles.row, active && styles.rowActive, pressed && styles.pressed]}>
      {flag ?? <AppText style={styles.globe}>🌍</AppText>}
      <AppText variant="bodyStrong" style={styles.flex}>{label}</AppText>
      {active ? <AppText color="primary">✓</AppText> : null}
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontWeight: '700', flexShrink: 1 },
  pressed: { opacity: 0.8 },
  button: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 38, paddingHorizontal: spacing.md, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, maxWidth: 200 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end', alignItems: 'center' },
  sheet: { width: '100%', maxWidth: 560, maxHeight: '80%', gap: spacing.sm, padding: spacing.lg, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, backgroundColor: colors.background },
  list: { flexGrow: 0 },
  group: { marginTop: spacing.md, marginBottom: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, paddingHorizontal: spacing.sm, borderRadius: radius.md },
  rowActive: { backgroundColor: colors.primarySoft },
  globe: { fontSize: 20, width: 24, textAlign: 'center' },
  search: { ...typography.body, minHeight: 42, paddingHorizontal: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, marginBottom: spacing.xs },
});
