import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api/errors'
import { deleteMessage, editMessage, getMessages, markMessagesRead, sendMessage } from './api'
import type { SendMessageInput } from './types'

const POLL_INTERVAL_MS = 10_000

export const chatKeys = {
  all: ['chats'] as const,
  messages: (projectId: number) => [...chatKeys.all, 'messages', projectId] as const,
}

/** Messages in reading order (oldest first), with older pages loaded on demand. */
export function useMessages(projectId: number) {
  const query = useInfiniteQuery({
    queryKey: chatKeys.messages(projectId),
    queryFn: ({ pageParam }) => getMessages(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    refetchInterval: POLL_INTERVAL_MS,
  })

  const messages = useMemo(
    () => (query.data?.pages ?? []).flatMap((page) => page.items).reverse(),
    [query.data],
  )

  return { ...query, messages }
}

export function useMarkRead(projectId: number) {
  const queryClient = useQueryClient()

  useEffect(() => {
    markMessagesRead(projectId)
      .then(() => queryClient.invalidateQueries({ queryKey: ['notifications'] }))
      .catch(() => undefined)
  }, [projectId, queryClient])
}

function useRefreshMessages(projectId: number) {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: chatKeys.messages(projectId) })
}

export function useSendMessage(projectId: number) {
  const refresh = useRefreshMessages(projectId)

  return useMutation({
    mutationFn: (input: SendMessageInput) => sendMessage(projectId, input),
    onSuccess: refresh,
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useEditMessage(projectId: number) {
  const refresh = useRefreshMessages(projectId)

  return useMutation({
    mutationFn: ({ id, text }: { id: number; text: string }) => editMessage(id, text),
    onSuccess: refresh,
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useDeleteMessage(projectId: number) {
  const refresh = useRefreshMessages(projectId)

  return useMutation({
    mutationFn: (messageId: number) => deleteMessage(messageId),
    onSuccess: () => {
      toast.success('Message deleted')
      refresh()
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
