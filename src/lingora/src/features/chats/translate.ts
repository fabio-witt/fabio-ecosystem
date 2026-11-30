import { useState } from 'react';

import { getUiLanguage, t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

/** Translates chat messages into the interface language (AI, counts towards the daily AI limit). */
export function useMessageTranslations() {
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  async function translateMessage(id: string, text: string) {
    if (translations[id] || busy) return;
    setBusy(id);
    const { data, error } = await supabase.functions.invoke('ai-partner', {
      body: { mode: 'translate', text, uiLanguage: getUiLanguage() },
    });
    setBusy(null);
    let result = typeof data?.translation === 'string' ? data.translation : '';
    if (error || !result) {
      let code = 'server';
      try { code = (await (error as { context?: Response })?.context?.json())?.error ?? code; } catch { /* keep default */ }
      result = code === 'limit' ? t('You reached today’s limit. Plus members can practise much more.')
        : code === 'account_needed' ? t('Create a free account to talk with the AI partner.')
          : t('Translation is not available right now.');
    }
    setTranslations((current) => ({ ...current, [id]: result }));
  }

  return { translations, busy, translateMessage };
}
