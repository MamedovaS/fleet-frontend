import { useQuery } from '@tanstack/react-query'
import { notificationsApi } from '../api/notifications'
import { queryKeys } from './queryKeys'
import { useAction } from './useCrud'

const UNREAD_POLL_MS = 60_000

/** Unread notifications counter, polled every 60 seconds (header bell). */
export function useUnreadCount(enabled = true) {
  return useQuery({
    queryKey: [queryKeys.notifications, 'unread-count'],
    queryFn: notificationsApi.unreadCount,
    refetchInterval: UNREAD_POLL_MS,
    enabled,
  })
}

export function useNotificationsList(unreadOnly: boolean) {
  return useQuery({
    queryKey: [queryKeys.notifications, 'list', { unreadOnly }],
    queryFn: () => notificationsApi.list({ unread_only: unreadOnly }),
  })
}

export function useNotificationActions() {
  const invalidate = [queryKeys.notifications]

  const markRead = useAction((id: number) => notificationsApi.markRead(id), {
    invalidate,
    toastOnError: true,
  })
  const markAllRead = useAction(() => notificationsApi.markAllRead(), {
    invalidate,
    successMessage: 'Усі сповіщення позначено як прочитані',
    toastOnError: true,
  })
  const check = useAction(() => notificationsApi.check(), { invalidate, toastOnError: true })

  return { markRead, markAllRead, check }
}
