import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { AppText, Button } from '@/components/ui';
import { PolicyPage } from '@/features/safety/policy-page';
import { t } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

type State =
  | { kind: 'loading' }
  | { kind: 'ready'; email: string; confirmed: boolean }
  | { kind: 'confirmed'; email: string }
  | { kind: 'deleted' }
  | { kind: 'invalid' }
  | { kind: 'error' };

/**
 * Opened from the welcome email: confirm the address, or delete an account
 * someone created with it. Nothing happens on page load (mail scanners open
 * links too) – only a tap on a button acts.
 */
export default function AccountCheckScreen() {
  const { token, action } = useLocalSearchParams<{ token?: string; action?: string }>();
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void supabase.functions.invoke('signup-check', { body: { action: 'status', token } }).then(({ data, error }) => {
      if (!active) return;
      if (error || !data?.email) setState({ kind: 'invalid' });
      else setState({ kind: 'ready', email: data.email, confirmed: data.confirmed });
    });
    return () => { active = false; };
  }, [token]);

  async function run(next: 'confirm' | 'delete') {
    if (busy || state.kind !== 'ready') return;
    setBusy(true);
    const { data, error } = await supabase.functions.invoke('signup-check', { body: { action: next, token } });
    setBusy(false);
    if (error) return setState({ kind: 'error' });
    if (data?.deleted) setState({ kind: 'deleted' });
    else if (data?.confirmed) setState({ kind: 'confirmed', email: state.email });
    else setState({ kind: 'error' });
  }

  const wantsDelete = action === 'delete';
  return (
    <PolicyPage title={t('Your GrammarBay account')}>
      {state.kind === 'loading' ? <AppText color="textSecondary">{t('Loading…')}</AppText> : null}
      {state.kind === 'invalid' ? (
        <AppText>{t('This link is no longer valid. The account may already be deleted or the link was mistyped.')}</AppText>
      ) : null}
      {state.kind === 'error' ? <AppText>{t('Please try again. If it keeps happening, contact support.')}</AppText> : null}
      {state.kind === 'ready' && state.confirmed ? (
        <AppText>{t('{email} is already confirmed. Thank you!', { email: state.email })}</AppText>
      ) : null}
      {state.kind === 'ready' && !state.confirmed ? (
        <>
          <AppText>{wantsDelete
            ? t('Someone created a GrammarBay account with {email}. If that was not you, delete it here. Nothing else is needed.', { email: state.email })
            : t('Confirm that {email} belongs to you.', { email: state.email })}</AppText>
          {wantsDelete ? (
            <>
              <Button title={t('It was not me – delete the account')} variant="danger" loading={busy} onPress={() => void run('delete')} />
              <Button title={t('It was me – confirm instead')} variant="ghost" disabled={busy} onPress={() => void run('confirm')} />
            </>
          ) : (
            <>
              <Button title={t('Confirm email')} loading={busy} onPress={() => void run('confirm')} />
              <Button title={t('It was not me – delete the account')} variant="ghost" disabled={busy} onPress={() => void run('delete')} />
            </>
          )}
        </>
      ) : null}
      {state.kind === 'confirmed' ? (
        <>
          <AppText>{t('Thank you! {email} is confirmed.', { email: state.email })}</AppText>
          <Button title={t('Go to GrammarBay')} onPress={() => router.replace('/')} />
        </>
      ) : null}
      {state.kind === 'deleted' ? (
        <AppText>{t('The account was deleted. Sorry for the trouble – you will not get any more emails about it.')}</AppText>
      ) : null}
    </PolicyPage>
  );
}
