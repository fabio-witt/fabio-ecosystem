/**
 * The playful part of the learn cards:
 * - SentenceTheatre: an example builds itself word by word, then the words of the rule light up
 * - SpotGame: find the words of the pattern in a sentence
 * - GapPrompt: the picked word drops into the gap of the question
 * - VoyageBar: a little ship sails to the island as the lesson goes on
 */
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { Enter, GrowBar, Pulse, Sparkles, Waiting } from '@/components/enter';
import { useBob, useShake } from '@/components/motion';
import { AppText, Button } from '@/components/ui';
import { brand } from '@/constants/brand';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { feedback } from '@/lib/feedback';
import { t } from '@/lib/i18n';
import { canSpeak, speak } from '@/lib/speech';
import { wordRow } from '@/lib/word-row';

import { PatternLines } from './pattern-lines';
import { bareWord, type SpotTask } from './rule-words';

const WORD_MS = 190;

export function SentenceTheatre({ examples, pattern, courseId }: {
  examples: readonly (readonly [string, string?])[]; pattern: Set<string>; courseId: string;
}) {
  const { styles } = useThemedStyles(createStyles);
  const shows = examples.filter(([sentence]) => sentence && sentence.split(/\s+/).length <= 14).slice(0, 4);
  const [scene, setScene] = useState(0);
  const [take, setTake] = useState(0);
  if (!shows.length) return null;
  const [sentence, meaning] = shows[scene % shows.length];
  const words = sentence.split(/\s+/);
  const landed = words.length * WORD_MS + 200;
  const audio = canSpeak(courseId);

  function play(next: number) {
    feedback('flip');
    setScene(next % shows.length);
    setTake(take + 1);
    if (audio) speak(shows[next % shows.length][0], courseId, undefined, 0.8);
  }

  return (
    <View style={styles.stage}>
      <View style={styles.stageHead}>
        <AppText variant="label" color="primary" style={styles.flex}>{t('See it in action')}</AppText>
        {shows.length > 1 ? <AppText variant="small" color="textSecondary">{(scene % shows.length) + 1}/{shows.length}</AppText> : null}
      </View>
      <View key={`${scene}-${take}`} style={styles.scene}>
        <View style={[styles.words, wordRow(sentence)]}>
          {words.map((word, index) => (
            <Enter key={index} from="pop" delay={index * WORD_MS} style={styles.wordBox}>
              <AppText style={styles.stageWord}>{word}</AppText>
              {pattern.has(bareWord(word)) ? (
                <View style={styles.underTrack}><GrowBar share={1} delay={landed} duration={420} style={styles.underline} /></View>
              ) : null}
            </Enter>
          ))}
        </View>
        {meaning ? (
          <Enter delay={landed + 250}>
            <AppText color="textSecondary">{meaning}</AppText>
          </Enter>
        ) : null}
      </View>
      <View style={styles.controls}>
        <Button title={audio ? t('▶ Play again') : t('↻ Show again')} size="sm" variant="secondary" onPress={() => play(scene)} />
        {shows.length > 1 ? <Button title={t('Next example ›')} size="sm" variant="ghost" onPress={() => play(scene + 1)} /> : null}
      </View>
    </View>
  );
}

export function SpotGame({ task, structure, courseId }: { task: SpotTask; structure: string; courseId: string }) {
  const { styles } = useThemedStyles(createStyles);
  const [found, setFound] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [slips, setSlips] = useState(0);
  const shake = useShake(slips);
  const done = found.length === task.hits.length;

  function tap(index: number) {
    if (done || found.includes(index)) return;
    if (!task.hits.includes(index)) {
      setWrong(index);
      setSlips(slips + 1);
      feedback('bad');
      return;
    }
    setWrong(null);
    setFound([...found, index]);
    feedback(found.length + 1 === task.hits.length ? 'ok' : 'star');
    if (canSpeak(courseId)) speak(found.length + 1 === task.hits.length ? task.words.join(' ') : bareWord(task.words[index]), courseId, undefined, 0.85);
  }

  return (
    <View style={styles.game}>
      <AppText variant="label" color="primary">{t('🔎 Your turn')}</AppText>
      <AppText variant="heading">{t('Find the words of the pattern in this sentence.')}</AppText>
      <View style={styles.patternBox}><PatternLines structure={structure} textStyle={styles.patternText} /></View>
      <Animated.View style={[styles.words, styles.gameWords, wordRow(task.words.join(' ')), shake]}>
        {task.words.map((word, index) => {
          const hit = found.includes(index);
          const miss = wrong === index && !done;
          // A dash between two sentences is no word to tap.
          if (!bareWord(word)) return <AppText key={index} variant="bodyStrong" color="textSecondary">{word}</AppText>;
          return (
            <Enter key={index} from="pop" delay={index * 70}>
              <Pulse on={hit}>
                <Pressable onPress={() => tap(index)} accessibilityRole="button" accessibilityState={{ selected: hit }} accessibilityLabel={word}
                  style={({ pressed }) => [styles.chip, pressed && !hit && styles.chipPressed, hit && styles.chipHit, miss && styles.chipMiss]}>
                  <AppText variant="bodyStrong" color={hit ? 'success' : miss ? 'danger' : 'text'}>{word}</AppText>
                </Pressable>
                {hit ? <Sparkles spread={56} /> : null}
              </Pulse>
            </Enter>
          );
        })}
      </Animated.View>
      <AppText variant="bodyStrong" color={done ? 'success' : 'textSecondary'} accessibilityLiveRegion="polite">
        {done ? t('🎉 You found them all!') : wrong !== null ? t('Not in the pattern. Look at the blue box again.') : t('{n} of {total} found', { n: found.length, total: task.hits.length })}
      </AppText>
      {done && task.meaning ? <Enter from="flip"><AppText color="textSecondary">{task.meaning}</AppText></Enter> : null}
    </View>
  );
}

/** A question with one gap: the word drops in once it is answered. */
export function GapPrompt({ parts, filled, right }: { parts: [string, string]; filled: string | null; right: boolean }) {
  const { styles } = useThemedStyles(createStyles);
  const [before, after] = parts;
  // Punctuation right behind the gap stays on the same line as the word.
  const tail = /^[^\s\p{L}]*/u.exec(after)?.[0] ?? '';
  const words = (text: string) => text.split(/(\s+)/).filter(Boolean).map((part, index) => (
    <AppText key={index} variant="heading" style={styles.gapText}>{part.trim() ? part : ' '}</AppText>
  ));
  return (
    <View style={styles.gapRow} accessible accessibilityLabel={`${before}${filled ?? '___'}${after}`}>
      {words(before)}
      <View style={styles.gapHold}>
        {filled === null ? <Waiting style={styles.gap} /> : (
          <Enter from="pop" style={[styles.gapFilled, right ? styles.gapRight : styles.gapWrong]}>
            <AppText variant="heading" color={right ? 'success' : 'danger'} style={styles.gapText}>{filled}</AppText>
          </Enter>
        )}
        {tail ? <AppText variant="heading">{tail}</AppText> : null}
      </View>
      {words(after.slice(tail.length))}
    </View>
  );
}

// The lesson screen is rebuilt for every question, so the ship remembers where it was.
let lastShare = { total: 0, share: 0 };

/** The way through the lesson: the ship sails on with every answer. */
export function VoyageBar({ results, current, total }: { results: (boolean | null)[]; current: number; total: number }) {
  const { styles } = useThemedStyles(createStyles);
  const reduced = useReducedMotion();
  const share = total ? Math.min(1, current / total) : 0;
  const [start] = useState(() => (lastShare.total === total && lastShare.share <= share ? lastShare.share : share));
  const way = useSharedValue(reduced ? share : start);
  const bob = useBob(!brand.professional, 3, 900);
  useEffect(() => {
    lastShare = { total, share };
    way.value = reduced ? share : withTiming(share, { duration: 700, easing: Easing.inOut(Easing.cubic) });
  }, [share, total, reduced, way]);
  const water = useAnimatedStyle(() => ({ width: `${way.value * 100}%` }));
  const ship = useAnimatedStyle(() => ({ left: `${way.value * 100}%` }));
  return (
    <View style={styles.voyage} accessible accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: total, now: results.length }}>
      <View style={styles.sea}>
        <Animated.View style={[styles.sailed, water]} />
        {results.map((result, index) => result === null || index >= total ? null : (
          <View key={index} style={[styles.buoy, { left: `${((index + 0.5) / total) * 100}%` }, result ? styles.buoyRight : styles.buoyWrong]} />
        ))}
      </View>
      {brand.professional ? null : (
        <>
          <View style={styles.shipLane} pointerEvents="none">
            <Animated.View style={[styles.ship, ship]}><Animated.View style={bob}><AppText style={styles.shipIcon}>⛵</AppText></Animated.View></Animated.View>
          </View>
          <AppText style={styles.island}>🏝️</AppText>
        </>
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  stage: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surfaceMuted },
  stageHead: { flexDirection: 'row', alignItems: 'center' },
  // Room for two lines, so the card does not jump between examples.
  scene: { gap: spacing.sm, minHeight: 92, justifyContent: 'center' },
  words: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 9, rowGap: 6 },
  wordBox: { maxWidth: '100%' },
  stageWord: { fontSize: 24, lineHeight: 34, fontWeight: '800', color: colors.text },
  underTrack: { height: 5, marginTop: -2, borderRadius: 3, overflow: 'hidden' },
  underline: { height: 5, borderRadius: 3, backgroundColor: '#F2B705' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  game: { gap: spacing.md },
  patternBox: { padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  patternText: { fontSize: 16, lineHeight: 24, fontWeight: '800', color: colors.text },
  gameWords: { paddingVertical: spacing.sm, gap: spacing.sm },
  chip: { minHeight: 48, justifyContent: 'center', paddingHorizontal: spacing.md, borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.border, backgroundColor: colors.surface },
  chipPressed: { transform: [{ translateY: 2 }], borderColor: colors.primary },
  chipHit: { borderColor: colors.success, backgroundColor: colors.successSoft },
  chipMiss: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  gapRow: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 4 },
  gapText: { flexShrink: 1 },
  gapHold: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  gap: { width: 72, height: 32, borderRadius: radius.md, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.primary, backgroundColor: colors.primarySoft },
  gapFilled: { flexShrink: 1, paddingHorizontal: 8, borderRadius: radius.md, borderBottomWidth: 3 },
  gapRight: { backgroundColor: colors.successSoft, borderColor: colors.success },
  gapWrong: { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
  voyage: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 34 },
  sea: { flex: 1, height: 12, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
  sailed: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: radius.full, backgroundColor: brand.professional ? colors.primary : '#3FA7D6' },
  buoy: { position: 'absolute', top: 3, width: 6, height: 6, marginLeft: -3, borderRadius: 3 },
  buoyRight: { backgroundColor: '#FFFFFF' },
  buoyWrong: { backgroundColor: '#FFB3AC', borderWidth: 1, borderColor: '#A8322A' },
  shipLane: { position: 'absolute', left: 0, right: 30, top: 0, bottom: 0 },
  ship: { position: 'absolute', top: -3, marginLeft: -8 },
  shipIcon: { fontSize: 24, lineHeight: 30 },
  island: { fontSize: 22, lineHeight: 28 },
});
