import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api/errors'
import {
  createMeeting,
  createTasksFromSummary,
  deleteMeeting,
  generateMeetingSummary,
  getMeeting,
  getMeetings,
  getMeetingSummary,
  updateAttendance,
} from './api'
import type { AttendanceEntry, MeetingFilters } from './types'

export const meetingKeys = {
  all: ['meetings'] as const,
  list: (filters: MeetingFilters) => [...meetingKeys.all, 'list', filters] as const,
  detail: (meetingId: number) => [...meetingKeys.all, 'detail', meetingId] as const,
  summary: (meetingId: number) => [...meetingKeys.detail(meetingId), 'summary'] as const,
}

export function useMeetings(filters: MeetingFilters) {
  return useQuery({
    queryKey: meetingKeys.list(filters),
    queryFn: () => getMeetings(filters),
    placeholderData: keepPreviousData,
  })
}

export function useMeeting(meetingId: number) {
  return useQuery({
    queryKey: meetingKeys.detail(meetingId),
    queryFn: () => getMeeting(meetingId),
  })
}

export function useMeetingSummary(meetingId: number) {
  return useQuery({
    queryKey: meetingKeys.summary(meetingId),
    queryFn: () => getMeetingSummary(meetingId),
  })
}

export function useCreateMeeting() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMeeting,
    onSuccess: () => {
      toast.success('Meeting scheduled')
      queryClient.invalidateQueries({ queryKey: meetingKeys.all })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

export function useDeleteMeeting() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteMeeting,
    onSuccess: () => {
      toast.success('Meeting deleted')
      queryClient.invalidateQueries({ queryKey: meetingKeys.all })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useUpdateAttendance(meetingId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (attendance: AttendanceEntry[]) => updateAttendance(meetingId, attendance),
    onSuccess: () => {
      toast.success('Attendance saved')
      queryClient.invalidateQueries({ queryKey: meetingKeys.all })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useGenerateSummary(meetingId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (transcript: string) => generateMeetingSummary(meetingId, transcript),
    onSuccess: (summary) => {
      queryClient.setQueryData(meetingKeys.summary(meetingId), summary)
      queryClient.invalidateQueries({ queryKey: meetingKeys.summary(meetingId) })
    },
  })
}

export function useCreateTasksFromSummary(meetingId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => createTasksFromSummary(meetingId),
    onSuccess: () => {
      toast.success('Tasks created from the action items')
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
