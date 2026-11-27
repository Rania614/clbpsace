import { CalendarDays, Clock, FolderOpen } from 'lucide-react'
import { AvatarGroup } from '@/components/ui/Avatar'
import { formatTime } from '@/lib/format'
import { formatMeetingDate, getMeetingPhase } from '../timing'
import type { Meeting } from '../types'
import { JoinButton } from './JoinButton'
import { MeetingPhaseBadge } from './MeetingPhaseBadge'

interface MeetingCardProps {
  meeting: Meeting
  onOpen: (meetingId: number) => void
}

export function MeetingCard({ meeting, onOpen }: MeetingCardProps) {
  const phase = getMeetingPhase(meeting)

  return (
    <li>
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpen(meeting.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen(meeting.id)
          }
        }}
        className="rounded-card bg-surface shadow-card hover:ring-primary-500/30 focus-visible:ring-primary-500 flex h-full cursor-pointer flex-col gap-4 p-4 outline-none hover:ring-2 focus-visible:ring-2 sm:p-5"
      >
        <header className="flex items-start justify-between gap-3">
          <h2 className="text-heading line-clamp-2 min-w-0 font-semibold break-words">
            {meeting.title}
          </h2>
          <MeetingPhaseBadge phase={phase} />
        </header>

        {meeting.description && (
          <p className="text-body line-clamp-2 text-sm break-words">{meeting.description}</p>
        )}

        <dl className="text-body mt-auto space-y-2 text-xs">
          {meeting.project && (
            <div className="flex items-center gap-2">
              <dt className="sr-only">Project</dt>
              <FolderOpen className="text-subtle size-4 shrink-0" />
              <dd className="truncate">{meeting.project.name}</dd>
            </div>
          )}
          <div className="flex items-center gap-2">
            <dt className="sr-only">Date</dt>
            <CalendarDays className="text-subtle size-4 shrink-0" />
            <dd>{formatMeetingDate(meeting.date)}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">Time</dt>
            <Clock className="text-subtle size-4 shrink-0" />
            <dd>
              {formatTime(meeting.startTime)} – {formatTime(meeting.endTime)}
            </dd>
          </div>
        </dl>

        <footer className="border-line-soft flex items-center justify-between gap-3 border-t pt-4">
          {meeting.participants.length > 0 ? (
            <AvatarGroup people={meeting.participants} max={4} />
          ) : (
            <span className="text-subtle text-xs">No participants</span>
          )}
          <JoinButton link={meeting.link} phase={phase} />
        </footer>
      </article>
    </li>
  )
}
