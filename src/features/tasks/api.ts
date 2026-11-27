import { apiClient, request } from '@/lib/api/client'
import { toBoardColumns, type RawKanban, type RawTask } from './adapter'
import type { CreateTaskInput, TaskStatus } from './types'

export async function getProjectBoard(projectId: number) {
  const raw = await request<RawKanban>(apiClient.get(`/projects/${projectId}/tasks/kanban`))
  return toBoardColumns(raw)
}

export function updateTaskStatus(taskId: number, status: TaskStatus) {
  return request<RawTask>(apiClient.patch(`/tasks/${taskId}/status`, { status }))
}

export function createTask(input: CreateTaskInput) {
  return request<{ id: number }>(apiClient.post('/tasks', input))
}
