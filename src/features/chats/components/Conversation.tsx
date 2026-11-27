import { ArrowLeft, ExternalLink, MessagesSquare } from 'lucide-react'
import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/features/auth'
import { formatDayHeading } from '@/lib/format'
import {
  useDeleteMessage,
  useEditMessage,
  useMarkRead,
  useMessages,
  useSendMessage,
} from '../hooks'
import type { ChatMessage } from '../types'
import { Composer } from './Composer'
import { MessageBubble } from './MessageBubble'

const GROUP_WINDOW_MS = 5 * 60_000

/** Consecutive messages from the same person a few minutes apart share one avatar. */
function startsGroup(message: ChatMessage, previous: ChatMessage | undefined) {
  if (!previous || previous.sender.id !== message.sender.id) return true
  return (
    new Date(message.createdAt).getTime() - new Date(previous.createdAt).getTime() > GROUP_WINDOW_MS
  )
}

interface ConversationProps {
  projectId: number
  channelName: string
}

export function Conversation({ projectId, channelName }: ConversationProps) {
  const { user } = useAuth()
  const {
    messages,
    isPending,
    isError,
    error,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useMessages(projectId)
  const send = useSendMessage(projectId)
  const edit = useEditMessage(projectId)
  const remove = useDeleteMessage(projectId)
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null)
  const [messageToDelete, setMessageToDelete] = useState<ChatMessage | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const lastMessageId = messages.at(-1)?.id

  useMarkRead(projectId)

  useEffect(() => {
    const list = scrollRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [lastMessageId])

  const handleSend = (text: string) =>
    send.mutateAsync({ message: text, parent_id: replyTo?.id }).then(() => setReplyTo(null))

  return (
    <section
      aria-label={`${channelName} chat`}
      className="bg-canvas flex h-full min-h-0 flex-col rounded-2xl"
    >
      <header className="bg-surface shadow-card flex items-center gap-3 rounded-2xl px-4 py-3">
        <Link
          to="/chats"
          aria-label="Back to chats"
          className="hover:bg-canvas -ml-1 grid size-9 place-items-center rounded-full lg:hidden"
        >
          <ArrowLeft className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <h2 className="text-heading truncate text-lg font-semibold">{channelName}</h2>
          <p className="text-subtle text-xs">Public Channel</p>
        </div>
        <Link
          to={`/projects/${projectId}`}
          className="text-primary-500 flex shrink-0 items-center gap-1 text-xs font-medium hover:underline"
        >
          Open project
          <ExternalLink className="size-3.5" />
        </Link>
      </header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-1 py-4 sm:px-3">
        {isPending ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="ml-auto h-12 w-1/2" />
            <Skeleton className="h-16 w-3/5" />
          </div>
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : messages.length === 0 ? (
          <EmptyState
            icon={<MessagesSquare />}
            title="No messages yet"
            description={`Start the conversation in ${channelName}.`}
            className="h-full"
          />
        ) : (
          <div className="space-y-1.5">
            {hasNextPage && (
              <div className="pb-2 text-center">
                <Button
                  variant="neutral"
                  size="sm"
                  isLoading={isFetchingNextPage}
                  onClick={() => fetchNextPage()}
                >
                  Load earlier messages
                </Button>
              </div>
            )}
            {messages.map((message, index) => {
              const previous = messages[index - 1]
              const day = formatDayHeading(message.createdAt)
              const isNewDay = !previous || formatDayHeading(previous.createdAt) !== day
              return (
                <Fragment key={message.id}>
                  {isNewDay && (
                    <p className="text-subtle py-3 text-center text-xs font-medium">{day}</p>
                  )}
                  <div className={startsGroup(message, previous) ? 'pt-2' : undefined}>
                    <MessageBubble
                      message={message}
                      isOwn={message.sender.id === user?.id}
                      showSender={isNewDay || startsGroup(message, previous)}
                      onReply={() => setReplyTo(message)}
                      onEdit={(text) => edit.mutate({ id: message.id, text })}
                      onDelete={() => setMessageToDelete(message)}
                    />
                  </div>
                </Fragment>
              )
            })}
          </div>
        )}
      </div>

      <Composer
        channelName={channelName}
        replyTo={replyTo}
        isSending={send.isPending}
        onCancelReply={() => setReplyTo(null)}
        onSend={handleSend}
      />

      <ConfirmDialog
        open={messageToDelete !== null}
        title="Delete message?"
        description="This message will be removed for everyone in the channel."
        isLoading={remove.isPending}
        onCancel={() => setMessageToDelete(null)}
        onConfirm={() =>
          messageToDelete &&
          remove.mutate(messageToDelete.id, { onSettled: () => setMessageToDelete(null) })
        }
      />
    </section>
  )
}
