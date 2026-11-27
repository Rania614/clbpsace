import type { Meeting, MeetingStatus, MeetingSummary, Participant } from './types'

interface RawParticipant {
  id: number
  name: string
  email: string
  avatar_url: string | null
  job_title: string | null
  attended: boolean
}

export interface RawMeeting {
  id: number
  title: string
  description: string | null
  meeting_date: string
  start_time: string
  end_time: string
  meeting_link: string | null
  status: string
  project: { id: number; name: string } | null
  creator: { id: number; name: string } | null
  participants?: RawParticipant[]
}

type RawActionItem = string | { title?: string; task?: string; description?: string }

export interface RawMeetingSummary {
  summary?: string | null
  content?: string | null
  decisions_made?: string[] | null
  action_items?: RawActionItem[] | null
}

const statuses: MeetingStatus[] = ['Scheduled', 'Cancelled', 'Completed']

function toStatus(value: string): MeetingStatus {
  return statuses.find((status) => status.toLowerCase() === value?.toLowerCase()) ?? 'Scheduled'
}

function toParticipant(raw: RawParticipant): Participant {
  return {
    id: raw.id,
    name: raw.name,
    email: raw.email,
    avatarUrl: raw.avatar_url,
    jobTitle: raw.job_title,
    attended: Boolean(raw.attended),
  }
}

export function toMeeting(raw: RawMeeting): Meeting {
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description ?? '',
    date: raw.meeting_date,
    startTime: raw.start_time,
    endTime: raw.end_time,
    link: raw.meeting_link,
    status: toStatus(raw.status),
    project: raw.project,
    creator: raw.creator,
    participants: (raw.participants ?? []).map(toParticipant),
  }
}

function actionItemText(item: RawActionItem) {
  if (typeof item === 'string') return item
  return item.title ?? item.task ?? item.description ?? ''
}

export function toMeetingSummary(raw: RawMeetingSummary): MeetingSummary {
  return {
    summary: raw.summary ?? raw.content ?? '',
    decisions: (raw.decisions_made ?? []).filter(Boolean),
    actionItems: (raw.action_items ?? []).map(actionItemText).filter(Boolean),
  }
}
