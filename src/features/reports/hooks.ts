import { useQuery } from '@tanstack/react-query'
import { getMyReport, getProjectsReport, getTasksReport, getTeamsReport } from './api'

export const reportKeys = {
  all: ['reports'] as const,
  projects: ['reports', 'projects'] as const,
  tasks: ['reports', 'tasks'] as const,
  teams: ['reports', 'teams'] as const,
  me: ['reports', 'me'] as const,
}

export const useProjectsReport = () =>
  useQuery({ queryKey: reportKeys.projects, queryFn: getProjectsReport })

export const useTasksReport = () =>
  useQuery({ queryKey: reportKeys.tasks, queryFn: getTasksReport })

export const useTeamsReport = () =>
  useQuery({ queryKey: reportKeys.teams, queryFn: getTeamsReport })

export const useMyReport = () => useQuery({ queryKey: reportKeys.me, queryFn: getMyReport })
