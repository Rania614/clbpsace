import { apiClient, request } from '@/lib/api/client'
import {
  toMyReport,
  toProjectsReport,
  toTasksReport,
  toTeamsReport,
  type RawMyReport,
  type RawProjectsReport,
  type RawTasksReport,
  type RawTeamsReport,
} from './adapter'

export async function getProjectsReport() {
  return toProjectsReport(await request<RawProjectsReport>(apiClient.get('/reports/projects')))
}

export async function getTasksReport() {
  return toTasksReport(await request<RawTasksReport>(apiClient.get('/reports/tasks')))
}

export async function getTeamsReport() {
  return toTeamsReport(await request<RawTeamsReport>(apiClient.get('/reports/teams')))
}

export async function getMyReport() {
  return toMyReport(await request<RawMyReport>(apiClient.get('/reports/users')))
}
