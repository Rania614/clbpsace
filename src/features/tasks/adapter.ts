import { toPriority } from '@/lib/priority'
import { taskStatuses, type BoardColumn, type BoardTask, type TaskStatus } from './types'

interface RawPerson {
  id: number
  name: string
  avatar_url: string | null
}

export interface RawTask {
  id: number
  name: string
  description: string | null
  priority: string
  status: string
  due_date: string | null
  assignee: RawPerson | null
  team: { id: number; name: string } | null
}

export interface RawKanban {
  columns: Record<string, { tasks: RawTask[] }>
}

/** Accepts "in_progress", "In Progress" or "in progress". */
export function toTaskStatus(value: string): TaskStatus {
  const normalized = value.replace(/_/g, ' ').toLowerCase()
  return taskStatuses.find((status) => status.toLowerCase() === normalized) ?? 'Pending'
}

export const toBoardTask = (task: RawTask): BoardTask => ({
  id: task.id,
  name: task.name,
  description: task.description,
  priority: toPriority(task.priority),
  status: toTaskStatus(task.status),
  dueDate: task.due_date,
  assignee: task.assignee
    ? { id: task.assignee.id, name: task.assignee.name, avatarUrl: task.assignee.avatar_url }
    : null,
  teamName: task.team?.name ?? null,
})

export function toBoardColumns({ columns }: RawKanban): BoardColumn[] {
  return taskStatuses.map((status) => ({
    status,
    tasks: (columns[status]?.tasks ?? []).map(toBoardTask),
  }))
}
