import type { TaskActivityPoint } from '@/components/TaskActivityChart'
import type { Listing } from '@/lib/api/types'
import { toPriority } from '@/lib/priority'
import type {
  DashboardData,
  MeetingSummary,
  Person,
  ProjectProgress,
  RecentFile,
  TaskSummary,
  TeamSummary,
} from './types'

/**
 * Shape of GET /dashboard as returned by the API. Kept separate from the
 * view model so a backend change only touches this file.
 */
interface RawPerson {
  id: number
  name: string
  avatar_url?: string | null
}

interface RawProject {
  id: number
  name: string
  progress: number
  tasks_total: number | null
  tasks_completed: number | null
}

interface RawTask {
  id: number
  name: string
  priority: string
  status_label: string
  due_date: string | null
  project: { id: number; name: string } | null
  assignee: RawPerson | null
}

interface RawTeam {
  id: number
  name: string
  members_count: number
  projects_count: number
}

interface RawMeeting {
  id: number
  title: string
  date: string
  start_time: string
  end_time: string
  meeting_link: string | null
  participants: RawPerson[]
}

interface RawFile {
  id: number
  name: string
  uploaded_by: RawPerson | null
  created_at: string
}

export interface DashboardResponse {
  overview: {
    tasks: {
      total: number
      pending: number
      in_progress: number
      completed: number
      pending_percentage: number
      in_progress_percentage: number
      completed_percentage: number
      completion_rate: number
    }
  }
  project_overview: {
    data: {
      month: string
      is_future: boolean
      created_tasks: number
      completed_tasks: number
    }[]
  }
  active_projects: Listing<RawProject>
  tasks: Listing<RawTask>
  teams: Listing<RawTeam>
  upcoming_meetings: { items: RawMeeting[] }
  recent_files: Listing<RawFile>
}

const toPerson = ({ id, name, avatar_url }: RawPerson): Person => ({
  id,
  name,
  avatarUrl: avatar_url ?? null,
})

function toTimeline({ data }: DashboardResponse['project_overview']): TaskActivityPoint[] {
  return data
    .filter((point) => !point.is_future)
    .map((point) => ({
      label: point.month,
      created: point.created_tasks,
      completed: point.completed_tasks,
    }))
}

const toProject = (project: RawProject): ProjectProgress => ({
  id: project.id,
  name: project.name,
  progress: project.progress,
  completedTasks: project.tasks_completed ?? 0,
  totalTasks: project.tasks_total ?? 0,
})

const toTask = (task: RawTask): TaskSummary => ({
  id: task.id,
  name: task.name,
  priority: toPriority(task.priority),
  status: task.status_label,
  dueDate: task.due_date,
  projectName: task.project?.name ?? null,
  assignee: task.assignee ? toPerson(task.assignee) : null,
})

const toTeam = (team: RawTeam): TeamSummary => ({
  id: team.id,
  name: team.name,
  membersCount: team.members_count,
  projectsCount: team.projects_count,
})

const toMeeting = (meeting: RawMeeting): MeetingSummary => ({
  id: meeting.id,
  title: meeting.title,
  date: meeting.date,
  startTime: meeting.start_time,
  endTime: meeting.end_time,
  link: meeting.meeting_link,
  participants: meeting.participants.map(toPerson),
})

const toFile = (file: RawFile): RecentFile => ({
  id: file.id,
  name: file.name,
  uploadedBy: file.uploaded_by?.name ?? 'Unknown',
  uploadedAt: file.created_at,
})

export function toDashboardData(response: DashboardResponse): DashboardData {
  const { tasks } = response.overview

  return {
    stats: {
      pending: { count: tasks.pending, total: tasks.total, percentage: tasks.pending_percentage },
      inProgress: {
        count: tasks.in_progress,
        total: tasks.total,
        percentage: tasks.in_progress_percentage,
      },
      completed: {
        count: tasks.completed,
        total: tasks.total,
        percentage: tasks.completed_percentage,
      },
      completionRate: Math.round(tasks.completion_rate),
    },
    timeline: toTimeline(response.project_overview),
    activeProjects: response.active_projects.items.map(toProject),
    tasks: response.tasks.items.map(toTask),
    teams: response.teams.items.map(toTeam),
    upcomingMeetings: response.upcoming_meetings.items.map(toMeeting),
    recentFiles: response.recent_files.items.map(toFile),
  }
}
