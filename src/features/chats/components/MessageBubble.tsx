import { Pencil, Reply, Trash2 } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/lib/cn'
import { formatTime } from '@/lib/format'
import type { ChatMessage } from '../types'

interface MessageBubbleProps {
  message: ChatMessage
  isOwn: boolean
  showSender: boolean
  onReply: () => void
  onEdit: (text: string) => void
  onDelete: () => void
}

export function MessageBubble({
  message,
  isOwn,
  showSender,
  onReply,
  onEdit,
  onDelete,
}: MessageBubbleProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(message.text)

  const saveEdit = () => {
    const text = draft.trim()
    if (text && text !== message.text) onEdit(text)
    setIsEditing(false)
  }

  const handleEditKeys = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      saveEdit()
    }
    if (event.key === 'Escape') {
      setDraft(message.text)
      setIsEditing(false)
    }
  }

  const actionButton =
    'text-subtle hover:text-heading hover:bg-canvas grid size-7 place-items-center rounded-full'

  return (
    <div className={cn('group flex items-end gap-2', isOwn && 'flex-row-reverse')}>
      <span className="w-8 shrink-0">
        {showSender && (
          <Avatar name={message.sender.name} src={message.sender.avatarUrl} size="sm" />
        )}
      </span>

      <div
        className={cn(
          'flex max-w-[80%] flex-col sm:max-w-[65%]',
          isOwn ? 'items-end' : 'items-start',
        )}
      >
        {showSender && !isOwn && (
          <span className="text-subtle mb-1 px-1 text-xs">{message.sender.name}</span>
        )}

        <div
          className={cn(
            'rounded-2xl px-3 py-2 text-sm',
            isOwn
              ? 'bg-primary-500 rounded-br-md text-white'
              : 'bg-surface text-heading border-line rounded-bl-md border',
          )}
        >
          {message.replyTo && (
            <div
              className={cn(
                'mb-2 rounded-lg border-l-2 px-2 py-1 text-xs',
                isOwn ? 'border-white/70 bg-white/15' : 'border-primary-500 bg-canvas',
              )}
            >
              <p className="font-medium">{message.replyTo.senderName}</p>
              <p className="line-clamp-2 opacity-80">{message.replyTo.text}</p>
            </div>
          )}

          {isEditing ? (
            <textarea
              autoFocus
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleEditKeys}
              onBlur={saveEdit}
              rows={2}
              aria-label="Edit message"
              className="text-heading w-64 max-w-full resize-none rounded-md bg-white/90 p-1 text-sm outline-none"
            />
          ) : (
            <p className="break-words whitespace-pre-line">{message.text}</p>
          )}

          <p className={cn('mt-1 text-right text-[10px]', isOwn ? 'text-white/75' : 'text-subtle')}>
            {message.isEdited && 'edited · '}
            {formatTime(message.createdAt)}
          </p>
        </div>
      </div>

      {!isEditing && (
        <div className="flex self-center opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button type="button" onClick={onReply} aria-label="Reply" className={actionButton}>
            <Reply className="size-4" />
          </button>
          {isOwn && (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                aria-label="Edit message"
                className={actionButton}
              >
                <Pencil className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={onDelete}
                aria-label="Delete message"
                className={actionButton}
              >
                <Trash2 className="size-3.5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
