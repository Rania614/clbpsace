import { parseDate } from '@/lib/format'
import type { Meeting } from './types'

function at(date: string, time: string) {
  const day = parseDate(date)
  if (!day) return null
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  day.setHours(hours, minutes, 0, 0)
  return day
}

export type MeetingPhase = 'cancelled' | 'live' | 'upcoming' | 'ended'

export function getMeetingPhase(meeting: Meeting, now = new Date()): MeetingPhase {
  if (meeting.status === 'Cancelled') return 'cancelled'

  const start = at(meeting.date, meeting.startTime)
  const end = at(meeting.date, meeting.endTime)
  if (!start || !end) return 'upcoming'
  if (end <= start) end.setDate(end.getDate() + 1)
  if (now >= end) return 'ended'
  return now >= start ? 'live' : 'upcoming'
}

const fullDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export function formatMeetingDate(value: string) {
  const date = parseDate(value)
  return date ? fullDate.format(date) : ''
}
