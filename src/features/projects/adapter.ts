import { toPriority } from '@/lib/priority'
import {
  projectStatuses,
  type Person,
  type ProjectOverview,
  type ProjectRow,
  type ProjectStatus,
  type ProjectTeam,
  type TeamOption,
} from './types'

export interface RawTeam {
  id: number
  name: string
}

export interface RawProject {
  id: number
  name: string
  description: string | null
  start_date: string | null
  deadline: string | null
  status: string
  priority: string
  progress_percentage: number
  files_count: number
  teams: RawTeam[]
}

/** Accepts "in_progress", "In Progress" or "in progress". */
export function toProjectStatus(value: string): ProjectStatus {
  const normalized = value.replace(/_/g, ' ').toLowerCase()
  return projectStatuses.find((status) => status.toLowerCase() === normalized) ?? 'Pending'
}

export const toTeamOption = ({ id, name }: RawTeam): TeamOption => ({ id, name })

export const toProjectRow = (project: RawProject): ProjectRow => ({
  id: project.id,
  name: project.name,
  startDate: project.start_date,
  deadline: project.deadline,
  status: toProjectStatus(project.status),
  priority: toPriority(project.priority),
  progress: project.progress_percentage,
  filesCount: project.files_count,
  teams: project.teams.map(toTeamOption),
})

interface RawPerson {
  id: number
  name: string
  avatar_url: string | null
}

export interface RawProjectOverview {
  id: number
  name: string
  description: string | null
  status: string
  priority: string
  progress_percentage: number
  due_date_indicator: {
    start_date: string | null
    deadline: string | null
    total_days: number
    days_remaining: number
    is_overdue: boolean
  }
  tasks_statistics: {
    total: number
    pending: number
    in_progress: number
    in_review: number
    completed: number
  }
  counts: { files: number; meetings: number; teams: number }
  direct_members: (RawPerson & { job_title: string | null; role: string })[]
  chart: {
    data: { month: string; is_future: boolean; created_tasks: number; completed_tasks: number }[]
  }
}

export interface RawProjectTeam {
  id: number
  name: string
  completion_percentage: number
  members: (RawPerson & {
    role_in_team: string
    is_leader: boolean
    tasks_completed: number
    tasks_total: number
    progress_percentage: number
  })[]
}

const toPerson = ({ id, name, avatar_url }: RawPerson): Person => ({
  id,
  name,
  avatarUrl: avatar_url,
})

export function toProjectOverview(raw: RawProjectOverview): ProjectOverview {
  const schedule = raw.due_date_indicator
  const tasks = raw.tasks_statistics

  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    status: toProjectStatus(raw.status),
    priority: toPriority(raw.priority),
    progress: raw.progress_percentage,
    schedule: {
      startDate: schedule.start_date,
      deadline: schedule.deadline,
      totalDays: schedule.total_days,
      daysRemaining: schedule.days_remaining,
      isOverdue: schedule.is_overdue,
    },
    tasks: {
      total: tasks.total,
      pending: tasks.pending,
      inProgress: tasks.in_progress,
      inReview: tasks.in_review,
      completed: tasks.completed,
    },
    counts: raw.counts,
    members: raw.direct_members.map((member) => ({
      ...toPerson(member),
      jobTitle: member.job_title,
      role: member.role,
    })),
    activity: raw.chart.data
      .filter((point) => !point.is_future)
      .map((point) => ({
        label: point.month,
        created: point.created_tasks,
        completed: point.completed_tasks,
      })),
  }
}

export const toProjectTeam = (raw: RawProjectTeam): ProjectTeam => ({
  id: raw.id,
  name: raw.name,
  progress: raw.completion_percentage,
  members: raw.members.map((member) => ({
    ...toPerson(member),
    role: member.role_in_team,
    isLeader: member.is_leader,
    completedTasks: member.tasks_completed,
    totalTasks: member.tasks_total,
    progress: member.progress_percentage,
  })),
})
