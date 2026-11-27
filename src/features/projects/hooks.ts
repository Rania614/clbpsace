import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { uploadProjectFile } from '@/features/files'
import {
  createProject,
  getProjectOptions,
  getProjectOverview,
  getProjects,
  getProjectTeams,
  getTeamOptions,
} from './api'
import type { CreateProjectInput, ProjectFilters } from './types'

export const projectKeys = {
  all: ['projects'] as const,
  list: (filters: ProjectFilters) => [...projectKeys.all, 'list', filters] as const,
  detail: (projectId: number) => [...projectKeys.all, 'detail', projectId] as const,
  overview: (projectId: number) => [...projectKeys.detail(projectId), 'overview'] as const,
  teams: (projectId: number) => [...projectKeys.detail(projectId), 'teams'] as const,
  options: () => [...projectKeys.all, 'options'] as const,
  teamOptions: ['teams', 'options'] as const,
}

export function useProjects(filters: ProjectFilters) {
  return useQuery({
    queryKey: projectKeys.list(filters),
    queryFn: () => getProjects(filters),
    placeholderData: keepPreviousData,
  })
}

export function useProjectOptions() {
  return useQuery({
    queryKey: projectKeys.options(),
    queryFn: getProjectOptions,
    staleTime: 5 * 60_000,
  })
}

/** The numeric `:projectId` route param, or `null` when it isn't a valid id. */
export function useProjectId() {
  const { projectId } = useParams()
  const id = Number(projectId)
  return Number.isInteger(id) && id > 0 ? id : null
}

export function useProjectOverview(projectId: number) {
  return useQuery({
    queryKey: projectKeys.overview(projectId),
    queryFn: () => getProjectOverview(projectId),
    enabled: projectId > 0,
  })
}

export function useProjectTeams(projectId: number) {
  return useQuery({
    queryKey: projectKeys.teams(projectId),
    queryFn: () => getProjectTeams(projectId),
    enabled: projectId > 0,
  })
}

export function useTeamOptions(enabled: boolean) {
  return useQuery({
    queryKey: projectKeys.teamOptions,
    queryFn: getTeamOptions,
    enabled,
    staleTime: 5 * 60_000,
  })
}

interface CreateProjectVariables {
  input: CreateProjectInput
  files: File[]
}

export function useCreateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ input, files }: CreateProjectVariables) => {
      const project = await createProject(input)
      const uploads = await Promise.allSettled(
        files.map((file) => uploadProjectFile(project.id, file)),
      )
      const failedUploads = uploads.filter(({ status }) => status === 'rejected').length
      return { project, failedUploads }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
