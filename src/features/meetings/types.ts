export const timeFilters = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
] as const

export type TimeFilter = (typeof timeFilters)[number]['value']

export type MeetingStatus = 'Scheduled' | 'Cancelled' | 'Completed'

export interface Participant {
  id: number
  name: string
  email: string
  avatarUrl: string | null
  jobTitle: string | null
  attended: boolean
}

export interface Meeting {
  id: number
  title: string
  description: string
  date: string
  startTime: string
  endTime: string
  link: string | null
  status: MeetingStatus
  project: { id: number; name: string } | null
  creator: { id: number; name: string } | null
  participants: Participant[]
}

export interface MeetingFilters {
  timeFilter: TimeFilter
  projectId: number | null
  page: number
}

export interface MeetingSummary {
  summary: string
  decisions: string[]
  actionItems: string[]
}

export interface CreateMeetingInput {
  project_id: number
  title: string
  description?: string
  meeting_date: string
  start_time: string
  end_time: string
  meeting_link?: string
  participants: number[]
}

export interface AttendanceEntry {
  user_id: number
  attended: boolean
}
