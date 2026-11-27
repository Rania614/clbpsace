import type { TaskActivityPoint } from '@/components/TaskActivityChart'
import { priorities, toPriority } from '@/lib/priority'
import type { MyReport, ProjectsReport, TasksReport, TeamsReport } from './types'

interface RawChartPoint {
  month: string
  is_future: boolean
  [series: string]: string | number | boolean
}

interface RawChart {
  data: RawChartPoint[]
}

export interface RawProjectsReport {
  summary: {
    total_projects: number
    active_projects: number
    delayed_projects: number
    completed_projects: number
    on_hold_projects: number
    average_completion_rate: number
  }
  projects: {
    id: number
    name: string
    status: string
    priority: string
    progress_percentage: number
    deadline: string | null
    is_delayed: boolean
    teams_count: number
    tasks_count: number
    completed_tasks_count: number
  }[]
  chart: RawChart
}

export interface RawTasksReport {
  summary: {
    total_tasks: number
    completed_tasks: number
    in_progress_tasks: number
    in_review_tasks: number
    pending_tasks: number
    overdue_tasks: number
    completion_rate: number
    on_time_completion_rate: number
  }
  by_priority: Record<string, number>
  by_status: Record<string, number>
  chart: RawChart
}

export interface RawTeamsReport {
  summary: { total_teams: number; total_members: number; total_assigned_tasks: number }
  teams: {
    team_id: number
    team_name: string
    description: string | null
    members_count: number
    active_projects_count: number
    total_tasks: number
    completed_tasks: number
    pending_tasks: number
    completion_rate: number
    workload_share_percentage: number
  }[]
}

export interface RawMyReport {
  user: { name: string; job_title: string | null; years_of_experience: number | null }
  tasks: {
    total_assigned: number
    completed: number
    in_progress: number
    pending: number
    overdue: number
    completion_rate: number
    on_time_rate: number
  }
  meetings: { total_invited: number; attended: number; attendance_rate: number }
  files: { uploaded_count: number; formatted_size: string }
  productivity: { score: number; performance_level: string }
  chart: RawChart
}

/** Months that haven't happened yet are dropped so the line doesn't fall to zero. */
function toActivity(chart: RawChart | undefined, created: string, completed: string) {
  return (chart?.data ?? [])
    .filter((point) => !point.is_future)
    .map((point): TaskActivityPoint => ({
      label: point.month,
      created: Number(point[created]) || 0,
      completed: Number(point[completed]) || 0,
    }))
}

const statusOrder = ['Pending', 'In Progress', 'In Review', 'Completed']

export function toProjectsReport(raw: RawProjectsReport): ProjectsReport {
  const { summary } = raw
  return {
    summary: {
      total: summary.total_projects,
      delayed: summary.delayed_projects,
      completed: summary.completed_projects,
      onHold: summary.on_hold_projects,
      averageCompletion: summary.average_completion_rate,
    },
    projects: raw.projects.map((project) => ({
      id: project.id,
      name: project.name,
      status: project.status,
      priority: toPriority(project.priority),
      progress: project.progress_percentage,
      deadline: project.deadline,
      isDelayed: project.is_delayed,
      teamsCount: project.teams_count,
      tasksCount: project.tasks_count,
      completedTasksCount: project.completed_tasks_count,
    })),
    activity: toActivity(raw.chart, 'projects', 'completed_tasks'),
  }
}

export function toTasksReport(raw: RawTasksReport): TasksReport {
  const { summary } = raw
  return {
    summary: {
      total: summary.total_tasks,
      completed: summary.completed_tasks,
      inProgress: summary.in_progress_tasks,
      inReview: summary.in_review_tasks,
      pending: summary.pending_tasks,
      overdue: summary.overdue_tasks,
      completionRate: summary.completion_rate,
      onTimeRate: summary.on_time_completion_rate,
    },
    byPriority: priorities.map((label) => ({ label, count: raw.by_priority?.[label] ?? 0 })),
    byStatus: statusOrder.map((label) => ({ label, count: raw.by_status?.[label] ?? 0 })),
    activity: toActivity(raw.chart, 'created_tasks', 'completed_tasks'),
  }
}

export function toTeamsReport(raw: RawTeamsReport): TeamsReport {
  return {
    summary: {
      teams: raw.summary.total_teams,
      members: raw.summary.total_members,
      assignedTasks: raw.summary.total_assigned_tasks,
    },
    teams: raw.teams.map((team) => ({
      id: team.team_id,
      name: team.team_name,
      description: team.description ?? '',
      membersCount: team.members_count,
      activeProjects: team.active_projects_count,
      totalTasks: team.total_tasks,
      completedTasks: team.completed_tasks,
      pendingTasks: team.pending_tasks,
      completionRate: team.completion_rate,
      workloadShare: team.workload_share_percentage,
    })),
  }
}

export function toMyReport(raw: RawMyReport): MyReport {
  return {
    user: {
      name: raw.user.name,
      jobTitle: raw.user.job_title,
      experience: raw.user.years_of_experience,
    },
    tasks: {
      assigned: raw.tasks.total_assigned,
      completed: raw.tasks.completed,
      inProgress: raw.tasks.in_progress,
      pending: raw.tasks.pending,
      overdue: raw.tasks.overdue,
      completionRate: raw.tasks.completion_rate,
      onTimeRate: raw.tasks.on_time_rate,
    },
    meetings: {
      invited: raw.meetings.total_invited,
      attended: raw.meetings.attended,
      attendanceRate: raw.meetings.attendance_rate,
    },
    files: { uploaded: raw.files.uploaded_count, size: raw.files.formatted_size },
    productivity: { score: raw.productivity.score, level: raw.productivity.performance_level },
    activity: toActivity(raw.chart, 'created_tasks', 'completed_tasks'),
  }
}
