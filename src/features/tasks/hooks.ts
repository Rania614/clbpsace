import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api/errors'
import { uploadTaskFile } from '@/features/files'
import { createTask, getProjectBoard, updateTaskStatus } from './api'
import type { BoardColumn, CreateTaskInput, TaskStatus } from './types'

export const taskKeys = {
  all: ['tasks'] as const,
  board: (projectId: number) => [...taskKeys.all, 'board', projectId] as const,
}

export function useProjectBoard(projectId: number) {
  return useQuery({
    queryKey: taskKeys.board(projectId),
    queryFn: () => getProjectBoard(projectId),
  })
}

function moveTask(columns: BoardColumn[], taskId: number, status: TaskStatus) {
  const task = columns.flatMap((column) => column.tasks).find(({ id }) => id === taskId)
  if (!task) return columns

  return columns.map((column) => {
    const remaining = column.tasks.filter(({ id }) => id !== taskId)
    return column.status === status
      ? { ...column, tasks: [{ ...task, status }, ...remaining] }
      : { ...column, tasks: remaining }
  })
}

interface MoveVariables {
  taskId: number
  status: TaskStatus
}

/** Moves a card right away and rolls it back if the server rejects the change. */
export function useMoveTask(projectId: number) {
  const queryClient = useQueryClient()
  const boardKey = taskKeys.board(projectId)

  return useMutation({
    mutationFn: ({ taskId, status }: MoveVariables) => updateTaskStatus(taskId, status),
    onMutate: async ({ taskId, status }) => {
      await queryClient.cancelQueries({ queryKey: boardKey })
      const previous = queryClient.getQueryData<BoardColumn[]>(boardKey)
      if (previous) {
        queryClient.setQueryData(boardKey, moveTask(previous, taskId, status))
      }
      return { previous }
    },
    onError: (error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(boardKey, context.previous)
      toast.error(getErrorMessage(error))
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: boardKey })
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

interface CreateTaskVariables {
  input: CreateTaskInput
  files: File[]
}

export function useCreateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ input, files }: CreateTaskVariables) => {
      const task = await createTask(input)
      const uploads = await Promise.allSettled(files.map((file) => uploadTaskFile(task.id, file)))
      return { failedUploads: uploads.filter(({ status }) => status === 'rejected').length }
    },
    onSuccess: ({ failedUploads }) => {
      if (failedUploads > 0) {
        toast.warning(`Task created, but ${failedUploads} file(s) failed to upload.`)
      } else {
        toast.success('Task created')
      }
      queryClient.invalidateQueries({ queryKey: taskKeys.all })
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
