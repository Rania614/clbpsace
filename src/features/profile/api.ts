import { apiClient, request } from '@/lib/api/client'
import { toPage } from '@/lib/api/pagination'
import type { Page, Paginator } from '@/lib/api/types'
import { toFileItem, type RawFile } from '@/features/files'
import {
  toAssignedTask,
  toProfile,
  type RawAssignedTask,
  type RawFlatPaginator,
  type RawProfile,
} from './adapter'
import type { ChangePasswordInput, UpdateProfileInput } from './types'

const PAGE_SIZE = 10

export async function getProfile() {
  return toProfile(await request<RawProfile>(apiClient.get('/auth/me')))
}

export async function getAssignedTasks(
  page: number,
): Promise<Page<ReturnType<typeof toAssignedTask>>> {
  const response = await request<RawFlatPaginator<RawAssignedTask> | Paginator<RawAssignedTask>>(
    apiClient.get('/auth/profile/tasks', { params: { page, per_page: PAGE_SIZE } }),
  )
  if ('meta' in response) return toPage(response, toAssignedTask)

  return {
    items: response.data.map(toAssignedTask),
    page: response.current_page,
    totalPages: Math.max(1, response.last_page),
    total: response.total,
  }
}

export async function getUploadedFiles(page: number) {
  const response = await request<Paginator<RawFile>>(
    apiClient.get('/auth/profile/files', { params: { page, per_page: PAGE_SIZE } }),
  )
  return toPage(response, toFileItem)
}

export function updateProfile({ avatar, ...fields }: UpdateProfileInput) {
  const body = new FormData()
  Object.entries(fields).forEach(([key, value]) => body.append(key, value))
  if (avatar) body.append('avatar', avatar)
  return apiClient.post('/auth/profile', body)
}

export function removeAvatar() {
  return apiClient.delete('/auth/profile/avatar')
}

export function changePassword(input: ChangePasswordInput) {
  return apiClient.put('/auth/password', input)
}
