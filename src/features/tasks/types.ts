import type { Priority } from '@/lib/priority'

export const taskStatuses = ['Pending', 'In Progress', 'In Review', 'Completed'] as const

export type TaskStatus = (typeof taskStatuses)[number]

export interface Person {
  id: number
  name: string
  avatarUrl: string | null
}

export interface BoardTask {
  id: number
  name: string
  description: string | null
  priority: Priority
  status: TaskStatus
  dueDate: string | null
  assignee: Person | null
  teamName: string | null
}

export interface BoardColumn {
  status: TaskStatus
  tasks: BoardTask[]
}

export interface CreateTaskInput {
  project_id: number
  name: string
  description?: string
  priority: Priority
  status: TaskStatus
  due_date?: string
  team_id?: number
  assigned_to?: number
}
