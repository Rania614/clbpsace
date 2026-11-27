import type { FileItem } from './types'

export interface RawFile {
  id: number
  name: string
  file_size_formatted: string
  mime_type: string
  uploaded_by: string | null
  uploader: { name: string } | null
  created_at: string
}

export const toFileItem = (file: RawFile): FileItem => ({
  id: file.id,
  name: file.name,
  size: file.file_size_formatted,
  mimeType: file.mime_type,
  uploadedBy: file.uploader?.name ?? file.uploaded_by ?? 'Unknown',
  uploadedAt: file.created_at,
})
