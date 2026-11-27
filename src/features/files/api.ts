import { apiClient, request } from '@/lib/api/client'
import { downloadFile } from '@/lib/api/download'
import { toPage } from '@/lib/api/pagination'
import type { Paginator } from '@/lib/api/types'
import { toFileItem, type RawFile } from './adapter'
import type { FileItem } from './types'

const PAGE_SIZE = 12

export async function getProjectFiles(projectId: number, page: number) {
  const response = await request<Paginator<RawFile>>(
    apiClient.get('/files', { params: { project_id: projectId, page, per_page: PAGE_SIZE } }),
  )
  return toPage(response, toFileItem)
}

export function uploadProjectFile(projectId: number, file: File) {
  const body = new FormData()
  body.append('file', file)
  body.append('project_id', String(projectId))
  body.append('name', file.name)
  return request<RawFile>(apiClient.post('/files', body))
}

export function uploadTaskFile(taskId: number, file: File) {
  const body = new FormData()
  body.append('file', file)
  body.append('task_id', String(taskId))
  return request<RawFile>(apiClient.post('/files', body))
}

export function deleteFile(fileId: number) {
  return request<null>(apiClient.delete(`/files/${fileId}`))
}

export function downloadProjectFile(file: FileItem) {
  return downloadFile(`/files/${file.id}/download`, file.name)
}
