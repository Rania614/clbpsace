import { ListPlus, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ErrorState } from '@/components/ui/ErrorState'
import { FormAlert } from '@/components/ui/FormAlert'
import { Skeleton } from '@/components/ui/Skeleton'
import { TextareaField } from '@/components/ui/TextareaField'
import { getErrorMessage } from '@/lib/api/errors'
import { useCreateTasksFromSummary, useGenerateSummary, useMeetingSummary } from '../hooks'

const MIN_TRANSCRIPT = 30

interface MeetingSummaryPanelProps {
  meetingId: number
  canGenerate: boolean
}

function SummaryList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null

  return (
    <div>
      <h4 className="text-heading mb-2 text-sm font-medium">{title}</h4>
      <ul className="text-body list-disc space-y-1 pl-5 text-sm">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function MeetingSummaryPanel({ meetingId, canGenerate }: MeetingSummaryPanelProps) {
  const summary = useMeetingSummary(meetingId)
  const generate = useGenerateSummary(meetingId)
  const createTasks = useCreateTasksFromSummary(meetingId)
  const [transcript, setTranscript] = useState('')

  const transcriptTooShort = transcript.trim().length < MIN_TRANSCRIPT

  let content
  if (summary.isPending) {
    content = <Skeleton className="h-24" />
  } else if (summary.isError) {
    content = <ErrorState error={summary.error} onRetry={() => summary.refetch()} />
  } else if (summary.data) {
    const { summary: text, decisions, actionItems } = summary.data
    content = (
      <div className="space-y-4">
        {text && <p className="text-body text-sm whitespace-pre-line">{text}</p>}
        <SummaryList title="Decisions" items={decisions} />
        <SummaryList title="Action items" items={actionItems} />
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ListPlus className="size-4" />}
          isLoading={createTasks.isPending}
          onClick={() => createTasks.mutate()}
        >
          Create tasks from action items
        </Button>
      </div>
    )
  } else if (!canGenerate) {
    content = (
      <p className="text-subtle text-sm">
        You can generate an AI summary once the meeting has started.
      </p>
    )
  } else {
    content = (
      <form
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!transcriptTooShort) generate.mutate(transcript.trim())
        }}
      >
        <FormAlert message={generate.isError ? getErrorMessage(generate.error) : null} />
        <TextareaField
          label="Transcript or notes"
          rows={5}
          placeholder="Paste the meeting transcript or your notes and the AI will summarise them."
          value={transcript}
          onChange={(event) => setTranscript(event.target.value)}
        />
        <Button
          type="submit"
          size="sm"
          leftIcon={<Sparkles className="size-4" />}
          disabled={transcriptTooShort}
          isLoading={generate.isPending}
        >
          Generate summary
        </Button>
      </form>
    )
  }

  return (
    <section className="border-line rounded-xl border p-4">
      <h3 className="text-heading mb-3 flex items-center gap-2 font-semibold">
        <Sparkles className="text-primary-500 size-4" />
        AI Summary
      </h3>
      {content}
    </section>
  )
}
