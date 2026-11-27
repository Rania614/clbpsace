import { Bot, SendHorizontal } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/cn'
import { useAssistantChat } from '../hooks'

export function AskAiCard() {
  const { turns, ask, isThinking } = useAssistantChat()
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [turns.length, isThinking])

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    const query = draft.trim()
    if (!query || isThinking) return
    ask(query)
    setDraft('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <Card className="from-primary-50/60 to-surface min-h-[414px] bg-gradient-to-b">
      <h2 className="text-heading text-lg font-semibold sm:text-xl">Ask AI</h2>

      <div ref={listRef} className="my-4 flex max-h-56 flex-1 flex-col gap-3 overflow-y-auto">
        {turns.length === 0 ? (
          <div className="m-auto flex flex-col items-center gap-3 text-center">
            <span className="bg-primary-50 text-primary-500 grid size-12 place-items-center rounded-2xl">
              <Bot className="size-7" />
            </span>
            <p className="text-heading text-base">ask me anything about…</p>
          </div>
        ) : (
          turns.map((turn) => (
            <p
              key={turn.id}
              className={cn(
                'max-w-[90%] rounded-2xl px-3 py-2 text-sm whitespace-pre-line',
                turn.role === 'user'
                  ? 'bg-primary-500 self-end text-white'
                  : 'bg-surface text-heading shadow-card self-start',
                turn.isError && 'text-danger-500',
              )}
            >
              {turn.text}
            </p>
          ))
        )}
        {isThinking && (
          <span className="text-subtle flex items-center gap-2 self-start text-xs">
            <Spinner className="size-3.5" /> Thinking…
          </span>
        )}
      </div>

      <form onSubmit={submit} className="bg-canvas relative rounded-2xl p-3">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          placeholder="ask me anything about…"
          aria-label="Ask the AI assistant"
          className="placeholder:text-heading w-full resize-none bg-transparent pr-8 text-xs outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isThinking}
          aria-label="Send question"
          className="text-heading hover:text-primary-500 disabled:text-muted absolute right-3 bottom-3"
        >
          <SendHorizontal className="size-5" />
        </button>
      </form>
    </Card>
  )
}
