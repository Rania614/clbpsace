import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api/errors'
import { deleteFile, downloadProjectFile, getProjectFiles, uploadProjectFile } from './api'
import type { FileItem } from './types'

export const fileKeys = {
  all: ['files'] as const,
  project: (projectId: number, page: number) =>
    [...fileKeys.all, 'project', projectId, page] as const,
}

export function useProjectFiles(projectId: number, page: number) {
  return useQuery({
    queryKey: fileKeys.project(projectId, page),
    queryFn: () => getProjectFiles(projectId, page),
    placeholderData: keepPreviousData,
  })
}

function useRefreshFiles() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: fileKeys.all })
    queryClient.invalidateQueries({ queryKey: ['projects'] })
    queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  }
}

export function useUploadFiles(projectId: number) {
  const refreshFiles = useRefreshFiles()

  return useMutation({
    mutationFn: async (files: File[]) => {
      const results = await Promise.allSettled(
        files.map((file) => uploadProjectFile(projectId, file)),
      )
      const failed = results.filter(({ status }) => status === 'rejected')
      if (failed.length === files.length) throw (failed[0] as PromiseRejectedResult).reason
      return { uploaded: files.length - failed.length, failed: failed.length }
    },
    onSuccess: ({ uploaded, failed }) => {
      if (failed > 0) toast.warning(`${uploaded} uploaded, ${failed} failed.`)
      else toast.success(uploaded === 1 ? 'File uploaded' : `${uploaded} files uploaded`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
    onSettled: refreshFiles,
  })
}

export function useDeleteFile() {
  const refreshFiles = useRefreshFiles()

  return useMutation({
    mutationFn: (file: FileItem) => deleteFile(file.id),
    onSuccess: () => toast.success('File deleted'),
    onError: (error) => toast.error(getErrorMessage(error)),
    onSettled: refreshFiles,
  })
}

export function useDownloadFile() {
  return useMutation({
    mutationFn: downloadProjectFile,
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
