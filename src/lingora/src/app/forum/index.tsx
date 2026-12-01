import { router, useLocalSearchParams } from 'expo-router';

import { Button, Screen, ScreenHeader } from '@/components/ui';
import { useLanguages } from '@/features/community/api';
import { ForumList } from '@/features/community/forum-list';
import { useIsGuest } from '@/features/guest/guest';
import { courseLanguage } from '@/features/learn/course-language';
import { t } from '@/lib/i18n';

/** The GrammarBay forum: questions and discussions by topic and language. */
export default function ForumScreen() {
  const guest = useIsGuest();
  const { course } = useLocalSearchParams<{ course?: string }>();
  const languages = useLanguages();
  const startLanguage = courseLanguage(languages.data, course);
  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <ScreenHeader title={t('Forum')} right={!guest ? (
        <Button title={t('+ New')} size="sm" onPress={() => router.push('/forum/new')} />
      ) : undefined} />
      <ForumList startLanguage={startLanguage} />
    </Screen>
  );
}
