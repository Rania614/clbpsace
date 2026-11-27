import { CalendarDays } from 'lucide-react'
import { AvatarGroup } from '@/components/ui/Avatar'
import { Card, CardHeader, CardLink } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatDayLabel, formatTime } from '@/lib/format'
import type { MeetingSummary } from '../types'

export function UpcomingMeetingsCard({ meetings }: { meetings: MeetingSummary[] }) {
  return (
    <Card>
      <CardHeader title="Upcoming meetings" action={<CardLink to="/meetings" />} />
      {meetings.length === 0 ? (
        <EmptyState icon={<CalendarDays />} title="No meetings scheduled" />
      ) : (
        <ul className="space-y-3">
          {meetings.slice(0, 3).map((meeting) => (
            <li key={meeting.id} className="border-line rounded-xl border p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-heading line-clamp-2 text-sm">{meeting.title}</p>
                <span className="text-heading flex shrink-0 items-center gap-1.5 text-xs">
                  {formatDayLabel(meeting.date)}
                  <CalendarDays className="text-subtle size-4" />
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <AvatarGroup people={meeting.participants} />
                <span className="text-heading flex items-center gap-2 text-xs">
                  {formatTime(meeting.startTime)} - {formatTime(meeting.endTime)}
                  {meeting.link && (
                    <a
                      href={meeting.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary-500 font-medium hover:underline"
                    >
                      Join
                    </a>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
