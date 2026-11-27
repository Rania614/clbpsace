import { toPriority } from '@/lib/priority'
import type { Activity, AssignedTask, Profile, ProfileProject } from './types'

type Role = string | { name: string }

export interface RawProfile {
  user: {
    id: number
    name: string
    email: string
    job_title: string | null
    about: string | null
    years_of_experience: number | null
    phone: string | null
    avatar_url: string | null
    available_status: string | null
    roles?: Role[]
    created_at: string | null
  }
  stats?: { completed_tasks: number; total_tasks: number; hours_worked: number }
  recent_activities?: { id: number; category: string; description: string; created_at: string }[]
  projects?: {
    id: number
    name: string
    status: string
    priority: string
    progress_percentage: number | null
    deadline: string | null
    pivot?: { role?: string | null }
  }[]
}

export interface RawAssignedTask {
  id: number
  name?: string
  title?: string
  status?: string | { name?: string; label?: string }
  status_label?: string
  priority?: string
  due_date?: string | null
  project?: { id: number; name: string } | null
}

/** The paginator Laravel returns without a resource wrapper. */
export interface RawFlatPaginator<T> {
  data: T[]
  current_page: number
  last_page: number
  total: number
}

const roleName = (role: Role) => (typeof role === 'string' ? role : role.name)

/** Dates arrive as "2026-08-16T00:00:00.000000Z"; keep just the calendar day. */
const toDay = (value: string | null) => (value ? value.slice(0, 10) : null)

function toProject(raw: NonNullable<RawProfile['projects']>[number]): ProfileProject {
  return {
    id: raw.id,
    name: raw.name,
    status: raw.status,
    priority: toPriority(raw.priority),
    progress: raw.progress_percentage ?? 0,
    deadline: toDay(raw.deadline),
    role: raw.pivot?.role ?? null,
  }
}

export function toProfile(raw: RawProfile): Profile {
  const { user } = raw
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      jobTitle: user.job_title,
      about: user.about,
      experience: user.years_of_experience,
      phone: user.phone,
      avatarUrl: user.avatar_url,
      availability: user.available_status,
      roles: (user.roles ?? []).map(roleName),
      joinedAt: user.created_at,
    },
    stats: {
      completedTasks: raw.stats?.completed_tasks ?? 0,
      totalTasks: raw.stats?.total_tasks ?? 0,
      hoursWorked: raw.stats?.hours_worked ?? 0,
    },
    activities: (raw.recent_activities ?? []).map((activity): Activity => ({
      id: activity.id,
      category: activity.category,
      description: activity.description,
      createdAt: activity.created_at,
    })),
    projects: (raw.projects ?? []).map(toProject),
  }
}

function statusLabel(raw: RawAssignedTask) {
  if (raw.status_label) return raw.status_label
  if (typeof raw.status === 'string') return raw.status
  return raw.status?.label ?? raw.status?.name ?? 'Pending'
}

export function toAssignedTask(raw: RawAssignedTask): AssignedTask {
  return {
    id: raw.id,
    name: raw.name ?? raw.title ?? 'Untitled task',
    status: statusLabel(raw),
    priority: toPriority(raw.priority),
    dueDate: raw.due_date ?? null,
    project: raw.project ?? null,
  }
}
