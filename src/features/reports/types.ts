import type { TaskActivityPoint } from '@/components/TaskActivityChart'
import type { Priority } from '@/lib/priority'

export const reportViews = [
  { value: 'projects', label: 'Projects' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'teams', label: 'Teams' },
  { value: 'me', label: 'My Performance' },
] as const

export type ReportView = (typeof reportViews)[number]['value']

export interface ProjectReportRow {
  id: number
  name: string
  status: string
  priority: Priority
  progress: number
  deadline: string | null
  isDelayed: boolean
  teamsCount: number
  tasksCount: number
  completedTasksCount: number
}

export interface ProjectsReport {
  summary: {
    total: number
    delayed: number
    completed: number
    onHold: number
    averageCompletion: number
  }
  projects: ProjectReportRow[]
  activity: TaskActivityPoint[]
}

export interface CountItem {
  label: string
  count: number
}

export interface TasksReport {
  summary: {
    total: number
    completed: number
    inProgress: number
    inReview: number
    pending: number
    overdue: number
    completionRate: number
    onTimeRate: number
  }
  byPriority: CountItem[]
  byStatus: CountItem[]
  activity: TaskActivityPoint[]
}

export interface TeamReportRow {
  id: number
  name: string
  description: string
  membersCount: number
  activeProjects: number
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  completionRate: number
  workloadShare: number
}

export interface TeamsReport {
  summary: { teams: number; members: number; assignedTasks: number }
  teams: TeamReportRow[]
}

export interface MyReport {
  user: { name: string; jobTitle: string | null; experience: number | null }
  tasks: {
    assigned: number
    completed: number
    inProgress: number
    pending: number
    overdue: number
    completionRate: number
    onTimeRate: number
  }
  meetings: { invited: number; attended: number; attendanceRate: number }
  files: { uploaded: number; size: string }
  productivity: { score: number; level: string }
  activity: TaskActivityPoint[]
}
