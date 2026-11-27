import { apiClient, request } from '@/lib/api/client'
import { toPage } from '@/lib/api/pagination'
import type { Paginator } from '@/lib/api/types'
import { toChatMessage, type RawMessage } from './adapter'
import type { SendMessageInput } from './types'

const PAGE_SIZE = 30

/** Returns one page of messages, newest first, as the API sends them. */
export async function getMessages(projectId: number, page: number) {
  const response = await request<Paginator<RawMessage>>(
    apiClient.get(`/projects/${projectId}/messages`, { params: { page, per_page: PAGE_SIZE } }),
  )
  return toPage(response, toChatMessage)
}

export function sendMessage(projectId: number, input: SendMessageInput) {
  return request<unknown>(apiClient.post(`/projects/${projectId}/messages`, input))
}

export function editMessage(messageId: number, message: string) {
  return request<unknown>(apiClient.patch(`/messages/${messageId}`, { message }))
}

export function deleteMessage(messageId: number) {
  return request<null>(apiClient.delete(`/messages/${messageId}`))
}

export function markMessagesRead(projectId: number) {
  return request<null>(apiClient.post(`/projects/${projectId}/messages/mark-read`))
}
