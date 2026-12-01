import { router } from 'expo-router';

import { Button, Screen, ScreenHeader } from '@/components/ui';
import { ClubList } from '@/features/community/club-list';
import { t } from '@/lib/i18n';

export default function ClubsScreen() {
  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader
        title={t("Language clubs")}
        right={<Button title={t("＋ New")} size="sm" variant="secondary" onPress={() => router.push('/clubs/create')} />}
      />
      <ClubList />
    </Screen>
  );
}
