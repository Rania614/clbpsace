import { apiClient, request } from '@/lib/api/client'

export async function getUnreadNotificationsCount() {
  const data = await request<{ unread_count: number }>(apiClient.get('/notifications/unread-count'))
  return data.unread_count
}
