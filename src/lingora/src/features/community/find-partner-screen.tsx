import { router } from 'expo-router';
import { useDeferredValue, useRef, useState, type ComponentRef } from 'react';
import { Alert, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { Flag } from '@/components/flag';
import {
  AppText, Avatar, Button, EmptyState, ErrorState, LoadingState, PressableCard, Screen, Select,
} from '@/components/ui';
import { radius, screenPadding, spacing, typography, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { useStartConversation } from '@/features/chats/api';
import { usePartnerSearch, type Partner, type PartnerLanguage, type PeopleMode } from '@/features/partners/api';
import { usePlusTiers, type PlusTier } from '@/features/plus/api';
import { PlusBadge } from '@/features/plus/plus-badge';
import { cefrLevels } from '@/features/learn/catalog';
import { exchangeFields } from '@/features/profile/exchange-details';
import { useMyProfile, type ProfileLanguage } from '@/features/profile/api';
import { useTabReselect } from '@/hooks/use-tab-reselect';
import { formatLocation } from '@/lib/format';
import { t } from '@/lib/i18n';
import { useIsGuest } from '@/features/guest/guest';
import { GuestGate } from '@/features/guest/guest-gate';
import { track } from '@/lib/insights';
import { courseForLanguage } from '@/features/learn/next-lesson';

type Quick = 'best' | 'natives' | 'same' | 'near';

/**
 * People: everyone who learns with GrammarBay, people who fit you best first –
 * native speakers of the language you learn, people who learn yours, people who
 * learn the same language. Anyone can be messaged with one tap.
 *
 * `languageId` comes from the language filter at the top of Community.
 */
function PeopleContent({ languageId }: { languageId: number | null }) {
  const { colors, styles } = useThemedStyles(createStyles);
  const [query, setQuery] = useState('');
  const [quick, setQuick] = useState<Quick>('best');
  const [showFilters, setShowFilters] = useState(false);
  const [level, setLevel] = useState<string>();
  const [practice, setPractice] = useState<string>();
  const [availability, setAvailability] = useState<string>();
  const activeFilters = [level, practice, availability].filter(Boolean);
  const list = useRef<ComponentRef<typeof FlatList<Partner>>>(null);

  const myProfile = useMyProfile().data;
  const learning = (myProfile?.languages ?? []).filter((language) => language.type === 'learning');
  const myCountry = myProfile?.profile?.country ?? null;
  // "Native speakers" and "Learn the same" need a language: the chosen one, else the first you learn.
  const focus = languageId ?? learning[0]?.languageId ?? null;
  const mode: PeopleMode = quick === 'natives' ? 'speaks' : quick === 'same' ? 'learns' : 'any';

  const deferredQuery = useDeferredValue(query);
  const search = usePartnerSearch({
    languageId: quick === 'natives' || quick === 'same' ? focus : languageId,
    mode,
    country: quick === 'near' ? myCountry : null,
    query: deferredQuery, level, practice, availability,
  });
  const people = search.data?.pages.flat() ?? [];
  const plus = usePlusTiers(people.map((person) => person.id));

  function clearFilters() {
    setQuery('');
    setQuick('best');
    setLevel(undefined);
    setPractice(undefined);
    setAvailability(undefined);
  }

  useTabReselect('community', () => {
    clearFilters();
    setShowFilters(false);
    list.current?.scrollToOffset({ offset: 0, animated: true });
  });

  const quicks: [Quick, string][] = [
    ['best', t('✨ Best match')],
    ...(focus ? [['natives', t('🗣 Native speakers')] as [Quick, string], ['same', t('📚 Learn the same')] as [Quick, string]] : []),
    ...(myCountry ? [['near', t('📍 Near me')] as [Quick, string]] : []),
  ];

  const header = (
    <View style={styles.header}>
      <AppText variant="callout" color="textSecondary">
        {t('Write to anyone who learns with GrammarBay. People who fit your languages come first.')}
      </AppText>
      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder={t('🔍 Search by name')}
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel={t('Search people by name')}
        clearButtonMode="while-editing"
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {quicks.map(([key, label]) => (
          <Chip key={key} label={label} selected={quick === key} onPress={() => setQuick(key)} />
        ))}
        <Chip label={showFilters ? t('Fewer filters') : `${t('More filters')}${activeFilters.length ? ` (${activeFilters.length})` : ''}`}
          selected={showFilters} onPress={() => setShowFilters(!showFilters)} />
      </ScrollView>
      {showFilters ? (
        <View style={styles.filters}>
          <Select label={t("Their level in your language")} options={cefrLevels} value={level ? [level] : []}
            onChange={([value]) => setLevel(value)} placeholder={t("Any level")} />
          <Select label={t("Preferred practice")} options={exchangeFields.find((field) => field.key === 'practice_preference')!.options}
            value={practice ? [practice] : []} onChange={([value]) => setPractice(value)} placeholder={t("Any format")} />
          <Select label={t("Availability")} options={exchangeFields.find((field) => field.key === 'availability')!.options}
            value={availability ? [availability] : []} onChange={([value]) => setAvailability(value)} placeholder={t("Any time")} />
          <Button title={t("Clear filters")} variant="ghost" onPress={clearFilters} />
        </View>
      ) : null}
      {learning.length === 0 && myProfile ? (
        <PressableCard onPress={() => router.push('/edit-profile')}>
          <AppText variant="bodyStrong">{t("Add the languages you learn")}</AppText>
          <AppText variant="caption" color="textSecondary">
            {t("Then we can show native speakers who want to learn your language.")}
          </AppText>
        </PressableCard>
      ) : null}
    </View>
  );

  return (
    <Screen edges={['left', 'right']}>
      <FlatList
        ref={list}
        data={people}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header}
        renderItem={({ item }) => <PersonCard person={item} tier={plus.data?.get(item.id)} ownLanguages={myProfile?.languages ?? []} />}
        onEndReachedThreshold={0.4}
        onEndReached={() => {
          if (search.hasNextPage && !search.isFetchingNextPage) void search.fetchNextPage();
        }}
        refreshControl={
          <RefreshControl refreshing={search.isRefetching && !search.isFetchingNextPage}
            onRefresh={() => { void search.refetch(); }} tintColor={colors.primary} />
        }
        ListEmptyComponent={
          search.isPending ? <LoadingState />
            : search.isError ? <ErrorState message={search.error.message} onRetry={() => search.refetch()} />
            : <EmptyState title={t("Nobody found yet")} message={t("Try another language or clear your search.")}
                actionLabel={t("Show everyone")} onAction={clearFilters} />
        }
        ListFooterComponent={search.isFetchingNextPage ? <LoadingState /> : undefined}
      />
    </Screen>
  );
}

function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.chipSelected]}>
      <AppText variant="caption" color={selected ? 'primary' : 'textSecondary'} style={styles.chipLabel}>{label}</AppText>
    </Pressable>
  );
}

/** A few flags in a row, e.g. the languages someone speaks. */
function Flags({ languages }: { languages: PartnerLanguage[] }) {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.flags}>
      {languages.slice(0, 4).map((language) => (
        <Flag key={language.id} name={language.name} emoji={language.flag} size={20} />
      ))}
      {languages.length > 4 ? <AppText variant="caption" color="textSecondary">+{languages.length - 4}</AppText> : null}
    </View>
  );
}

function PersonCard({ person, tier, ownLanguages }: { person: Partner; tier?: PlusTier; ownLanguages: ProfileLanguage[] }) {
  const mine = (type: 'learning' | 'native', id: number) => ownLanguages.some((own) => (type === 'native' ? own.type !== 'learning' : own.type === 'learning') && own.languageId === id);
  const speaks = person.native_languages.find((language) => mine('learning', language.id));
  const learns = person.learning_languages.find((language) => mine('native', language.id));
  const same = person.learning_languages.find((language) => mine('learning', language.id));
  // The duel uses a language you learn – the one this person speaks or learns too, if any.
  const shared = speaks ?? same;
  const duelCourse = courseForLanguage(shared?.name ?? ownLanguages.find((own) => own.type === 'learning')?.name ?? '')?.id ?? 'en';
  const { styles } = useThemedStyles(createStyles);
  const startConversation = useStartConversation();
  const name = person.full_name || person.username || t('GrammarBay learner');
  const location = formatLocation(person.city, person.country);

  function openProfile() {
    router.push({ pathname: '/user/[id]', params: { id: person.id } });
  }

  function message() {
    startConversation.mutate(person.id, {
      onSuccess: (conversationId) => { track('partner_message_started'); router.push({ pathname: '/chat/[id]', params: { id: conversationId } }); },
      onError: (error) => Alert.alert(t("Could not start the chat"), error.message),
    });
  }

  // Why this person is suggested – in one short line.
  const reason = speaks && learns
    ? t('🤝 Perfect exchange: you can teach each other')
    : speaks ? t('🗣 Speaks {language}, which you learn', { language: t(speaks.name) })
    : learns ? t('🎓 Learns {language} – you can help', { language: t(learns.name) })
    : same ? t('📚 Also learns {language}', { language: t(same.name) })
    : null;

  return (
    <PressableCard style={styles.card} onPress={openProfile} accessibilityLabel={t('Open profile of {name}', { name })}>
      <View style={styles.cardTop}>
        <View>
          <Avatar name={name} uri={person.avatar_url} userId={person.id} size={52} />
          {person.active_recently ? <View style={styles.activeDot} accessibilityLabel={t("Active this week")} /> : null}
        </View>
        <View style={styles.flex}>
          <View style={styles.nameRow}>
            <AppText variant="bodyStrong" numberOfLines={1} style={styles.shrink}>{name}</AppText>
            <PlusBadge tier={tier} />
          </View>
          <View style={styles.langRow}>
            {person.native_languages.length ? <><AppText variant="caption" color="textSecondary">{t('Speaks')}</AppText><Flags languages={person.native_languages} /></> : null}
            {person.learning_languages.length ? <><AppText variant="caption" color="textSecondary">{t('Learns')}</AppText><Flags languages={person.learning_languages} /></> : null}
          </View>
          {location ? <AppText variant="caption" color="textSecondary" numberOfLines={1}>📍 {location}</AppText> : null}
        </View>
      </View>
      {reason ? (
        <View style={[styles.reason, speaks && learns && styles.reasonStrong]}>
          <AppText variant="caption" style={styles.reasonText}>{reason}</AppText>
        </View>
      ) : null}
      {person.bio ? <AppText variant="callout" color="textSecondary" numberOfLines={1}>{person.bio}</AppText> : null}
      <View style={styles.actions}>
        <Button title={t('💬 Write a message')} size="sm" style={styles.flex} loading={startConversation.isPending} onPress={message} />
        {/* Play together: a five-question quiz duel in a language you both care about. */}
        <Button title={t('⚔️ Quiz duel')} size="sm" variant="secondary" onPress={() => router.push({ pathname: '/duel', params: { opponent: person.id, name, course: duelCourse } })} />
      </View>
    </PressableCard>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  flex: { flex: 1 },
  reason: { alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.md, backgroundColor: colors.surfaceMuted },
  reasonStrong: { backgroundColor: colors.primarySoft },
  reasonText: { fontWeight: '700' },
  filters: { gap: spacing.sm },
  content: { paddingHorizontal: screenPadding, paddingBottom: spacing.xxxl, gap: spacing.md },
  header: { gap: spacing.sm, paddingTop: spacing.md },
  search: {
    ...typography.body,
    minHeight: 46,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  chips: { gap: spacing.sm },
  chip: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  chipLabel: { fontWeight: '700' },
  card: { gap: spacing.sm },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  langRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: 2 },
  flags: { flexDirection: 'row', alignItems: 'center', gap: 3, marginRight: spacing.xs },
  activeDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.success,
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  shrink: { flexShrink: 1 },
  actions: { flexDirection: 'row', gap: spacing.sm },
});

export default function PeopleScreen({ languageId = null }: { languageId?: number | null }) {
  const guest = useIsGuest();
  if (guest) return <GuestGate title={t('Meet other learners with a free account')} message={t('Find people who learn with GrammarBay and write to them – native speakers of your language first.')} />;
  return <PeopleContent languageId={languageId} />;
}
