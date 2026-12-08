import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing, FadeInDown, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming, ZoomIn,
} from 'react-native-reanimated';

import { Flag } from '@/components/flag';
import { LanguageToggle } from '@/components/language-toggle';
import { PirateSays } from '@/components/pirate';
import { AppText, Button, ErrorState, LoadingState, Screen } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useLanguages, type Language } from '@/features/community/api';
import { celebrate } from '@/features/game/celebrations';
import { useActiveCourse } from '@/features/learn/active-course';
import { cefrLevels, cefrNames, entriesForUnit, type CefrLevel } from '@/features/learn/catalog';
import { useSetDailyGoal } from '@/features/learn/progress';
import { recommendStarter } from '@/features/onboarding/recommendation';
import { skipOnboarding } from '@/features/onboarding/storage';
import { profileKeys } from '@/features/profile/api';
import { getUiLanguage, isUiLanguage, setUiLanguage, t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';
import { track } from '@/lib/insights';

type Step = 'native' | 'learning' | 'level';
/** The native language picked before the app language switched (the switch remounts this screen). */
const chosenNative: { current: Language | null } = { current: null };
const STEPS: Step[] = ['native', 'learning', 'level'];

const enter = (index = 0) => FadeInDown.delay(80 + index * 70).duration(380).easing(Easing.out(Easing.cubic)).reduceMotion(ReduceMotion.System);

export default function OnboardingScreen() {
  const { styles } = useThemedStyles(createStyles);
  const { user } = useSession();
  const client = useQueryClient();
  const languages = useLanguages();
  const setDailyGoal = useSetDailyGoal();
  const { choose } = useActiveCourse();

  // Three quick questions, then straight to the learning path.
  const [step, setStep] = useState<Step>(() => (chosenNative.current ? 'learning' : 'native'));
  const [native, setNative] = useState<Language | null>(() => chosenNative.current);
  const [learning, setLearning] = useState<Language | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const index = STEPS.indexOf(step);
  useEffect(() => { track('onboarding_started'); }, []);
  // Where do people stop? One event per step reached.
  useEffect(() => { track('onboarding_step', { step }); }, [step]);

  function skip() {
    if (user) skipOnboarding(user.id);
    router.replace('/');
  }

  async function save(chosen: CefrLevel) {
    if (!user || !native || !learning || native.id === learning.id || saving) return;
    setSaving(true);
    setError(null);
    try {
      const rows = [
        { user_id: user.id, language_id: native.id, language_type: 'native', proficiency_level: 'Native' },
        { user_id: user.id, language_id: learning.id, language_type: 'learning', proficiency_level: chosen },
      ];
      for (const row of rows) {
        const { error: insertError } = await supabase.from('user_languages').insert(row);
        // 23505: the language is already on the profile – fine.
        if (insertError && insertError.code !== '23505') throw insertError;
      }
      // One new lesson a day keeps the streak (the goal is no longer shown).
      setDailyGoal.mutate(10);
      const course = recommendStarter(learning, chosen)?.course;
      if (course) choose(course.id);
      await client.invalidateQueries({ queryKey: profileKeys.all });
      await client.invalidateQueries({ queryKey: ['partners'] });
      track('onboarding_completed', { course: course?.id ?? 'none', level: chosen });
      celebrate({ icon: '🎉', title: 'You are ready!', message: 'Your learning path is set up.' });
      // Not straight into a lesson: first the path, where the pirate shows the first island.
      router.replace(course ? '/learn' : '/');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('Your answers could not be saved.'));
      setSaving(false);
    }
  }

  if (languages.isPending) return <Screen><LoadingState /></Screen>;
  if (languages.isError) {
    return (
      <Screen>
        <ErrorState title={t("Could not load languages")} onRetry={() => languages.refetch()} />
        <Button title={t("Skip for now")} variant="ghost" onPress={skip} />
      </Screen>
    );
  }
  const list = languages.data;
  const back = index > 0 && !saving ? () => setStep(STEPS[index - 1]) : undefined;

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.top}>
        {back ? (
          <Pressable onPress={back} accessibilityRole="button" accessibilityLabel={t('Back')} hitSlop={8} style={styles.back}>
            <AppText variant="heading">‹</AppText>
          </Pressable>
        ) : <View style={styles.back} />}
        <ProgressBar value={(index + 1) / STEPS.length} />
        <Button title={t("Skip")} variant="ghost" size="sm" onPress={skip} disabled={saving} />
      </View>

      {/* key = step: every step animates in fresh. */}
      <ScrollView key={step} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {step === 'native' ? (
          <>
            <Animated.View entering={enter(0)}>
              <PirateSays guide mood="happy" message={t('Ahoy! I’m your own little pirate. Which language do you speak natively?')} />
            </Animated.View>
            {/* App language first: menus, hints and the AI partner's explanations. */}
            <Animated.View entering={enter(1)} style={styles.appLanguage}>
              <AppText variant="caption" color="textSecondary" style={styles.appLanguageLabel}>{t('App language and explanations')}</AppText>
              <LanguageToggle wide />
            </Animated.View>
            {/* Tapping a flag is the answer: no extra Continue tap needed. */}
            <LanguageTiles languages={list} selected={native} onSelect={(language) => {
              setNative(language);
              // Native Arabic, Ukrainian, Russian, Spanish or German speakers get the app in their language right away.
              // Switching the language rebuilds the screen, so the choice is kept outside it.
              const code = language.language_code?.toLowerCase();
              if (code && code !== 'en' && isUiLanguage(code) && code !== getUiLanguage()) {
                chosenNative.current = language;
                setUiLanguage(code);
                return;
              }
              if (language.id === learning?.id) setLearning(null);
              setTimeout(() => setStep('learning'), 280);
            }} />
          </>
        ) : null}

        {step === 'learning' ? (
          <>
            <Animated.View entering={enter(0)}>
              <PirateSays guide mood="happy" message={t('Great! Which language do you want to learn?')} />
            </Animated.View>
            <LanguageTiles learning languages={list.filter((language) => language.id !== native?.id && !!recommendStarter(language, 'A1'))} selected={learning}
              onSelect={(language) => { setLearning(language); setTimeout(() => setStep('level'), 280); }} />
          </>
        ) : null}

        {step === 'level' && learning ? (
          <>
            <Animated.View entering={enter(0)}>
              <PirateSays guide message={t('How well do you know {language} already?', { language: t(learning.name) })} />
            </Animated.View>
            {/* The big, obvious choice for most people: start from zero. */}
            <Animated.View entering={enter(1)}>
              <Pressable onPress={() => void save('A1')} disabled={saving} accessibilityRole="button"
                style={({ pressed }) => [styles.beginner, pressed && styles.pressed]}>
                <AppText style={styles.beginnerIcon} accessible={false}>🌱</AppText>
                <View style={styles.flex}>
                  <AppText variant="heading" color="onPrimary">{t('I don’t know any yet')}</AppText>
                  <AppText color="onPrimary">{t('I want to learn from the very beginning.')}</AppText>
                </View>
                <AppText variant="heading" color="onPrimary" accessible={false}>›</AppText>
              </Pressable>
            </Animated.View>
            <Animated.View entering={enter(2)}>
              <AppText variant="bodyStrong" color="textSecondary" align="center">{t('Or choose your level:')}</AppText>
            </Animated.View>
            <View style={styles.levelGrid}>
              {cefrLevels.map((code, position) => (
                <Animated.View key={code} entering={enter(position + 3)} style={styles.levelCell}>
                  <Pressable onPress={() => void save(code)} disabled={saving} accessibilityRole="button"
                    accessibilityLabel={`${code}, ${t(cefrNames[code])}`}
                    style={({ pressed }) => [styles.levelTile, pressed && styles.pressed]}>
                    <AppText variant="title" color="primary">{code}</AppText>
                    <AppText variant="small" color="textSecondary" align="center" numberOfLines={1}>{t(cefrNames[code])}</AppText>
                  </Pressable>
                </Animated.View>
              ))}
            </View>
            {saving ? <AppText color="textSecondary" align="center">{t('Setting up your path…')}</AppText> : null}
            {error ? <AppText color="danger">{error}</AppText> : null}
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

/** Animated progress bar for the question steps. */
function ProgressBar({ value }: { value: number }) {
  const { styles } = useThemedStyles(createStyles);
  const width = useSharedValue(0);
  useEffect(() => {
    width.value = withTiming(Math.min(1, Math.max(0.06, value)), { duration: 450, easing: Easing.out(Easing.cubic) });
  }, [value, width]);
  const fill = useAnimatedStyle(() => ({ width: `${width.value * 100}%` }));
  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}>
      <Animated.View style={[styles.trackFill, fill]} />
    </View>
  );
}

/** Flag tiles, three per row, popping in one after another. */
function LanguageTiles({ languages, selected, onSelect, learning = false }: {
  languages: Language[]; selected: Language | null; onSelect: (language: Language) => void; learning?: boolean;
}) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.tiles} accessibilityRole="radiogroup">
      {languages.map((language, position) => {
        const isSelected = selected?.id === language.id;
        const course = learning ? recommendStarter(language, 'A1')?.course : undefined;
        const lessons = course ? course.units.flatMap(entriesForUnit).length : 0;
        return (
          <Animated.View key={language.id} entering={FadeInDown.delay(Math.min(position, 14) * 35).duration(320).reduceMotion(ReduceMotion.System)} style={styles.tileCell}>
            <Pressable onPress={() => onSelect(language)} accessibilityRole="radio" accessibilityState={{ checked: isSelected }}
              accessibilityLabel={t(language.name)}
              style={({ pressed }) => [styles.tile, isSelected && styles.tileSelected, pressed && styles.pressed]}>
              {isSelected ? (
                <Animated.View entering={ZoomIn.duration(220).reduceMotion(ReduceMotion.System)} style={styles.check}>
                  <AppText style={styles.checkText}>✓</AppText>
                </Animated.View>
              ) : null}
              <Flag code={language.language_code} name={language.name} emoji={language.flag_emoji} size={36} />
              <AppText variant="callout" align="center" numberOfLines={1} style={[styles.bold, t(language.name).length > 11 && styles.longName, t(language.name).length > 14 && styles.longerName]}>
                {t(language.name)}
              </AppText>
              {learning ? (
                <AppText variant="small" color="textSecondary" align="center" numberOfLines={2}>
                  {t('{n} lessons', { n: lessons })}
                </AppText>
              ) : null}
            </Pressable>
          </Animated.View>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  appLanguage: { gap: spacing.xs },
  appLanguageLabel: { fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  flex: { flex: 1 },
  bold: { fontWeight: '800' },
  longName: { fontSize: 12 },
  longerName: { fontSize: 10.5, letterSpacing: -0.2 },
  pressed: { transform: [{ translateY: 2 }] },
  top: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingHorizontal: screenPadding, paddingVertical: spacing.sm, minHeight: 52,
  },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 12, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  trackFill: { height: '100%', borderRadius: radius.full, backgroundColor: colors.primary },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tileCell: { width: '31.5%' },
  tile: {
    alignItems: 'center', gap: 4, paddingVertical: spacing.md, paddingHorizontal: 2,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  beginner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, minHeight: 96,
    borderRadius: radius.xl, borderBottomWidth: 5, borderBottomColor: colors.actionPressed, backgroundColor: colors.primary,
  },
  beginnerIcon: { fontSize: 38, lineHeight: 46 },
  levelGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  levelCell: { width: '31.5%' },
  levelTile: {
    alignItems: 'center', gap: 2, paddingVertical: spacing.md, paddingHorizontal: 4,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.borderSubtle, backgroundColor: colors.surface,
  },
  tileSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  check: {
    position: 'absolute', top: 6, right: 6, width: 20, height: 20, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary,
  },
  checkText: { color: '#FFFFFF', fontSize: 12, lineHeight: 14, fontWeight: '900' },
  // The continue button stays visible at the bottom while the list scrolls (web).
});
