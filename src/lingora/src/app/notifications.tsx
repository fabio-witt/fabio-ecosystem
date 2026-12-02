import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { AppText, Avatar, Button, Card, ErrorState, LoadingState, PressableCard, Screen, ScreenHeader } from '@/components/ui';
import { screenPadding, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useCorrectionCards } from '@/features/learn/correction-review';
import { useDailyReview } from '@/features/learn/daily-review';
import { useActivityInbox, useNotificationPreferences, useReadAllActivity, useReadInboxActivity, type InboxItem } from '@/features/notifications/inbox';
import { formatRelativeTime } from '@/lib/format';
import { cancelLearningReminder, remindersAvailable, scheduleLearningReminder } from '@/features/notifications/reminders';
import { isAppleMobile, isInstalled } from '@/lib/install';
import { useLearnSummary } from '@/features/learn/progress';
import { useSession } from '@/providers/session-provider';
import { useGame } from '@/features/game/store';
import { AUTO_REMINDER, resolveReminderHour, usualLearningHour } from '@/features/notifications/usual-hour';
import { t } from '@/lib/i18n';

export default function NotificationsScreen() {
  const { user } = useSession();
  const summary = useLearnSummary();
  const [preferences, save] = useNotificationPreferences();
  const inbox = useActivityInbox();
  const read = useReadInboxActivity();
  const readAll = useReadAllActivity();
  const daily = useDailyReview();
  const corrections = useCorrectionCards();
  const dueCorrections = corrections.data?.filter((card) => card.due).length ?? 0;
  const [showSettings, setShowSettings] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const game = useGame();

  async function reminder(hour: number | null) {
    if (!user || busy) return;
    setBusy(true);
    setError('');
    try {
      if (hour === null) await cancelLearningReminder(user.id);
      else await scheduleLearningReminder(user.id, resolveReminderHour(hour, game.state.lessonHours)!, summary.data);
      save({ ...preferences, reminderHour: hour });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not update the reminder.');
    } finally {
      setBusy(false);
    }
  }

  // “For you today”: small tasks from your own learning, newest first.
  const streak = summary.data?.streak ?? 0;
  const today: { icon: string; title: string; text: string; go: () => void }[] = [
    ...(streak > 0 && summary.data && !summary.data.goal_done_today ? [{
      icon: '🔥', title: t('Keep your {n}-day streak', { n: streak }), text: t('One short lesson today keeps it alive.'),
      go: () => router.push('/learn'),
    }] : []),
    ...(daily.items.length > 0 ? [{
      icon: '🔁', title: t('Daily review'), text: t('{n} words are waiting for you.', { n: daily.items.length }),
      go: () => router.push('/daily-review'),
    }] : []),
    ...(dueCorrections > 0 ? [{
      icon: '✍️', title: t('Corrections to review'), text: t('{n} corrections from your partners.', { n: dueCorrections }),
      go: () => router.push('/correction-review'),
    }] : []),
  ];
  const unread = inbox.data?.filter((item) => !item.read_at).length ?? 0;

  function open(item: InboxItem) {
    read.mutate({ kind: item.kind, targetId: item.target_id, updatedAt: item.updated_at });
    if (item.kind === 'message') router.push({ pathname: '/chat/[id]', params: { id: item.target_id } });
    else if (item.kind === 'forum') router.push({ pathname: '/forum/[id]', params: { id: item.target_id } });
    else if (item.kind === 'follow') router.push({ pathname: '/user/[id]', params: { id: item.target_id } });
    else if (item.kind === 'duel') router.push('/league');
    else router.push({ pathname: '/post/[id]', params: { id: item.target_id } });
  }

  return (
    <Screen>
      <ScreenHeader title={t("Notifications")} />
      <ScrollView contentContainerStyle={styles.content}>
        {today.length ? (
          <>
            <AppText variant="heading">{t('For you today')}</AppText>
            {today.map((item) => (
              <PressableCard key={item.icon} onPress={item.go} style={styles.itemRow} accessibilityLabel={item.title}>
                <AppText style={styles.icon} accessible={false}>{item.icon}</AppText>
                <View style={styles.flex}>
                  <AppText variant="bodyStrong">{item.title}</AppText>
                  <AppText variant="caption" color="textSecondary">{item.text}</AppText>
                </View>
                <AppText variant="heading" color="primary" accessible={false}>›</AppText>
              </PressableCard>
            ))}
          </>
        ) : null}

        <View style={styles.headRow}>
          <AppText variant="heading" style={styles.flex}>{t("Activity")}</AppText>
          {unread > 0 ? <Button title={t('Mark all as read')} size="sm" variant="ghost" onPress={() => readAll.mutate()} disabled={readAll.isPending} /> : null}
        </View>
        {(!preferences.messages && !preferences.replies) ? <AppText color="textSecondary">{t("Both inbox categories are turned off.")}</AppText>
          : inbox.isPending ? <LoadingState /> : inbox.isError
            ? <ErrorState message={t("Could not load activity.")} onRetry={() => inbox.refetch()} />
            : !inbox.data.length ? (
              <Card style={styles.empty}>
                <AppText style={styles.emptyIcon} accessible={false}>🏝️</AppText>
                <AppText variant="bodyStrong" align="center">{t("You’re all caught up.")}</AppText>
                <AppText variant="caption" color="textSecondary" align="center">
                  {t('Messages, replies, likes, new followers and duel challenges will show up here.')}
                </AppText>
                <Button title={t('Find language partners')} size="sm" variant="secondary" onPress={() => router.push('/community')} />
              </Card>
            ) : inbox.data.map((item) => <ActivityRow key={`${item.kind}-${item.target_id}`} item={item} onPress={() => open(item)} />)}

        <Pressable onPress={() => setShowSettings((value) => !value)} accessibilityRole="button" style={styles.settingsLink}>
          <AppText color="textSecondary">⚙️ {t('Notification settings')} {showSettings ? '▴' : '▾'}</AppText>
        </Pressable>
        {showSettings ? (
        <Card style={styles.group}>
          <View style={styles.row}><AppText style={styles.flex}>{t("Messages in activity inbox")}</AppText>
            <Switch accessibilityLabel={t("Messages in activity inbox")} value={preferences.messages} disabled={busy}
              onValueChange={(messages) => save({ ...preferences, messages })} />
          </View>
          <View style={styles.row}><AppText style={styles.flex}>{t("Replies, likes, followers and duels")}</AppText>
            <Switch accessibilityLabel={t("Replies, likes, followers and duels")} value={preferences.replies} disabled={busy}
              onValueChange={(replies) => save({ ...preferences, replies })} />
          </View>
          <AppText variant="bodyStrong">{t("Daily learning reminder")}</AppText>
          <AppText color="textSecondary">{remindersAvailable
            ? t("Choose a time on this device. GrammarBay asks for permission when you turn it on.")
            : isAppleMobile() && !isInstalled()
              ? t('On iPhone and iPad: first add GrammarBay to your home screen (Share → Add to Home Screen), open it from there and choose a time here.')
              : t('This browser cannot show reminders. Try Chrome, Edge, Firefox or Safari on your phone.')}</AppText>
          {remindersAvailable && (
            <View style={styles.row}>
              {[null, AUTO_REMINDER, 9, 13, 19].map((hour) => (
                <Button key={String(hour)} size="sm" title={hour === null ? t("Off") : hour === AUTO_REMINDER
                  ? t('Auto ({time})', { time: `${String(usualLearningHour(game.state.lessonHours)).padStart(2, '0')}:00` })
                  : `${String(hour).padStart(2, '0')}:00`}
                  variant={preferences.reminderHour === hour ? 'primary' : 'secondary'} disabled={busy}
                  accessibilityState={{ selected: preferences.reminderHour === hour }} onPress={() => void reminder(hour)} />
              ))}
            </View>
          )}
          {!!error && <AppText color="danger" accessibilityLiveRegion="polite">{error}</AppText>}
        </Card>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const kindText: Record<InboxItem['kind'], [string, string]> = {
  message: ['💬', '{name} sent you a message'],
  reply: ['💭', '{name} replied to your post'],
  forum: ['❓', '{name} answered your question'],
  like: ['❤️', '{name} liked your post'],
  follow: ['🤝', '{name} follows you now'],
  duel: ['⚔️', '{name} challenged you to a quiz duel'],
};

function ActivityRow({ item, onPress }: { item: InboxItem; onPress: () => void }) {
  const { styles: themed } = useThemedStyles(createStyles);
  const [icon, text] = kindText[item.kind] ?? ['🔔', '{name}'];
  const name = item.actor?.name || t('Someone');
  return (
    <PressableCard onPress={onPress} style={[styles.itemRow, !item.read_at && themed.unread]} accessibilityLabel={t(text, { name })}>
      <View>
        <Avatar name={name} uri={item.actor?.avatar_url} userId={item.actor?.id} size={42} noBadge />
        <AppText style={styles.kindIcon} accessible={false}>{icon}</AppText>
      </View>
      <View style={styles.flex}>
        <AppText variant={item.read_at ? 'body' : 'bodyStrong'}>{t(text, { name })}</AppText>
        <AppText variant="caption" color="textSecondary">{formatRelativeTime(item.updated_at)}</AppText>
      </View>
      {!item.read_at ? <View style={themed.dot} /> : null}
    </PressableCard>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  unread: { borderColor: colors.primary, borderWidth: 1 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
});

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: spacing.md, paddingBottom: spacing.xxxl },
  group: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm },
  flex: { flex: 1 },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { fontSize: 24, lineHeight: 30 },
  kindIcon: { position: 'absolute', right: -6, bottom: -6, fontSize: 15, lineHeight: 18 },
  empty: { alignItems: 'center', gap: spacing.sm },
  emptyIcon: { fontSize: 36, lineHeight: 44 },
  settingsLink: { alignSelf: 'center', paddingVertical: spacing.md },
});
