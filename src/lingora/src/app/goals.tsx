import { ScrollView, StyleSheet } from 'react-native';

import { Screen, ScreenHeader } from '@/components/ui';
import { brand } from '@/constants/brand';
import { screenPadding, spacing } from '@/constants/theme';
import { ChallengesCard } from '@/features/game/challenges-card';
import { DailyCards } from '@/features/game/daily-cards';
import { LeagueCard } from '@/features/game/league-card';
import { QuestsCard } from '@/features/game/quests-card';
import { RewardsCard } from '@/features/game/rewards-card';
import { dayKey, useGame } from '@/features/game/store';
import { useIsGuest } from '@/features/guest/guest';
import { ShopCard, TodayPlan } from '@/features/home/home-cards';
import { useDailyReview } from '@/features/learn/daily-review';
import { DiscoverGrid } from '@/features/learn/discover-grid';
import { useLearnSummary } from '@/features/learn/progress';
import { WordsOfTheDay } from '@/features/vocabulary/words-of-the-day';
import { t } from '@/lib/i18n';

/**
 * Everything beyond "continue learning" lives here, so Home stays calm:
 * today's plan, words of the day, quests, chests, challenges, the league,
 * the pirate shop and more things to discover.
 */
export default function GoalsScreen() {
  const game = useGame();
  const guest = useIsGuest();
  const daily = useDailyReview();
  const { data: summary } = useLearnSummary();

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={brand.gamified ? t('Quests & more') : t('Goals & more')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TodayPlan lessonDone={!!summary?.goal_done_today} reviewOpen={daily.items.length > 0}
          messageDone={game.state.messageDay === dayKey()} guest={guest} />
        <WordsOfTheDay />
        {brand.gamified ? (
          <>
            <DailyCards />
            <QuestsCard />
            <RewardsCard />
            <ChallengesCard />
            <LeagueCard compact />
            <ShopCard gems={game.state.gems} />
          </>
        ) : null}
        <DiscoverGrid />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
});
