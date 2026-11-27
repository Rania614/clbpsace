import { useMemo } from 'react'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useMoveTask, useProjectBoard } from '../hooks'
import type { BoardColumn, TaskStatus } from '../types'
import { BoardColumnView } from './BoardColumnView'

export interface BoardFilters {
  search?: string
  assigneeId?: number | null
}

function filterColumns(columns: BoardColumn[], { search = '', assigneeId }: BoardFilters) {
  const term = search.trim().toLowerCase()
  if (!term && !assigneeId) return columns

  return columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter(
      (task) =>
        (!term || task.name.toLowerCase().includes(term)) &&
        (!assigneeId || task.assignee?.id === assigneeId),
    ),
  }))
}

interface ProjectBoardProps {
  projectId: number
  filters?: BoardFilters
  onAddTask?: (status: TaskStatus) => void
}

export function ProjectBoard({ projectId, filters = {}, onAddTask }: ProjectBoardProps) {
  const { data, isPending, isError, error, refetch } = useProjectBoard(projectId)
  const moveTask = useMoveTask(projectId)
  const { search, assigneeId } = filters
  const columns = useMemo(
    () => (data ? filterColumns(data, { search, assigneeId }) : []),
    [data, search, assigneeId],
  )

  if (isPending) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-96 rounded-2xl" />
        ))}
      </div>
    )
  }

  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />

  return (
    <div className="-mx-4 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 xl:grid-cols-4">
      {columns.map((column) => (
        <BoardColumnView
          key={column.status}
          column={column}
          onMoveTask={(taskId, status) => moveTask.mutate({ taskId, status })}
          onAddTask={onAddTask && (() => onAddTask(column.status))}
        />
      ))}
    </div>
  )
}
