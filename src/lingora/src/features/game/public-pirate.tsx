/**
 * Everyone can see each other's pirate. The look and the worn items are copied
 * to profiles.pirate (nothing else from the game state), and other people's
 * pirates are loaded in small batches so a list of avatars costs one request.
 */
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef } from 'react';

import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';

import { useGame } from './store';
import { cleanOutfit, defaultLook, outfitFromId, type PirateOutfit } from './wardrobe';

const pirateKey = (userId: string) => ['pirate', userId] as const;

/** The signed-in learner's pirate as it is drawn right now. */
export function useMyOutfit(): PirateOutfit {
  const { state } = useGame();
  const { user } = useSession();
  // Until the learner changes the look, every pirate gets its own one from the account id.
  const base = state.lookChosen || !user ? defaultLook : outfitFromId(user.id).look;
  return useMemo(
    () => ({ look: { ...base, ...(state.lookChosen ? state.look : {}) }, equipped: { ...state.equipped } }),
    [base, state.lookChosen, state.look, state.equipped],
  );
}

const pirateNames = ['Captain Coral', 'Captain Pepper', 'Captain Storm', 'Captain Pearl', 'Captain Anchor', 'Captain Ruby', 'Captain Wave', 'Captain Finn', 'Captain Salty', 'Captain Comet'];

/** A pirate name that stays the same for an account, until the learner chooses one. */
export function defaultPirateName(userId?: string) {
  if (!userId) return 'Captain Fabio';
  let hash = 0;
  for (let i = 0; i < userId.length; i++) hash = (hash * 33 + userId.charCodeAt(i)) >>> 0;
  return pirateNames[hash % pirateNames.length];
}

/** The name the learner gave their pirate, or their own default pirate name. */
export function usePirateName() {
  const { state } = useGame();
  const { user } = useSession();
  return state.pirateName || defaultPirateName(user?.id);
}

/** Copies the own pirate to the profile a moment after it changed. */
export function PirateSync() {
  const { user } = useSession();
  const outfit = useMyOutfit();
  const queryClient = useQueryClient();
  const sent = useRef<string | null>(null);
  const json = JSON.stringify(outfit);

  useEffect(() => {
    if (!user || sent.current === `${user.id}:${json}`) return;
    const timer = setTimeout(async () => {
      const { error } = await supabase.from('profiles').update({ pirate: JSON.parse(json) }).eq('id', user.id);
      if (!error) {
        sent.current = `${user.id}:${json}`;
        queryClient.setQueryData(pirateKey(user.id), JSON.parse(json));
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [user, json, queryClient]);

  return null;
}

type Waiter = { resolve: (value: PirateOutfit | null) => void; reject: (error: unknown) => void };
let queue = new Map<string, Waiter[]>();
let timer: ReturnType<typeof setTimeout> | undefined;

function loadPirate(userId: string) {
  return new Promise<PirateOutfit | null>((resolve, reject) => {
    queue.set(userId, [...(queue.get(userId) ?? []), { resolve, reject }]);
    timer ??= setTimeout(flush, 20);
  });
}

async function flush() {
  const batch = queue;
  queue = new Map();
  timer = undefined;
  const ids = [...batch.keys()];
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    try {
      const { data, error } = await supabase.from('profiles').select('id, pirate').in('id', chunk);
      if (error) throw error;
      const found = new Map((data ?? []).map((row) => [row.id, cleanOutfit(row.pirate)]));
      chunk.forEach((id) => batch.get(id)?.forEach((waiter) => waiter.resolve(found.get(id) ?? null)));
    } catch (error) {
      chunk.forEach((id) => batch.get(id)?.forEach((waiter) => waiter.reject(error)));
    }
  }
}

/**
 * Someone's pirate. People who never dressed theirs get a stable default pirate
 * derived from their id, so every profile has one.
 */
export function usePirateOf(userId?: string | null): PirateOutfit | null {
  const { user } = useSession();
  const mine = useMyOutfit();
  const isMe = !!userId && userId === user?.id;
  const query = useQuery({
    queryKey: pirateKey(userId ?? ''),
    queryFn: () => loadPirate(userId!),
    enabled: !!userId && !isMe,
    staleTime: 5 * 60_000,
  });
  if (!userId) return null;
  if (isMe) return mine;
  return query.data ?? outfitFromId(userId);
}
