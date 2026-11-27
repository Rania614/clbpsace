import { apiClient, request } from '@/lib/api/client'
import { ApiError } from '@/lib/api/errors'
import { toPage } from '@/lib/api/pagination'
import type { Paginator } from '@/lib/api/types'
import { toMeeting, toMeetingSummary, type RawMeeting, type RawMeetingSummary } from './adapter'
import type { AttendanceEntry, CreateMeetingInput, MeetingFilters } from './types'

const PAGE_SIZE = 9

export async function getMeetings({ timeFilter, projectId, page }: MeetingFilters) {
  const response = await request<Paginator<RawMeeting>>(
    apiClient.get('/meetings', {
      params: {
        time_filter: timeFilter,
        project_id: projectId ?? undefined,
        page,
        per_page: PAGE_SIZE,
      },
    }),
  )
  return toPage(response, toMeeting)
}

export async function getMeeting(meetingId: number) {
  const raw = await request<RawMeeting>(apiClient.get(`/meetings/${meetingId}`))
  return toMeeting(raw)
}

export function createMeeting(input: CreateMeetingInput) {
  return request<RawMeeting>(apiClient.post('/meetings', input))
}

export function deleteMeeting(meetingId: number) {
  return apiClient.delete(`/meetings/${meetingId}`)
}

export function updateAttendance(meetingId: number, attendance: AttendanceEntry[]) {
  return apiClient.patch(`/meetings/${meetingId}/attendance`, { attendance })
}

/** Resolves to `null` when the meeting has no summary yet. */
export async function getMeetingSummary(meetingId: number) {
  try {
    const raw = await request<RawMeetingSummary | null>(
      apiClient.get(`/meetings/${meetingId}/summary`),
    )
    return raw ? toMeetingSummary(raw) : null
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export async function generateMeetingSummary(meetingId: number, transcript: string) {
  const raw = await request<RawMeetingSummary>(
    apiClient.post(`/meetings/${meetingId}/summary/generate`, { transcript }),
  )
  return toMeetingSummary(raw)
}

export function createTasksFromSummary(meetingId: number) {
  return apiClient.post(`/meetings/${meetingId}/summary/create-tasks`, {
    default_priority: 'Medium',
  })
}
