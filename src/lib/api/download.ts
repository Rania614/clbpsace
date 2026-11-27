import { apiClient } from './client'

export async function downloadFile(path: string, fileName: string) {
  const response = await apiClient.get<Blob>(path, { responseType: 'blob' })
  const url = URL.createObjectURL(response.data)

  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()

  URL.revokeObjectURL(url)
}
