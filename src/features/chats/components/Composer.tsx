import { SendHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Button } from '@/components/ui/Button'
import type { ChatMessage } from '../types'

const MAX_LENGTH = 5000

interface ComposerProps {
  channelName: string
  replyTo: ChatMessage | null
  isSending: boolean
  onCancelReply: () => void
  onSend: (text: string) => Promise<unknown>
}

export function Composer({
  channelName,
  replyTo,
  isSending,
  onCancelReply,
  onSend,
}: ComposerProps) {
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (replyTo) inputRef.current?.focus()
  }, [replyTo])

  const submit = async (event?: FormEvent) => {
    event?.preventDefault()
    const text = draft.trim()
    if (!text || isSending) return
    try {
      await onSend(text)
      setDraft('')
    } catch {
      // The error toast comes from the mutation; keep the draft so nothing is lost.
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void submit()
    }
  }

  return (
    <form onSubmit={submit} className="bg-surface shadow-pop rounded-2xl p-3">
      {replyTo && (
        <div className="bg-canvas border-primary-500 mb-2 flex items-start gap-2 rounded-lg border-l-2 px-3 py-2 text-xs">
          <div className="min-w-0 flex-1">
            <p className="text-heading font-medium">Replying to {replyTo.sender.name}</p>
            <p className="text-subtle truncate">{replyTo.text}</p>
          </div>
          <button
            type="button"
            onClick={onCancelReply}
            aria-label="Cancel reply"
            className="text-subtle hover:text-heading"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
      <textarea
        ref={inputRef}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={2}
        maxLength={MAX_LENGTH}
        placeholder={`Message ${channelName}…`}
        aria-label="Message"
        className="placeholder:text-subtle text-heading w-full resize-none bg-transparent px-1 text-sm outline-none"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-muted hidden text-[11px] sm:inline">
          Enter to send · Shift + Enter for a new line
        </span>
        <Button
          type="submit"
          size="sm"
          isLoading={isSending}
          disabled={!draft.trim()}
          rightIcon={<SendHorizontal className="size-4" />}
          className="ml-auto h-9 px-4"
        >
          Submit
        </Button>
      </div>
    </form>
  )
}
