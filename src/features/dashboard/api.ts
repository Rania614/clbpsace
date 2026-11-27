import { apiClient, request } from '@/lib/api/client'
import { toDashboardData, type DashboardResponse } from './adapter'

export async function getDashboard() {
  const response = await request<DashboardResponse>(apiClient.get('/dashboard'))
  return toDashboardData(response)
}
