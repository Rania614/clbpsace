import type { TaskActivityPoint } from '@/components/TaskActivityChart'
import type { Priority } from '@/lib/priority'

export interface TaskStat {
  count: number
  total: number
  percentage: number
}

export interface DashboardStats {
  pending: TaskStat
  inProgress: TaskStat
  completed: TaskStat
  completionRate: number
}

export interface ProjectProgress {
  id: number
  name: string
  progress: number
  completedTasks: number
  totalTasks: number
}

export interface RecentFile {
  id: number
  name: string
  uploadedBy: string
  uploadedAt: string
}

export interface Person {
  id: number
  name: string
  avatarUrl: string | null
}

export interface TaskSummary {
  id: number
  name: string
  priority: Priority
  status: string
  dueDate: string | null
  projectName: string | null
  assignee: Person | null
}

export interface TeamSummary {
  id: number
  name: string
  membersCount: number
  projectsCount: number
}

export interface MeetingSummary {
  id: number
  title: string
  date: string
  startTime: string
  endTime: string
  link: string | null
  participants: Person[]
}

export interface DashboardData {
  stats: DashboardStats
  timeline: TaskActivityPoint[]
  activeProjects: ProjectProgress[]
  recentFiles: RecentFile[]
  tasks: TaskSummary[]
  teams: TeamSummary[]
  upcomingMeetings: MeetingSummary[]
}
