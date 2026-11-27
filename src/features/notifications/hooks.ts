import { useQuery } from '@tanstack/react-query'
import { getUnreadNotificationsCount } from './api'

export const notificationKeys = {
  all: ['notifications'] as const,
  unreadCount: () => [...notificationKeys.all, 'unread-count'] as const,
}

const UNREAD_POLL_INTERVAL_MS = 60_000

export function useUnreadNotificationsCount() {
  return useQuery({
    queryKey: notificationKeys.unreadCount(),
    queryFn: getUnreadNotificationsCount,
    refetchInterval: UNREAD_POLL_INTERVAL_MS,
  })
}
