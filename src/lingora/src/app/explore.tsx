import { Redirect, useLocalSearchParams } from 'expo-router';

/** Old address of the partner search: it now lives in the Community tab. */
export default function ExploreRedirect() {
  const { languageId } = useLocalSearchParams<{ languageId?: string }>();
  return <Redirect href={{ pathname: '/community', params: { tab: 'partner', ...(languageId ? { languageId } : {}) } }} />;
}
