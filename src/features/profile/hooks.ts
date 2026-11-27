import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { currentUserKey } from '@/features/auth'
import { getErrorMessage } from '@/lib/api/errors'
import {
  changePassword,
  getAssignedTasks,
  getProfile,
  getUploadedFiles,
  removeAvatar,
  updateProfile,
} from './api'

export const profileKeys = {
  all: ['profile'] as const,
  overview: ['profile', 'overview'] as const,
  tasks: (page: number) => ['profile', 'tasks', page] as const,
  files: (page: number) => ['profile', 'files', page] as const,
}

export function useProfile() {
  return useQuery({ queryKey: profileKeys.overview, queryFn: getProfile })
}

export function useAssignedTasks(page: number) {
  return useQuery({
    queryKey: profileKeys.tasks(page),
    queryFn: () => getAssignedTasks(page),
    placeholderData: keepPreviousData,
  })
}

export function useUploadedFiles(page: number) {
  return useQuery({
    queryKey: profileKeys.files(page),
    queryFn: () => getUploadedFiles(page),
    placeholderData: keepPreviousData,
  })
}

function useRefreshProfile() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: profileKeys.overview })
    queryClient.invalidateQueries({ queryKey: currentUserKey })
  }
}

export function useUpdateProfile() {
  const refresh = useRefreshProfile()
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      toast.success('Profile updated')
      refresh()
    },
  })
}

export function useRemoveAvatar() {
  const refresh = useRefreshProfile()
  return useMutation({
    mutationFn: removeAvatar,
    onSuccess: () => {
      toast.success('Photo removed')
      refresh()
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => toast.success('Password changed'),
  })
}
