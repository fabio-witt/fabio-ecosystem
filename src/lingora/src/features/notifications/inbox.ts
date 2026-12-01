import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useDeviceState } from '@/lib/device-state';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/providers/session-provider';

const key = (userId?: string) => ['activity-inbox', userId] as const;

export type InboxKind = 'message' | 'reply' | 'forum' | 'like' | 'follow' | 'duel';
export type InboxItem = {
  kind: InboxKind; target_id: string; updated_at: string; read_at: string | null;
  actor: { id: string; name: string; avatar_url: string | null } | null;
};

export function useNotificationPreferences() {
  const { user } = useSession();
  return useDeviceState(user?.id, 'notifications', { messages: true, replies: true, reminderHour: null as number | null });
}

/**
 * The bell's inbox: messages, replies, forum answers, likes, new followers and
 * duel challenges, newest first, with who did it.
 */
export function useActivityInbox() {
  const { user } = useSession();
  const [preferences] = useNotificationPreferences();
  return useQuery({
    queryKey: [...key(user?.id), preferences.messages, preferences.replies],
    enabled: !!user && (preferences.messages || preferences.replies),
    refetchInterval: 60_000,
    queryFn: async (): Promise<InboxItem[]> => {
      const kinds = [
        ...(preferences.messages ? ['message'] : []),
        ...(preferences.replies ? ['reply', 'forum', 'like', 'follow', 'duel'] : []),
      ];
      const { data, error } = await supabase.from('activity_inbox').select('kind, target_id, updated_at, read_at, actor_id')
        .eq('user_id', user!.id).in('kind', kinds).order('updated_at', { ascending: false }).limit(40);
      if (error) throw new Error(error.message);
      const ids = [...new Set(data.map((row) => row.actor_id))];
      const { data: people } = ids.length
        ? await supabase.from('profiles').select('id, full_name, username, avatar_url').in('id', ids)
        : { data: [] };
      const byId = new Map((people ?? []).map((person) => [person.id, person]));
      return data.map(({ actor_id: actorId, ...row }) => {
        const person = byId.get(actorId);
        return {
          ...row,
          kind: row.kind as InboxKind,
          actor: person ? { id: person.id, name: person.full_name || person.username || '', avatar_url: person.avatar_url } : null,
        };
      });
    },
  });
}

/** Number of unread items for the red badge on the bell. */
export function useUnreadActivity() {
  const inbox = useActivityInbox();
  return inbox.data?.filter((item) => !item.read_at).length ?? 0;
}

export function useReadInboxActivity() {
  const client = useQueryClient();
  const { user } = useSession();
  return useMutation({
    mutationFn: async ({ kind, targetId, updatedAt }: { kind: string; targetId: string; updatedAt: string }) => {
      const { error } = await supabase.from('activity_inbox').update({ read_at: new Date().toISOString() })
        .eq('user_id', user!.id).eq('kind', kind).eq('target_id', targetId).eq('updated_at', updatedAt);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: key(user?.id) }),
  });
}

export function useReadAllActivity() {
  const client = useQueryClient();
  const { user } = useSession();
  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('activity_inbox').update({ read_at: new Date().toISOString() })
        .eq('user_id', user!.id).is('read_at', null);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: key(user?.id) }),
  });
}
