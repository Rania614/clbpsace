import { apiClient, request } from '@/lib/api/client'
import { toPage } from '@/lib/api/pagination'
import type { Listing, Paginator } from '@/lib/api/types'
import {
  toProjectOverview,
  toProjectRow,
  toProjectTeam,
  toTeamOption,
  type RawProject,
  type RawProjectOverview,
  type RawProjectTeam,
  type RawTeam,
} from './adapter'
import type { CreateProjectInput, ProjectFilters } from './types'

const PAGE_SIZE = 10

export async function getProjects({ page, search, status, sort }: ProjectFilters) {
  const response = await request<Paginator<RawProject>>(
    apiClient.get('/projects', {
      params: {
        page,
        per_page: PAGE_SIZE,
        sort,
        search: search || undefined,
        status: status || undefined,
      },
    }),
  )
  return toPage(response, toProjectRow)
}

export async function getProjectOptions() {
  const response = await request<Paginator<RawProject>>(
    apiClient.get('/projects', { params: { per_page: 100, sort: 'newest' } }),
  )
  return response.data.map(({ id, name }) => ({ id, name }))
}

export async function getProjectOverview(projectId: number) {
  const raw = await request<RawProjectOverview>(apiClient.get(`/projects/${projectId}/overview`))
  return toProjectOverview(raw)
}

export async function getProjectTeams(projectId: number) {
  const raw = await request<RawProjectTeam[]>(apiClient.get(`/projects/${projectId}/teams`))
  return raw.map(toProjectTeam)
}

export function createProject(input: CreateProjectInput) {
  return request<RawProject>(apiClient.post('/projects', input))
}

export async function getTeamOptions() {
  const response = await request<Listing<RawTeam> | Paginator<RawTeam>>(
    apiClient.get('/teams', { params: { per_page: 100 } }),
  )
  return toPage(response, toTeamOption).items
}
