import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Pirate } from '@/components/pirate';
import { usePop, useShake } from '@/components/motion';
import { AppText, Button, Card } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { checkAnswer, type CheckResult } from '@/features/learn/answer-check';
import { SpecialLetters, VerdictLine } from '@/features/learn/answer-feedback';
import type { Grade } from '@/features/learn/fsrs';
import { usePracticeReview } from '@/features/learn/practice-review';
import { dayKey, DEFAULT_NEW_WORDS, useGame } from '@/features/game/store';
import { t } from '@/lib/i18n';
import { canSpeak, speak, speakAutomatically, useVoicesReady } from '@/lib/speech';

import type { Topic } from './catalog';
import { genderColors, germanNoun } from './de-nouns';
import { trainerPairs } from './pairs';
import { buildRounds, retryOf, type Round } from './trainer-rounds';
import { WordPicture } from './word-picture';
import { VocabWord } from './vocab-word';

export { trainerPairs };

type Answered = { result: CheckResult; given: string };

const prompts: Record<Round['kind'], string> = {
  'choose-meaning': 'WHAT DOES THIS MEAN?',
  'choose-word': 'HOW DO YOU SAY IT?',
  'type-word': 'TYPE IT IN THE LANGUAGE YOU ARE LEARNING',
  'listen-type': 'LISTEN AND TYPE WHAT YOU HEAR',
  'listen-choose': 'LISTEN AND CHOOSE THE MEANING',
  article: 'DER, DIE OR DAS?',
};

/**
 * The vocabulary trainer. Every word gets the exercise that fits how well it is
 * known (choose → type → listen and type, plus der/die/das for German nouns).
 * Typed answers are checked kindly, with a hint about what exactly was off.
 * Missed words come back at the end of the round until they are right.
 */
export function VocabularyTrainer({ courseId, topics, onBack, mode = 'mixed', onFinish, backLabel }: {
  courseId: string; topics: Topic[]; onBack: () => void; mode?: 'mixed' | 'listen';
  /** Called once when the last question is answered. */
  onFinish?: (correct: number, total: number) => void;
  backLabel?: string;
}) {
  useVoicesReady();
  const speakable = canSpeak(courseId);
  const listen = mode === 'listen' && speakable;
  const { colors, styles } = useThemedStyles(createStyles);
  const review = usePracticeReview();
  const game = useGame();
  const pairs = useMemo(() => trainerPairs(courseId, topics), [courseId, topics]);
  const newLeft = () => {
    const limit = game.state.vocabNewLimit ?? DEFAULT_NEW_WORDS;
    const used = game.state.vocabDay?.day === dayKey() ? game.state.vocabDay.fresh : 0;
    return Math.max(0, limit - used);
  };
  const plan = (extra = 0) => buildRounds(pairs, review.words, courseId, { listen, speak: speakable, type: !!game.state.typingMode, newLeft: newLeft() + extra });
  const [rounds, setRounds] = useState<Round[]>(plan);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState<Answered | null>(null);
  const [typed, setTyped] = useState('');
  const [points, setPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [firstTry, setFirstTry] = useState(0);
  const [missed, setMissed] = useState<Round[]>([]);
  const [misses, setMisses] = useState(0);
  const rated = useRef(new Set<string>());
  const counted = useRef(false);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const shake = useShake(misses);
  const round = rounds[index];
  const pop = usePop(`${index}-${answered ? 1 : 0}`);
  const words = useMemo(() => new Set(rounds.filter((r) => !r.retry).map((r) => r.pair.key)).size, [rounds]);
  const finished = index >= rounds.length;

  // Count today's new words once the round starts.
  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    game.countNewWords(rounds.filter((r) => !r.retry && !review.words[r.pair.key]).length);
  }, [game, rounds, review.words]);

  // Listening rounds play the word straight away.
  useEffect(() => {
    if (round && (round.kind === 'listen-choose' || round.kind === 'listen-type')) speakAutomatically(round.pair.word, courseId);
  }, [round, courseId]);

  function submit(given: string) {
    if (!round || answered) return;
    const typing = round.kind === 'type-word' || round.kind === 'listen-type';
    const result = typing
      ? checkAnswer(given, round.answers, { caseMatters: courseId === 'de' })
      : { verdict: given === round.answers[0] ? 'correct' as const : 'wrong' as const, expected: round.answers[0] };
    setAnswered({ result, given });
    const right = result.verdict !== 'wrong';
    if (speakable && round.kind !== 'listen-choose') speak(round.pair.word, courseId);

    // Rate each word once per round, on the first try: right = good, typo = hard.
    if (!round.retry && !rated.current.has(round.pair.key)) {
      rated.current.add(round.pair.key);
      const grade: Grade = result.verdict === 'correct' ? 3 : result.verdict === 'typo' ? 2 : 1;
      review.rateWord(round.pair.key, grade);
      game.recordWord(right);
      if (right) setFirstTry((n) => n + 1);
    }
    if (right) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((best) => Math.max(best, nextCombo));
      setPoints((total) => total + (typing ? 15 : 10) + Math.min(combo, 5) * 2);
    } else {
      setCombo(0);
      setMisses((count) => count + 1);
      if (!round.retry) setMissed((list) => [...list, round]);
      // Missed words come back at the end of the round (once more at most twice).
      const repeats = rounds.filter((r) => r.retry && r.pair.key === round.pair.key).length;
      if (repeats < 2) setRounds((list) => [...list, retryOf(round, pairs, courseId)]);
    }
  }

  function next() {
    setAnswered(null);
    setTyped('');
    if (index + 1 >= rounds.length) onFinish?.(firstTry, words);
    setIndex((current) => current + 1);
    setTimeout(() => input.current?.focus(), 50);
  }

  function restart(extra = 0) {
    rated.current = new Set();
    counted.current = false;
    setRounds(plan(extra));
    setIndex(0);
    setAnswered(null);
    setTyped('');
    setPoints(0);
    setCombo(0);
    setBestCombo(0);
    setFirstTry(0);
    setMissed([]);
  }

  if (pairs.length < 4) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Button title={backLabel ?? t('‹ Vocabulary')} variant="ghost" onPress={onBack} style={styles.back} />
        <Card style={styles.group}>
          <AppText variant="heading">{t('Vocabulary trainer')}</AppText>
          <AppText color="textSecondary">{t('This course does not have enough translated words for the trainer yet.')}</AppText>
        </Card>
      </ScrollView>
    );
  }

  // Nothing due and today's new words are used up.
  if (rounds.length === 0) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Button title={backLabel ?? t('‹ Vocabulary')} variant="ghost" onPress={onBack} style={styles.back} />
        <Card style={styles.result}>
          <Pirate mood="cheer" size={110} />
          <AppText variant="title" align="center">{t('All done for today!')}</AppText>
          <AppText align="center" color="textSecondary">
            {t('No words are due and you have learned all {n} new words for today. Short daily rounds stick best.', { n: game.state.vocabNewLimit ?? DEFAULT_NEW_WORDS })}
          </AppText>
          <Button title={t('Learn 10 more new words anyway')} variant="secondary" fullWidth onPress={() => restart(10)} />
          <Button title={backLabel ? t('Back to the path') : t('Back to vocabulary')} variant="ghost" onPress={onBack} />
        </Card>
      </ScrollView>
    );
  }

  if (finished) {
    const great = firstTry >= words * 0.8;
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Button title={backLabel ?? t('‹ Vocabulary')} variant="ghost" onPress={onBack} style={styles.back} />
        <Animated.View style={pop}>
          <Card style={styles.result}>
            <Pirate mood={great ? 'cheer' : 'happy'} size={110} />
            <AppText variant="title" align="center">{great ? t('Fantastic!') : t('Good practice!')}</AppText>
            <View style={styles.statRow}>
              <Stat value={`${firstTry}/${words}`} label={t('right first time')} />
              <Stat value={`⚡ ${points}`} label={t('points')} />
              <Stat value={`🔥 ${bestCombo}`} label={t('best combo')} />
            </View>
            {missed.length ? (
              <View style={styles.missedList}>
                <AppText variant="bodyStrong">{t('Words to look at again')}</AppText>
                {missed.map((r) => (
                  <Pressable key={r.pair.key} onPress={() => speak(r.pair.word, courseId)} disabled={!speakable} style={styles.missedRow}
                    accessibilityRole={speakable ? 'button' : undefined}>
                    <VocabWord courseId={courseId} word={r.pair.word} variant="bodyStrong" align="left" />
                    <AppText color="textSecondary" style={styles.flex} align="right">{r.pair.meaning}</AppText>
                  </Pressable>
                ))}
              </View>
            ) : null}
            <AppText align="center" color="textSecondary">
              {t('Words you missed come back sooner. Words you knew return in a few days.')}
            </AppText>
            <Button title={t('Train again')} size="lg" fullWidth onPress={() => restart()} />
            <Button title={backLabel ? t('Back to the path') : t('Back to vocabulary')} variant="ghost" onPress={onBack} />
          </Card>
        </Animated.View>
      </ScrollView>
    );
  }

  const typing = round.kind === 'type-word' || round.kind === 'listen-type';
  const listening = round.kind === 'listen-choose' || round.kind === 'listen-type';
  const done = rounds.slice(0, index).filter((r) => !r.retry).length;
  const noun = germanNoun(courseId, round.pair.word);

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.topRow}>
        <Button title={backLabel ?? t('‹ Vocabulary')} variant="ghost" onPress={onBack} style={styles.back} />
        <AppText variant="bodyStrong">⚡ {points}</AppText>
      </View>
      <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: words, now: done }}>
        <View style={[styles.fill, { width: `${Math.max((done / words) * 100, 4)}%` }]} />
      </View>
      <View style={styles.metaRow}>
        <AppText variant="caption" color="textSecondary">
          {round.retry ? t('🔁 Once more – you missed this one') : t('Word {n} of {total}', { n: Math.min(done + 1, words), total: words })}
        </AppText>
        {combo >= 2 ? <AppText variant="caption" style={styles.combo}>{t('🔥 Combo ×{n}', { n: combo })}</AppText> : null}
      </View>

      <Animated.View style={[styles.question, pop]}>
        <AppText variant="label" color="primary">{t(prompts[round.kind])}</AppText>
        {/* A picture for concrete words – shown with the meaning, never as a give-away. */}
        {answered || !(round.kind === 'choose-meaning' || round.kind === 'listen-choose') ? (
          <WordPicture courseId={courseId} word={round.pair.word} meaning={round.pair.meaning} size={answered ? 64 : 84} />
        ) : null}
        {listening && !answered ? (
          <Pressable onPress={() => speak(round.pair.word, courseId)} accessibilityRole="button"
            accessibilityLabel={t('Play the word again')} style={({ pressed }) => [styles.bigSpeaker, pressed && styles.pressed]}>
            <AppText style={styles.bigSpeakerIcon}>🔊</AppText>
          </Pressable>
        ) : round.kind === 'choose-meaning' || round.kind === 'listen-choose' ? (
          <VocabWord courseId={courseId} word={round.pair.word} />
        ) : round.kind === 'article' ? (
          <View style={styles.center}>
            <AppText variant="display" align="center">___ {round.pair.word}</AppText>
            <AppText color="textSecondary">{round.pair.meaning}</AppText>
          </View>
        ) : (
          <AppText variant="display" align="center">{round.pair.meaning}</AppText>
        )}
        {speakable && !listening && (round.kind === 'choose-meaning' || answered) ? (
          <Button title={t('🔊 Listen')} variant="ghost" size="sm" onPress={() => speak(round.pair.word, courseId)} />
        ) : null}
      </Animated.View>

      {typing ? (
        <Animated.View style={[styles.group, shake]}>
          <TextInput
            ref={input}
            value={typed}
            onChangeText={setTyped}
            onSubmitEditing={() => (answered ? next() : typed.trim() && submit(typed))}
            editable={!answered}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
            spellCheck={false}
            autoComplete="off"
            returnKeyType="done"
            submitBehavior="submit"
            placeholder={noun ? t('With article, e.g. “der …”') : t('Type your answer')}
            placeholderTextColor={colors.textMuted}
            accessibilityLabel={t('Your answer')}
            style={[styles.input, answered && (answered.result.verdict === 'wrong' ? styles.inputWrong : styles.inputRight)]}
          />
          {!answered ? (
            <>
              <SpecialLetters courseId={courseId} onInsert={(letter) => { setTyped((v) => v + letter); input.current?.focus(); }} />
              <View style={styles.row}>
                <Button title={t('I don’t know')} variant="ghost" onPress={() => submit('')} />
                <Button title={t('Check')} style={styles.flex} disabled={!typed.trim()} onPress={() => submit(typed)} />
              </View>
            </>
          ) : null}
        </Animated.View>
      ) : (
        <Animated.View style={[round.kind === 'article' ? styles.articleRow : styles.options, shake]}>
          {round.options.map((option) => {
            const isAnswer = option === round.answers[0];
            const isPicked = option === answered?.given;
            const state = !answered ? 'idle' : isAnswer ? 'right' : isPicked ? 'wrong' : 'idle';
            const articleColor = round.kind === 'article' ? genderColors[option === 'der' ? 'm' : option === 'die' ? 'f' : 'n'] : undefined;
            return (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{ disabled: !!answered }}
                disabled={!!answered}
                onPress={() => submit(option)}
                style={({ pressed }) => [
                  styles.option,
                  round.kind === 'article' && styles.articleOption,
                  articleColor && !answered ? { borderColor: articleColor } : null,
                  state === 'right' && { backgroundColor: colors.successSoft, borderColor: colors.success },
                  state === 'wrong' && { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
                  pressed && styles.pressed,
                ]}
              >
                <AppText variant={round.kind === 'article' ? 'title' : 'bodyStrong'} align="center"
                  style={articleColor && state === 'idle' ? { color: articleColor } : undefined}
                  color={state === 'right' ? 'success' : state === 'wrong' ? 'danger' : 'text'}>
                  {state === 'right' ? '✓ ' : state === 'wrong' ? '✗ ' : ''}{option}
                </AppText>
              </Pressable>
            );
          })}
        </Animated.View>
      )}

      {answered ? (
        <Animated.View style={pop}>
          <Card style={styles.feedback}>
            <VerdictLine result={answered.result} />
            {typing && answered.result.verdict !== 'correct' && answered.given ? (
              <AppText variant="caption" color="textSecondary">{t('You wrote: {text}', { text: answered.given })}</AppText>
            ) : null}
            <View style={styles.answerBox}>
              <VocabWord courseId={courseId} word={round.pair.word} variant="title" showPlural={!!noun} />
              <AppText align="center" color="textSecondary">{round.pair.meaning}</AppText>
            </View>
            <Button title={index + 1 === rounds.length ? t('See results') : t('Next →')} size="lg" fullWidth onPress={next} />
          </Card>
        </Animated.View>
      ) : null}
    </ScrollView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.stat}>
      <AppText variant="heading">{value}</AppText>
      <AppText variant="small" color="textSecondary" align="center">{label}</AppText>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  back: { alignSelf: 'flex-start', marginLeft: -spacing.md },
  group: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  flex: { flex: 1 },
  center: { alignItems: 'center', gap: spacing.xs },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  track: { height: 12, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full, backgroundColor: '#F2B705' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  combo: { color: '#E76F51', fontWeight: '800' },
  question: { alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.lg },
  bigSpeaker: {
    width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.primarySoft, borderBottomWidth: 5, borderBottomColor: colors.border,
  },
  bigSpeakerIcon: { fontSize: 56, lineHeight: 64 },
  input: {
    minHeight: 56, paddingHorizontal: spacing.lg, borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4,
    borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, fontSize: 20, fontWeight: '600',
  },
  inputRight: { borderColor: colors.success, backgroundColor: colors.successSoft },
  inputWrong: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  options: { gap: spacing.sm },
  articleRow: { flexDirection: 'row', gap: spacing.sm },
  option: {
    minHeight: 54, justifyContent: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
    borderRadius: radius.xl, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.border, backgroundColor: colors.surface,
  },
  articleOption: { flex: 1, minHeight: 72 },
  pressed: { transform: [{ translateY: 2 }] },
  feedback: { gap: spacing.sm },
  answerBox: { alignItems: 'center', gap: 2, paddingVertical: spacing.sm },
  result: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl },
  statRow: { flexDirection: 'row', gap: spacing.sm, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  missedList: { alignSelf: 'stretch', gap: spacing.xs },
  missedRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderSubtle,
  },
});
