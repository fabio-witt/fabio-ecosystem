import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { radius, screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import type { Grade } from '@/features/learn/fsrs';
import { nextReview, usePracticeReview, wordReviewKey } from '@/features/learn/practice-review';
import { useGame } from '@/features/game/store';
import { t } from '@/lib/i18n';
import { canSpeak, speak, speakAutomatically, useVoicesReady } from '@/lib/speech';

import type { Topic } from './catalog';
import { PluralNote, VocabWord } from './vocab-word';
import { WordPicture } from './word-picture';

type CardItem = { key: string; word: string; meaning: string; example?: { text: string; translation?: string } };
type Direction = 'word' | 'meaning';

const SWIPE = 110;

/** "10 min", "3 d", "2 mo": when a card would come back with this grade. */
function interval(ms: number) {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return t('{n} min', { n: Math.max(1, minutes) });
  const days = Math.round(ms / 86_400_000);
  if (days < 1) return t('{n} h', { n: Math.round(minutes / 60) });
  if (days < 31) return t('{n} d', { n: days });
  return t('{n} mo', { n: Math.round(days / 30) });
}

function exampleFor(topic: Topic, word: string) {
  const needle = word.toLowerCase();
  return topic.examples.find((example) => example.text.toLowerCase().split(/[^\p{L}-]+/u).includes(needle))
    ?? topic.examples.find((example) => example.text.toLowerCase().includes(needle));
}

/**
 * Flashcards: tap to turn the card, then rate it (again / hard / good / easy)
 * or swipe it (left = again, right = good). Words are read aloud, German nouns
 * show their article and plural, and an example sentence when there is one.
 */
export function VocabularyFlashcards({ topic, courseId, onBack }: {
  topic: Topic; courseId: string; onBack: () => void;
}) {
  useVoicesReady();
  const { styles, colors } = useThemedStyles(createStyles);
  const review = usePracticeReview();
  const game = useGame();
  const speakable = canSpeak(courseId);
  const [direction, setDirection] = useState<Direction>('word');
  const [batch] = useState<CardItem[]>(() => {
    const unique = new Map(topic.words.filter((word): word is [string, string] => !!word[1] && word[0] !== word[1])
      .map(([word, meaning]) => [wordReviewKey(courseId, word), { word, meaning }]));
    return [...unique].map(([key, value]) => {
      const example = exampleFor(topic, value.word);
      return { key, ...value, example: example ? { text: example.text, translation: example.translation } : undefined };
    })
      .filter((item) => !review.words[item.key] || review.words[item.key].dueAt <= Date.now())
      .sort((a, b) => (review.words[a.key]?.dueAt ?? 0) - (review.words[b.key]?.dueAt ?? 0))
      .slice(0, 20);
  });
  const [queue, setQueue] = useState(() => batch.map((_, i) => i));
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ again: 0, known: 0 });
  const item = queue.length ? batch[queue[0]] : undefined;
  const again = useRef(new Set<string>());

  const [flip] = useState(() => new Animated.Value(0));
  const [pan] = useState(() => new Animated.ValueXY());
  const [turnedAt, setTurnedAt] = useState(0);

  // Read the word aloud when it is on the visible side.
  useEffect(() => {
    if (!item || !speakable) return;
    if ((direction === 'word' && !revealed) || (direction === 'meaning' && revealed)) speakAutomatically(item.word, courseId);
  }, [item, revealed, direction, speakable, courseId]);

  function turn() {
    if (revealed) return;
    Animated.timing(flip, { toValue: 1, duration: 260, useNativeDriver: false }).start();
    setTurnedAt(Date.now());
    setRevealed(true);
  }

  function rate(grade: Grade) {
    if (!item) return;
    // Each card is rated for the schedule once; "again" brings it back in this session.
    if (!again.current.has(item.key)) {
      review.rateWord(item.key, grade);
      game.recordWord(grade > 1);
    }
    setStats((s) => (grade === 1 ? { ...s, again: s.again + 1 } : { ...s, known: s.known + 1 }));
    if (grade === 1) again.current.add(item.key);
    setQueue((list) => {
      const [first, ...rest] = list;
      if (grade !== 1) return rest;
      // Put it back a few cards later, so it comes again while still fresh.
      const at = Math.min(rest.length, 3);
      return [...rest.slice(0, at), first, ...rest.slice(at)];
    });
    flip.setValue(0);
    pan.setValue({ x: 0, y: 0 });
    setRevealed(false);
  }

  const rateRef = useRef(rate);
  useEffect(() => { rateRef.current = rate; });
  // The ref is only read when a swipe ends, never while rendering.
  // eslint-disable-next-line react-hooks/refs
  const [responder] = useState(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderMove: Animated.event([null, { dx: pan.x }], { useNativeDriver: false }),
    onPanResponderRelease: (_, g) => {
      if (Math.abs(g.dx) > SWIPE) {
        const grade: Grade = g.dx > 0 ? 3 : 1;
        Animated.timing(pan, { toValue: { x: g.dx > 0 ? 500 : -500, y: 0 }, duration: 160, useNativeDriver: false })
          .start(() => rateRef.current(grade));
      } else {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      }
    },
  }));

  const previews = useMemo(() => {
    if (!item || !turnedAt) return null;
    const schedule = review.words[item.key];
    return ([1, 2, 3, 4] as Grade[]).map((grade) => interval(nextReview(schedule, grade, turnedAt).dueAt - turnedAt));
  }, [item, review.words, turnedAt]);

  const rotate = pan.x.interpolate({ inputRange: [-300, 0, 300], outputRange: ['-12deg', '0deg', '12deg'] });
  const leftHint = pan.x.interpolate({ inputRange: [-SWIPE, 0], outputRange: [1, 0], extrapolate: 'clamp' });
  const rightHint = pan.x.interpolate({ inputRange: [0, SWIPE], outputRange: [0, 1], extrapolate: 'clamp' });
  const scaleX = flip.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.02, 1] });
  const front = direction === 'word';

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Button title={t('‹ Vocabulary')} variant="ghost" onPress={onBack} style={styles.back} />
      <AppText variant="title">{t('Vocabulary cards')}</AppText>
      <AppText color="textSecondary">{t(topic.title === 'Home' ? 'Home vocabulary' : topic.title)}</AppText>

      <View style={styles.toggle}>
        {(['word', 'meaning'] as Direction[]).map((value) => (
          <Pressable key={value} onPress={() => { setDirection(value); setRevealed(false); flip.setValue(0); }}
            accessibilityRole="button" accessibilityState={{ selected: direction === value }}
            style={[styles.toggleItem, direction === value && styles.toggleActive]}>
            <AppText variant="caption" style={styles.bold}>{value === 'word' ? t('Word → meaning') : t('Meaning → word')}</AppText>
          </Pressable>
        ))}
      </View>

      {item ? (
        <>
          <AppText variant="caption" color="textSecondary">
            {t('{n} cards left · {known} known · {again} again', { n: queue.length, known: stats.known, again: stats.again })}
          </AppText>
          <View>
            <Animated.View style={[styles.swipeHint, styles.swipeLeft, { opacity: leftHint }]} pointerEvents="none">
              <AppText variant="bodyStrong" color="danger">{t('↺ Again')}</AppText>
            </Animated.View>
            <Animated.View style={[styles.swipeHint, styles.swipeRight, { opacity: rightHint }]} pointerEvents="none">
              <AppText variant="bodyStrong" color="success">{t('Known ✓')}</AppText>
            </Animated.View>
            <Animated.View {...(revealed ? responder.panHandlers : {})}
              style={{ transform: [{ translateX: pan.x }, { rotate }, { scaleX }] }}>
              <Pressable onPress={turn} accessibilityRole="button" accessibilityHint={revealed ? undefined : t('Turns the card')}
                style={[styles.card, revealed && styles.cardBack]}>
                {/* Front */}
                {!front ? <WordPicture courseId={courseId} word={item.word} meaning={item.meaning} size={80} /> : null}
                {front ? <VocabWord courseId={courseId} word={item.word} /> : <AppText variant="display" align="center">{item.meaning}</AppText>}
                {revealed ? (
                  <View style={styles.backSide} accessibilityLiveRegion="polite">
                    <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />
                    {front ? <WordPicture courseId={courseId} word={item.word} meaning={item.meaning} size={64} /> : null}
                    {front
                      ? <AppText variant="title" align="center">{item.meaning}</AppText>
                      : <VocabWord courseId={courseId} word={item.word} variant="title" />}
                    <PluralNote courseId={courseId} word={item.word} />
                    {item.example ? (
                      <View style={styles.example}>
                        <AppText variant="callout" align="center" style={styles.italic}>“{item.example.text}”</AppText>
                        {item.example.translation ? <AppText variant="caption" color="textSecondary" align="center">{item.example.translation}</AppText> : null}
                      </View>
                    ) : null}
                  </View>
                ) : (
                  <AppText variant="caption" color="textSecondary">{t('Tap to turn the card')}</AppText>
                )}
                {speakable ? (
                  <Button title={t('🔊 Listen')} variant="ghost" size="sm" onPress={() => speak(item.example && revealed ? item.example.text : item.word, courseId)} />
                ) : null}
              </Pressable>
            </Animated.View>
          </View>

          {revealed && previews ? (
            <>
              <View style={styles.grades}>
                {([
                  [1, t('Again'), colors.danger],
                  [2, t('Hard'), '#E08A00'],
                  [3, t('Good'), colors.success],
                  [4, t('Easy'), colors.primary],
                ] as [Grade, string, string][]).map(([grade, label, color]) => (
                  <Pressable key={grade} onPress={() => rate(grade)} accessibilityRole="button"
                    accessibilityLabel={`${label}, ${previews[grade - 1]}`}
                    style={({ pressed }) => [styles.grade, { borderColor: color }, pressed && styles.pressed]}>
                    <AppText variant="bodyStrong" style={{ color }}>{label}</AppText>
                    <AppText variant="small" color="textSecondary">{previews[grade - 1]}</AppText>
                  </Pressable>
                ))}
              </View>
              <AppText variant="small" color="textSecondary" align="center">{t('Tip: swipe right if you knew it, left to see it again.')}</AppText>
            </>
          ) : (
            <Button title={t('Show answer')} size="lg" onPress={turn} />
          )}
        </>
      ) : (
        <Card style={styles.group}>
          <AppText variant="heading">{t('Review complete')}</AppText>
          <AppText>
            {batch.length
              ? t('{known} cards done. Your next cards will appear when they are due.', { known: batch.length })
              : t('No cards are due in this category. Words need a translation to appear as cards.')}
          </AppText>
          <Button title={t('Back')} onPress={onBack} />
        </Card>
      )}
    </ScrollView>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  back: { alignSelf: 'flex-start', marginLeft: -spacing.md },
  group: { gap: spacing.md },
  bold: { fontWeight: '700' },
  italic: { fontStyle: 'italic' },
  toggle: { flexDirection: 'row', padding: 3, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, alignSelf: 'flex-start' },
  toggleItem: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full },
  toggleActive: { backgroundColor: colors.surface },
  card: {
    minHeight: 280, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, padding: spacing.xl,
    borderRadius: radius.xxl, borderWidth: 2, borderBottomWidth: 6, borderColor: colors.border, backgroundColor: colors.surface,
  },
  cardBack: { borderColor: colors.primary },
  backSide: { alignSelf: 'stretch', alignItems: 'center', gap: spacing.xs },
  divider: { height: 1, alignSelf: 'stretch', marginVertical: spacing.sm },
  example: { marginTop: spacing.sm, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.primarySoft, gap: 2, alignSelf: 'stretch' },
  swipeHint: { position: 'absolute', top: spacing.md, zIndex: 2, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: colors.surface },
  swipeLeft: { left: spacing.md },
  swipeRight: { right: spacing.md },
  grades: { flexDirection: 'row', gap: spacing.xs },
  grade: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 4,
    backgroundColor: colors.surface,
  },
  pressed: { transform: [{ translateY: 2 }] },
});
