import { setQuiet, useQuiet } from '@/lib/quiet-mode';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Pirate } from '@/components/pirate';
import { brand } from '@/constants/brand';
import { Enter, GrowBar, Pulse, Sparkles } from '@/components/enter';
import { useBob, usePop, useShake, useTrick } from '@/components/motion';

import { AppText, Button } from '@/components/ui';
import { radius, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';

import { normalizeAnswer, shuffled, type Exercise } from './catalog';
import { HINT_PRICE, useGame } from '@/features/game/store';
import { feedback } from '@/lib/feedback';
import { canSpeak, speak, speakAutomatically } from '@/lib/speech';

import { checkAnswer as checkTyped, type Hint } from './answer-check';
import { canType, describeHint } from './answer-feedback';
import { PronunciationCheck } from './pronunciation';
import { REPORT_ID, ReportProblem } from './report-problem';
import { GapPrompt } from './rule-play';
import { gapParts } from './rule-words';
import { DecisionTreeHelp } from './decision-tree-view';
import { t } from '@/lib/i18n';
import { wordRow } from '@/lib/word-row';

export type ScoredExercise = Exclude<Exercise, { type: 'writing' }>;

/** Letters that are hard to type on a normal keyboard, per course. */
const ACCENTS: Record<string, string[]> = {
  de: ['ä', 'ö', 'ü', 'ß'], gsw: ['ä', 'ö', 'ü'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', 'ù', 'œ'],
  it: ['à', 'è', 'é', 'ì', 'ò', 'ù'],
  pt: ['ã', 'õ', 'á', 'é', 'í', 'ó', 'ú', 'â', 'ê', 'ô', 'ç'],
  nl: ['é', 'ë', 'ï', 'ö'],
  no: ['æ', 'ø', 'å'],
  pl: ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'],
  ga: ['á', 'é', 'í', 'ó', 'ú'],
  sh: ['č', 'ć', 'š', 'ž', 'đ'],
};

const CHEERS = ['Nice one!', 'Exactly!', 'You nailed it!', 'Spot on!', 'Keep going!'];
const COMFORT = ['Look at the pattern once more.', 'Mistakes help you learn.', 'Next time you have it!'];

const FIXED_PROMPTS = new Set(['Match each sentence with its meaning.', 'Match each word with its meaning.', 'Listen and choose the meaning.', 'Listen and write what you hear.']);
const FIXED_OPTIONS = new Set(['✓ Right', '✗ Wrong']);

/** Prompts made by the app are translated; prompts from the course content stay as written. */
/** Milliseconds since the question appeared (only called from tap handlers). */
const elapsedSince = (start: number) => Date.now() - start;

export function promptText(prompt: string) {
  if (FIXED_PROMPTS.has(prompt)) return t(prompt);
  if (prompt.startsWith('Translate: ')) return `${t('Translate:')} ${prompt.slice('Translate: '.length)}`;
  if (prompt.startsWith('Right or wrong? ')) return `${t('Right or wrong?')} ${prompt.slice('Right or wrong? '.length)}`;
  // Generated review questions ("What does "Hund" mean?").
  const meaning = /^What does ["“]([^"”]+)["”] mean\?$/.exec(prompt);
  if (meaning) return t('What does “{word}” mean?', { word: meaning[1] });
  // Letters of the alphabet page.
  const sound = /^How does “([^”]+)” sound\?$/.exec(prompt);
  if (sound) return t('How does “{letter}” sound?', { letter: sound[1] });
  const name = /^What is the letter “([^”]+)” called\?$/.exec(prompt);
  if (name) return t('What is the letter “{letter}” called?', { letter: name[1] });
  return prompt;
}

function optionText(option: string) {
  return FIXED_OPTIONS.has(option) ? t(option) : option;
}

/** Hints worth showing after a wrong choice (a different word altogether says nothing new). */
const CHOICE_HINTS = new Set<Hint['kind']>(['ending', 'article', 'missing-article', 'accent', 'missing-word', 'extra-word', 'order']);

export function expectedAnswer(exercise: ScoredExercise): string {
  switch (exercise.type) {
    case 'choice': return exercise.options[exercise.answer];
    case 'build': return exercise.answer;
    case 'type': return exercise.accept.join(' / ');
    case 'match': return exercise.pairs.map(([left, right]) => left + ' → ' + right).join(' · ');
  }
}

/** How long a right answer stays on screen before the next question. */
const AUTO_NEXT_MS = 1300;

export function ExerciseView({
  exercise,
  onContinue,
  onChecked,
  isLast,
  courseId,
  hard = false,
  onHint,
  rule,
  combo = 0,
  produce = false,
  from,
  judge = false,
  lessonId,
}: {
  /** Lesson this question belongs to: after a mistake its decision tree (if any) is offered. */
  lessonId?: string;
  /** Type the answer of this gap question (the end of a lesson is about producing, not picking). */
  produce?: boolean;
  /** Title of the earlier lesson this review question comes from. */
  from?: string;
  /** A "right or wrong?" question: its sentence is shown large. */
  judge?: boolean;
  /** The rule's pattern, shown again after a mistake. */
  rule?: string;
  /** Current combo, so right answers sound brighter the longer the run. */
  combo?: number;
  exercise: ScoredExercise;
  /** Hard mode: type the answer of a choice question instead of picking it. */
  hard?: boolean;
  /** Pays for a hint; returns false when the learner cannot afford it. */
  onHint?: () => boolean;
  /** `given` is the learner's answer as text, for the lesson summary. */
  onContinue: (correct: boolean, given: string) => void;
  /** Called the moment an answer is checked (for combos and the speed bonus). */
  onChecked?: (correct: boolean, milliseconds: number) => void;
  isLast: boolean;
  /** Course of the lesson, for read-aloud, pronunciation check and saving sentences. */
  courseId?: string;
}) {
  const { colors, styles } = useThemedStyles(createStyles);
  const [result, setResult] = useState<boolean | null>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [tokens] = useState(() => exercise.type === 'build'
    ? shuffled([...exercise.answer.split(/\s+/), ...exercise.extra])
    : []);
  const [order, setOrder] = useState<number[]>([]);
  const [rightOrder] = useState(() => exercise.type === 'match'
    ? shuffled(exercise.pairs.map((_, index) => index))
    : []);
  // Shown in random order so the right answer is not always in the same place.
  const [optionOrder] = useState(() => exercise.type === 'choice'
    ? shuffled(exercise.options.map((_, index) => index))
    : []);
  const [activeLeft, setActiveLeft] = useState<number | null>(null);
  const [activeRight, setActiveRight] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  // Wrong pairs of a matching exercise, and the one that is shown in red right now.
  const [slips, setSlips] = useState<[number, number][]>([]);
  const [wrongPair, setWrongPair] = useState<[number, number] | null>(null);
  const locked = result !== null;

  const [misses, setMisses] = useState(0);
  const shake = useShake(misses);
  const pop = usePop(result);
  const [shownAt] = useState(() => Date.now());
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [hint, setHint] = useState('');
  const [typo, setTypo] = useState<string | null>(null);
  const [mistake, setMistake] = useState<string | undefined>();
  const trick = useTrick();
  const gap = exercise.type === 'choice' && !exercise.audio ? gapParts(promptText(exercise.prompt)) : null;
  const bob = useBob(!!exercise.picture, 6, 1400);
  const choiceAnswer = exercise.type === 'choice' ? exercise.options[exercise.answer] : '';
  // Typing only when the learner switched on hard mode: on phones the keyboard breaks the flow.
  const typing = hard && exercise.type === 'choice' && !exercise.audio && choiceAnswer.length <= 40 && canType(choiceAnswer);
  const typingAccept = exercise.type === 'choice' ? exercise.accept ?? [choiceAnswer] : [];
  const typeable = typing || exercise.type === 'type';
  const accents = courseId ? ACCENTS[courseId] ?? [] : [];
  const quiet = useQuiet();
  // On tablets and computers short answers sit two per row, so less scrolling.
  const { width } = useWindowDimensions();
  const paired = width >= 700 && exercise.type === 'choice' && exercise.options.length >= 4
    && exercise.options.every((option) => option.length <= 28);
  const audible = !quiet && !!exercise.audio && !!courseId && canSpeak(courseId);

  // Listening exercise: play the sentence as soon as it appears.
  useEffect(() => {
    if (!exercise.audio || !courseId || !canSpeak(courseId)) return;
    const timer = setTimeout(() => speakAutomatically(exercise.audio!, courseId), 350);
    return () => clearTimeout(timer);
  }, [exercise.audio, courseId]);

  function isCorrect(choice: number | null, order: number[]) {
    switch (exercise.type) {
      case 'choice':
        if (typing) return typedMatches(typingAccept);
        return choice === exercise.answer;
      case 'build':
        return normalizeAnswer(order.map((index) => tokens[index]).join(' ')) === normalizeAnswer(exercise.answer);
      case 'type':
        return typedMatches(exercise.accept);
      case 'match':
        // Every pair is checked as soon as it is made; one slip is forgiven.
        return slips.length <= 1;
    }
  }

  function givenAnswer() {
    switch (exercise.type) {
      case 'choice':
        if (typing) return typed.trim();
        return choice === null ? '' : exercise.options[choice];
      case 'build':
        return order.map((index) => tokens[index]).join(' ');
      case 'type':
        return typed.trim();
      case 'match':
        // The pairs that went wrong say more than the solved exercise.
        return (slips.length > 1 ? slips : Object.entries(matches).map(([left, right]) => [Number(left), right]))
          .map(([left, right]) => `${exercise.pairs[left][0]} → ${exercise.pairs[right][1]}`).join(' · ');
    }
  }

  /**
   * Kind checking: small typos count (with a spelling note); a wrong ending,
   * article or word order does not, and the learner hears what exactly was off.
   */
  function typedMatches(accept: string[]) {
    const checked = checkTyped(typed, accept, { caseMatters: courseId === 'de' && /^[A-ZÄÖÜ]/.test(accept[0] ?? '') });
    if (checked.verdict === 'typo') setTypo(checked.expected);
    if (checked.verdict === 'wrong') setMistake(describeHint(checked.hint));
    return checked.verdict !== 'wrong';
  }

  /**
   * No extra "Check answer" tap: picking an answer (or placing the last word or
   * pair) checks it right away. Only typed answers keep their check button.
   */
  function checkAnswer(state: { choice?: number | null; order?: number[] } = {}) {
    const chosen = state.choice !== undefined ? state.choice : choice;
    const correct = isCorrect(chosen, state.order ?? order);
    // A wrong choice that is close to the answer: say what differs (ending, article, …).
    if (!correct && exercise.type === 'choice' && !typing && chosen !== null && !judge) {
      const checked = checkTyped(exercise.options[chosen], [exercise.options[exercise.answer]]);
      if (checked.hint && CHOICE_HINTS.has(checked.hint.kind)) setMistake(describeHint(checked.hint));
    }
    if (!correct) setMisses((count) => count + 1);
    else trick.play(combo >= 4 ? 'dance' : combo >= 2 ? 'spin' : 'hop');
    setResult(correct);
    feedback(correct ? 'ok' : 'bad', correct ? combo : 0);
    onChecked?.(correct, elapsedSince(shownAt));
    // A missed listening question is played again, slowly.
    if (!correct && exercise.audio && courseId && canSpeak(courseId)) setTimeout(() => speak(exercise.audio!, courseId, undefined, 0.6), 700);
  }

  function pick(index: number) {
    if (result !== null) return;
    setChoice(index);
    checkAnswer({ choice: index });
  }

  function place(index: number) {
    if (result !== null || order.includes(index)) return;
    feedback('tap');
    const next = [...order, index];
    setOrder(next);
    if (exercise.type === 'build' && next.length >= exercise.answer.split(/\s+/).filter(Boolean).length) checkAnswer({ order: next });
  }

  /** Start on either side: the second tap makes the pair, which is checked at once. */
  function tapPair(side: 'left' | 'right', index: number) {
    if (locked || exercise.type !== 'match') return;
    const left = side === 'left' ? index : activeLeft;
    const right = side === 'right' ? index : activeRight;
    if (left === null || right === null) {
      feedback('tap');
      if (side === 'left') setActiveLeft(activeLeft === index ? null : index);
      else setActiveRight(activeRight === index ? null : index);
      return;
    }
    setActiveLeft(null);
    setActiveRight(null);
    // Compared as text, so two identical words on either side are interchangeable.
    const [word, meaning] = [exercise.pairs[left][0], exercise.pairs[right][1]];
    if (!exercise.pairs.some((pair) => pair[0] === word && pair[1] === meaning)) {
      setSlips([...slips, [left, right]]);
      setWrongPair([left, right]);
      feedback('bad');
      setTimeout(() => setWrongPair(null), 700);
      return;
    }
    const next = { ...matches, [left]: right };
    setMatches(next);
    setWrongPair(null);
    if (Object.keys(next).length === exercise.pairs.length) checkAnswer();
    else feedback('star');
  }

  const ready = typing ? typed.trim().length > 0
    : exercise.type === 'choice' ? choice !== null
    : exercise.type === 'build' ? order.length > 0
    : exercise.type === 'type' ? typed.trim().length > 0
    : Object.keys(matches).length === exercise.pairs.length;

  /** 💡 50:50 for choices, the next word for sentence building, the first letters when typing. */
  function takeHint() {
    if (locked || !onHint) return;
    if (exercise.type === 'build') {
      const words = exercise.answer.split(/\s+/);
      let prefix = 0;
      while (prefix < order.length && tokens[order[prefix]] === words[prefix]) prefix++;
      if (prefix >= words.length) return;
      const kept = order.slice(0, prefix);
      const nextIndex = tokens.findIndex((word, index) => word === words[prefix] && !kept.includes(index));
      if (nextIndex < 0 || !onHint()) return;
      const next = [...kept, nextIndex];
      setOrder(next);
      if (next.length >= words.filter(Boolean).length) { feedback('unlock'); checkAnswer({ order: next }); return; }
    } else if (typing) {
      const target = typingAccept[0];
      const length = Math.min(target.length, Math.max(hint.length + 2, Math.ceil(target.length / 3)));
      if (length <= hint.length || !onHint()) return;
      setHint(target.slice(0, length));
      setTyped(target.slice(0, length));
    } else if (exercise.type === 'choice') {
      const wrong = exercise.options.map((_, index) => index).filter((index) => index !== exercise.answer && !hidden.has(index));
      const remove = Math.max(1, Math.floor(exercise.options.length / 2) - hidden.size);
      if (wrong.length <= 1 || !onHint()) return;
      const next = new Set(hidden);
      for (const index of wrong.sort((a, b) => (a * 7 + exercise.prompt.length) % 5 - (b * 7 + exercise.prompt.length) % 5).slice(0, remove)) next.add(index);
      if (choice !== null && next.has(choice)) setChoice(null);
      setHidden(next);
    } else return;
    feedback('unlock');
  }
  const hintAvailable = !locked && !!onHint && (exercise.type === 'build'
    || (typing && hint.length < typingAccept[0].length - 1)
    || (exercise.type === 'choice' && !typing && hidden.size === 0 && exercise.options.length >= 3));

  // Each question moves on only once, whether by tap, Enter or the timer below.
  const continued = useRef(false);
  const proceed = (correct: boolean) => {
    if (continued.current) return;
    continued.current = true;
    onContinue(correct, givenAnswer());
  };
  // A right answer moves on by itself after a short cheer (a little longer with
  // a spelling note); only a wrong one shows the correction and waits for
  // "Understood, continue" so there is time to read why.
  const autoNext = result === true;
  useEffect(() => {
    if (!autoNext) return;
    const timer = setTimeout(() => proceed(true), typo ? AUTO_NEXT_MS * 2 : AUTO_NEXT_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoNext]);

  // Keyboard on computers: 1–9 picks an answer, Enter checks and goes on.
  const keys = useRef({ ready, locked, result, checkAnswer, pick, typingMode: typing, hint: () => { if (hintAvailable) takeHint(); }, visible: optionOrder.filter((index) => !hidden.has(index)), next: () => proceed(!!result) });
  useEffect(() => {
    keys.current = { ready, locked, result, checkAnswer, pick, typingMode: typing, hint: () => { if (hintAvailable) takeHint(); }, visible: optionOrder.filter((index) => !hidden.has(index)), next: () => proceed(!!result) };
  });
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      const typing = !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
      const k = keys.current;
      if (!typing && !k.locked && (event.key === 'h' || event.key === 'H')) { event.preventDefault(); k.hint(); return; }
      if (!typing && (event.key === 'r' || event.key === 'R') && exercise.audio && courseId) { event.preventDefault(); speak(exercise.audio, courseId); return; }
      if (event.key === 'Enter') {
        if (target?.tagName === 'TEXTAREA' || target?.closest?.(`#${REPORT_ID}`)) return;
        if (k.result !== null) { event.preventDefault(); k.next(); }
        else if (k.ready) { event.preventDefault(); k.checkAnswer(); }
        return;
      }
      if (typing || k.locked || exercise.type !== 'choice' || k.typingMode) return;
      const n = Number(event.key);
      if (n >= 1 && n <= k.visible.length) { event.preventDefault(); k.pick(k.visible[n - 1]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exercise.type, exercise.audio, courseId, optionOrder]);

  return (
    <Enter from="right" duration={280} style={styles.content}>
      {from ? <AppText variant="label" color="primary">{t('🔁 REVIEW · {lesson}', { lesson: from })}</AppText> : null}
      {produce && typing ? <AppText variant="label" color="primary">{t('✍️ NOW YOU: TYPE THE MISSING WORD')}</AppText> : null}
      {judge ? (
        <>
          <AppText variant="heading">{t('Right or wrong?')}</AppText>
          <View style={styles.judgeBox}>
            <AppText variant="title" align="center">{exercise.prompt.slice('Right or wrong? '.length)}</AppText>
          </View>
        </>
      ) : brand.gamified ? (
        // The pirate thinks along while you answer, then reacts.
        <View style={styles.askRow}>
          <Animated.View style={trick.style}>
            <Pirate mood={result === null ? (combo >= 3 ? 'wow' : 'think') : result ? 'cheer' : 'sad'} size={54} />
          </Animated.View>
          {gap ? <GapPrompt parts={gap} filled={locked ? typing ? typingAccept[0] : choiceAnswer : null} right={!!result} />
            : <AppText variant="heading" style={styles.flex}>{promptText(exercise.prompt)}</AppText>}
        </View>
      ) : gap ? <GapPrompt parts={gap} filled={locked ? typing ? typingAccept[0] : choiceAnswer : null} right={!!result} />
        : <AppText variant="heading">{promptText(exercise.prompt)}</AppText>}
      {exercise.picture ? (
        <Animated.View style={[styles.picture, bob]} accessible accessibilityRole="image" accessibilityLabel={t('Picture')}>
          <AppText style={styles.pictureEmoji}>{exercise.picture}</AppText>
        </Animated.View>
      ) : null}
      {exercise.audio ? (
        audible ? (
          <View style={styles.listenRow}>
            <Button title="🔊" size="lg" accessibilityLabel={t('Play again')} onPress={() => speak(exercise.audio!, courseId!)} style={styles.listenButton} />
            <Button title="🐢" size="lg" variant="secondary" accessibilityLabel={t('Play slowly')} onPress={() => speak(exercise.audio!, courseId!, undefined, 0.6)} style={styles.listenButton} />
            {locked ? <AppText variant="bodyStrong" style={styles.flex}>{exercise.audio}</AppText> : null}
          </View>
        ) : <AppText variant="title">{exercise.audio}</AppText>
      ) : null}
      {/* On the train or in the office: read instead of listen. */}
      {exercise.audio && courseId ? (
        <AppText variant="caption" color="primary" accessibilityRole="button" onPress={() => setQuiet(!quiet)}>
          {quiet ? t('🔊 Sound on again') : t('🔇 Can’t listen right now – show the text')}
        </AppText>
      ) : null}
      <Animated.View style={[styles.content, shake]}>
      {typing ? (
        <TextInput
          accessibilityLabel={t("Your answer")}
          placeholder={produce && !hard ? t('Type the missing word') : t('⌨️ Hard mode: type the answer')}
          placeholderTextColor={colors.textSecondary}
          value={typed}
          onChangeText={setTyped}
          editable={!locked}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => { if (result !== null) proceed(!!result); else if (ready) checkAnswer(); }}
          style={[styles.input, locked && { borderColor: result ? colors.success : colors.danger, borderWidth: 2 }]}
        />
      ) : null}
      {typeable && !locked && accents.length ? (
        <View style={styles.accents} accessibilityLabel={t('Special characters')}>
          {accents.map((char) => (
            <Pressable key={char} onPress={() => { feedback('tap'); setTyped((value) => value + char); }} style={styles.accent} accessibilityRole="button">
              <AppText variant="bodyStrong">{char}</AppText>
            </Pressable>
          ))}
        </View>
      ) : null}
      {exercise.type === 'choice' && !typing ? <View style={paired ? styles.optionGrid : styles.optionList}>
      {optionOrder.filter((index) => !hidden.has(index)).map((index, position) => {
        const right = locked && index === exercise.answer;
        const wrong = locked && index === choice && !result;
        return (
          <Enter key={index} delay={position * 60} style={paired && styles.optionHalf}>
          <Pulse on={right}>
          <Button title={(right ? '✓  ' : wrong ? '✗  ' : Platform.OS === 'web' ? `${position + 1}  ` : '') + optionText(exercise.options[index])}
            variant={wrong ? 'danger' : index === choice ? 'primary' : 'secondary'}
            accessibilityState={{ selected: index === choice, disabled: locked }}
            disabled={locked} onPress={() => pick(index)} style={[styles.option, right && styles.optionRight]} />
          </Pulse>
          {right && result ? <Sparkles /> : null}
          </Enter>
        );
      })}
      </View> : null}
      {exercise.type === 'type' && (
        <TextInput
          accessibilityLabel={t("Your answer")}
          placeholder={t("Type your answer")}
          placeholderTextColor={colors.textSecondary}
          value={typed}
          onChangeText={setTyped}
          editable={!locked}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={() => { if (result === null && ready) checkAnswer(); }}
          style={styles.input}
        />
      )}
      {exercise.type === 'build' && (
        <>
          <AppText color="textSecondary">{t("Tap the words in order. Tap a selected word to remove it.")}</AppText>
          <View style={[styles.answer, wordRow(exercise.answer), result === true && styles.answerRight, result === false && styles.answerWrong]}>
            {order.map((index, position) => (
              <Enter key={index} from="pop" duration={220}>
                {/* Once checked: words in the wrong place turn red, the others stay blue. */}
                <Button title={tokens[index]} size="sm" disabled={locked} style={locked && styles.placed}
                  variant={result === false && normalizeAnswer(tokens[index]) !== normalizeAnswer(exercise.answer.split(/\s+/)[position] ?? '') ? 'danger' : 'primary'}
                  onPress={() => { feedback('tap'); setOrder((current) => current.filter((item) => item !== index)); }} />
              </Enter>
            ))}
          </View>
          <View style={[styles.wrap, wordRow(exercise.answer)]}>
            {tokens.map((word, index) => (
              <Enter key={index} from="pop" delay={index * 45}>
                <Button title={word} variant="secondary" size="sm"
                  disabled={locked || order.includes(index)} style={order.includes(index) && styles.taken}
                  onPress={() => place(index)} />
              </Enter>
            ))}
          </View>
        </>
      )}
      {exercise.type === 'match' && (
        <>
          <AppText color="textSecondary">{t('Tap two that belong together.')}</AppText>
          <View style={styles.columns}>
            {(['left', 'right'] as const).map((side) => (
              <View key={side} style={styles.column}>
                {(side === 'left' ? exercise.pairs.map((_, index) => index) : rightOrder).map((index, position) => {
                  const done = side === 'left' ? matches[index] !== undefined : Object.values(matches).includes(index);
                  const active = (side === 'left' ? activeLeft : activeRight) === index;
                  const wrong = wrongPair?.[side === 'left' ? 0 : 1] === index;
                  return (
                    <Enter key={index} from={side} delay={position * 60}>
                    <Pulse on={done}>
                    <Button title={(done ? '✓ ' : '') + exercise.pairs[index][side === 'left' ? 0 : 1]}
                      variant={wrong ? 'danger' : active ? 'primary' : 'secondary'} disabled={locked || done}
                      accessibilityState={{ selected: active, disabled: locked || done }}
                      onPress={() => tapPair(side, index)} style={[styles.option, done && styles.paired]} />
                    </Pulse>
                    </Enter>
                  );
                })}
              </View>
            ))}
          </View>
          <AppText variant="small" color="danger" accessibilityLiveRegion="polite">{wrongPair ? t('Not a pair – try another one.') : ' '}</AppText>
        </>
      )}
      </Animated.View>
      <View style={styles.footer}>
      {result === null ? (
        <View style={styles.checkRow}>
          {hintAvailable ? <Button title={t('💡 {n}', { n: HINT_PRICE })} variant="secondary" size="lg" accessibilityLabel={t('Hint for {n} gems', { n: HINT_PRICE })} onPress={takeHint} /> : null}
          {typeable ? <Button title={t("Check answer")} size="lg" disabled={!ready} onPress={() => checkAnswer()} style={styles.flex} /> : null}
        </View>
      ) : (
        <>
          <Animated.View accessibilityLiveRegion="polite" style={[styles.feedback, {
            backgroundColor: result ? colors.successSoft : colors.dangerSoft,
            borderColor: result ? colors.success : colors.danger,
          }, pop]}>
            {result ? <View style={styles.nextTrack}><GrowBar share={1} duration={typo ? AUTO_NEXT_MS * 2 : AUTO_NEXT_MS} style={styles.nextFill} /></View> : null}
            <View style={styles.feedbackRow}>
              <Pirate mood={result ? 'cheer' : 'sad'} size={52} />
              <View style={styles.feedbackText}>
                <AppText variant="bodyStrong" color={result ? 'success' : 'danger'}>
                  {result ? t('🎉 Correct!') : t("Good try!")} <AppText variant="caption" color="textSecondary">{t((result ? CHEERS : COMFORT)[(exercise.prompt.length + misses) % (result ? CHEERS : COMFORT).length])}</AppText>
                </AppText>
                {!result && !judge && <AppText>{expectedAnswer(exercise)}</AppText>}
              </View>
            </View>
            {result && typo ? <AppText variant="callout">{t('✏️ Watch the spelling: {answer}', { answer: typo })}</AppText> : null}
            {!result && mistake ? <AppText variant="bodyStrong">💡 {mistake}</AppText> : null}
            {exercise.explain ? <AppText>{exercise.explain}</AppText> : null}
            {!result && rule && rule !== exercise.explain ? (
              <View style={styles.ruleBox}>
                <AppText variant="small" color="primary" style={styles.ruleLabel}>{t('📖 The pattern')}</AppText>
                <AppText variant="callout">{rule}</AppText>
              </View>
            ) : null}
            {!result ? <DecisionTreeHelp lessonId={lessonId} /> : null}
            {courseId ? <AnswerTools exercise={exercise} courseId={courseId} /> : null}
            {!result && courseId && lessonId ? <ReportProblem courseId={courseId} entryId={lessonId} prompt={exercise.prompt} expected={expectedAnswer(exercise)} given={givenAnswer()} /> : null}
          </Animated.View>
          {!result ? <Button title={t('Understood, continue')} size="lg" onPress={() => proceed(result)} /> : null}
        </>
      )}
      </View>
    </Enter>
  );
}

/** Under the answer: listen, say it yourself, save the sentence for later. */
function AnswerTools({ exercise, courseId }: { exercise: ScoredExercise; courseId: string }) {
  const { styles } = useThemedStyles(createStyles);
  const game = useGame();
  const target = exercise.type === 'match' ? '' : expectedAnswer(exercise).split(' / ')[0];
  const spoken = exercise.type === 'build' || exercise.type === 'type';
  if (!target) return null;
  const saved = game.state.saved.some((item) => item.courseId === courseId && item.word === target);
  return (
    <View style={styles.tools}>
      <View style={styles.toolRow}>
        {spoken && canSpeak(courseId) ? <Button title={t('🔊 Listen')} size="sm" variant="secondary" onPress={() => speak(target, courseId)} /> : null}
        <Button title={saved ? t('★ Saved') : t('☆ Save')} size="sm" variant="secondary"
          accessibilityState={{ selected: saved }}
          onPress={() => { feedback('tap'); game.toggleSaved({ courseId, word: target, meaning: exercise.prompt.slice(0, 120), at: Date.now() }); }} />
      </View>
      {spoken ? <PronunciationCheck text={target} courseId={courseId} /> : null}
    </View>
  );
}

export function WritingExercise({ exercise, onContinue, isLast, draft, onDraft }: {
  exercise: Extract<Exercise, { type: 'writing' }>;
  draft: string;
  onDraft: (text: string) => void;
  onContinue: () => void;
  isLast: boolean;
}) {
  const { colors, styles } = useThemedStyles(createStyles);
  const [reviewing, setReviewing] = useState(false);

  return (
    <View style={styles.content}>
      <AppText variant="heading">{exercise.prompt}</AppText>
      <AppText color="textSecondary">{t("Write in the target language. Compare your draft with a model answer and check the points below. Your writing is for practice and has no automatic grade.")}</AppText>
      <TextInput
        accessibilityLabel={t("Your draft")}
        placeholder={t("Write your response")}
        placeholderTextColor={colors.textSecondary}
        multiline
        maxLength={1500}
        value={draft}
        onChangeText={onDraft}
        style={[styles.input, styles.draft]}
      />
      {reviewing ? (
        <>
          <View style={styles.feedback}>
            <AppText variant="bodyStrong">{t("Model answer")}</AppText>
            <AppText>{exercise.model}</AppText>
            <AppText variant="bodyStrong">{t("Check your draft")}</AppText>
            {exercise.checklist.map((item) => <AppText key={item}>• {item}</AppText>)}
          </View>
          <Button title={isLast ? t("See results") : t("Continue")} onPress={onContinue} />
        </>
      ) : (
        <Button title={t("Compare with model answer")} disabled={!draft.trim()} onPress={() => setReviewing(true)} />
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  askRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  picture: { alignSelf: 'center', width: 132, height: 132, borderRadius: 66, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  pictureEmoji: { fontSize: 72, lineHeight: 86 },
  judgeBox: { padding: spacing.lg, borderRadius: radius.xl, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface },
  content: { gap: spacing.md },
  option: { height: 'auto', minHeight: 46, paddingVertical: spacing.sm, paddingHorizontal: spacing.sm },
  optionList: { gap: spacing.md },
  optionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  optionHalf: { flexBasis: '48%', flexGrow: 1 },
  optionRight: { borderColor: colors.success, backgroundColor: colors.successSoft, opacity: 1 },
  accents: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  accent: { minWidth: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md, borderWidth: 1, borderBottomWidth: 3, borderColor: colors.border, backgroundColor: colors.surface },
  ruleBox: { gap: 2, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.surface },
  ruleLabel: { fontWeight: '800' },
  checkRow: { flexDirection: 'row', gap: spacing.sm },
  listenRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  // A used word leaves an empty place behind.
  placed: { opacity: 1 },
  taken: { opacity: 0.18 },
  answerRight: { borderColor: colors.success, backgroundColor: colors.successSoft },
  answerWrong: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  nextTrack: { position: 'absolute', left: 0, right: 0, top: 0, height: 4, backgroundColor: colors.successSoft },
  nextFill: { height: 4, backgroundColor: colors.success },
  paired: { borderColor: colors.success, backgroundColor: colors.successSoft },
  listenButton: { minWidth: 64 },
  flex: { flex: 1 },
  input: {
    ...typography.body, color: colors.text, backgroundColor: colors.surface,
    padding: spacing.md, borderRadius: radius.md, borderColor: colors.border, borderWidth: 1,
  },
  draft: { minHeight: 125, textAlignVertical: 'top' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  answer: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, backgroundColor: colors.surfaceMuted,
    minHeight: 64, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.borderSubtle, padding: spacing.sm },
  columns: { flexDirection: 'row', gap: spacing.sm },
  column: { flex: 1, gap: spacing.sm },
  // On phones the check/continue button stays pinned to the bottom of the screen.
  footer: Platform.OS === 'web'
    ? { position: 'sticky' as 'relative', bottom: 0, zIndex: 2, gap: spacing.sm, paddingVertical: spacing.sm, backgroundColor: colors.background }
    : { gap: spacing.sm },
  feedback: { overflow: 'hidden', borderRadius: radius.xl, padding: spacing.md, gap: spacing.xs, borderWidth: 2, borderColor: colors.borderSubtle },
  tools: { gap: spacing.xs, marginTop: spacing.xs },
  toolRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  feedbackRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  feedbackText: { flex: 1, gap: 2 },
});
