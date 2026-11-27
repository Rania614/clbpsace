import type { TaskActivityPoint } from '@/components/TaskActivityChart'
import type { Priority } from '@/lib/priority'

export const projectStatuses = ['Pending', 'In Progress', 'On Hold', 'Completed'] as const

export type ProjectStatus = (typeof projectStatuses)[number]

export const projectSorts = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
] as const

export type ProjectSort = (typeof projectSorts)[number]['value']

export interface ProjectRow {
  id: number
  name: string
  startDate: string | null
  deadline: string | null
  status: ProjectStatus
  priority: Priority
  progress: number
  filesCount: number
  teams: TeamOption[]
}

export interface ProjectFilters {
  page: number
  search: string
  status: ProjectStatus | ''
  sort: ProjectSort
}

export interface TeamOption {
  id: number
  name: string
}

export interface CreateProjectInput {
  name: string
  description?: string
  priority: Priority
  start_date?: string
  deadline?: string
  teams: number[]
}

export interface Person {
  id: number
  name: string
  avatarUrl: string | null
}

export interface ProjectMember extends Person {
  jobTitle: string | null
  role: string
}

export interface ProjectTaskStats {
  total: number
  pending: number
  inProgress: number
  inReview: number
  completed: number
}

export interface ProjectOverview {
  id: number
  name: string
  description: string | null
  status: ProjectStatus
  priority: Priority
  progress: number
  schedule: {
    startDate: string | null
    deadline: string | null
    totalDays: number
    daysRemaining: number
    isOverdue: boolean
  }
  tasks: ProjectTaskStats
  counts: { files: number; meetings: number; teams: number }
  members: ProjectMember[]
  activity: TaskActivityPoint[]
}

export interface TeamMemberProgress extends Person {
  role: string
  isLeader: boolean
  completedTasks: number
  totalTasks: number
  progress: number
}

export interface ProjectTeam {
  id: number
  name: string
  progress: number
  members: TeamMemberProgress[]
}
