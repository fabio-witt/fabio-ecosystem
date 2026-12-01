import { router } from 'expo-router';
import { Alert, FlatList, StyleSheet, View } from 'react-native';

import { PirateSays } from '@/components/pirate';
import {
  AppText, Button, EmptyState, ErrorState, LoadingState, PressableCard,
} from '@/components/ui';
import { screenPadding, spacing } from '@/constants/theme';
import { useClubs, useJoinClub, type Club } from '@/features/clubs/api';
import { t } from '@/lib/i18n';


/**
 * Clubs (small groups for one language) and, when embedded in Community,
 * live rooms. With `languageId` only clubs for that language are shown.
 */
export function ClubList({ languageId, embedded = false }: { languageId?: number | null; embedded?: boolean }) {
  const clubs = useClubs();
  const all = (clubs.data ?? []).filter((club) => !languageId || club.language_id === languageId);
  const mine = all.filter((club) => club.isMember);
  const others = all.filter((club) => !club.isMember);

  return (
    <>
      {clubs.isPending ? (
        <LoadingState />
      ) : clubs.isError ? (
        <ErrorState message={clubs.error.message} onRetry={() => clubs.refetch()} />
      ) : (
        <FlatList
          data={[...mine, ...others]}
          keyExtractor={(club) => club.id}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              {embedded ? (
                <>
                  <PressableCard style={styles.card} onPress={() => router.push('/meetups')} accessibilityLabel={t('Live rooms')}>
                    <AppText style={styles.emoji} accessible={false}>🎙️</AppText>
                    <View style={styles.flex}>
                      <AppText variant="bodyStrong">{t('Live rooms')}</AppText>
                      <AppText variant="caption" color="textSecondary">{t('Talk in a small group at a fixed time')}</AppText>
                    </View>
                    <AppText variant="heading" color="primary" accessible={false}>›</AppText>
                  </PressableCard>
                  <Button title={t('＋ Start a club')} variant="secondary" onPress={() => router.push('/clubs/create')} />
                </>
              ) : (
                <PirateSays size={64} message={t("Clubs are small groups to practise one language together.")} />
              )}
              {mine.length > 0 ? <AppText variant="heading">{t("Your clubs")}</AppText> : null}
            </View>
          }
          renderItem={({ item, index }) => (
            <>
              {index === mine.length && others.length > 0 ? (
                <AppText variant="heading" style={styles.section}>{t("Discover clubs")}</AppText>
              ) : null}
              <ClubCard club={item} />
            </>
          )}
          ListEmptyComponent={<EmptyState title={t("No clubs yet")} message={t("Create the first one!")} />}
        />
      )}
    </>
  );
}

function ClubCard({ club }: { club: Club }) {
  const join = useJoinClub();
  return (
    <PressableCard
      style={styles.card}
      onPress={() => router.push({ pathname: '/clubs/[id]', params: { id: club.id } })}
      accessibilityLabel={t('Open {name}', { name: club.name })}
    >
      <AppText style={styles.emoji} accessible={false}>{club.emoji}</AppText>
      <View style={styles.flex}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {club.name}{club.is_official ? ' ✓' : ''}
        </AppText>
        <AppText variant="caption" color="textSecondary" numberOfLines={2}>{club.description}</AppText>
        <AppText variant="small" color="textMuted">
          {t('{n} members', { n: club.member_count })}
          {club.language ? ` · ${club.language.flag_emoji ?? ''} ${club.language.name}` : ''}
        </AppText>
      </View>
      {!club.isMember ? (
        <Button
          title={t("Join")}
          size="sm"
          loading={join.isPending}
          onPress={() => join.mutate({ clubId: club.id, join: true }, {
            onError: (error) => Alert.alert(t("Could not join"), error.message),
          })}
        />
      ) : null}
    </PressableCard>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.sm },
  header: { gap: spacing.md, marginBottom: spacing.sm },
  section: { marginTop: spacing.lg, marginBottom: spacing.xs },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  emoji: { fontSize: 32, lineHeight: 40 },
});
