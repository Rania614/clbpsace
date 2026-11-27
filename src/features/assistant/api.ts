import { apiClient, request } from '@/lib/api/client'

interface AskResponse {
  answer?: string
  response?: string
}

export async function askAssistant(query: string, projectId?: number) {
  const data = await request<AskResponse | string>(
    apiClient.post('/ai/ask', { query, project_id: projectId }),
  )
  if (typeof data === 'string') return data
  return data.answer ?? data.response ?? ''
}
