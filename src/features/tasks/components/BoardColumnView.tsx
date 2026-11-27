import { Plus } from 'lucide-react'
import { useState, type DragEvent } from 'react'
import { cn } from '@/lib/cn'
import type { BoardColumn, TaskStatus } from '../types'
import { BoardTaskCard, TASK_DRAG_TYPE } from './BoardTaskCard'

const headerTone: Record<TaskStatus, string> = {
  Pending: 'bg-canvas',
  'In Progress': 'bg-primary-50',
  'In Review': 'bg-pink-50',
  Completed: 'bg-success-50',
}

const dotTone: Record<TaskStatus, string> = {
  Pending: 'bg-violet-500',
  'In Progress': 'bg-primary-500',
  'In Review': 'bg-pink-600',
  Completed: 'bg-success-500',
}

interface BoardColumnViewProps {
  column: BoardColumn
  onMoveTask: (taskId: number, status: TaskStatus) => void
  onAddTask?: () => void
}

export function BoardColumnView({ column, onMoveTask, onAddTask }: BoardColumnViewProps) {
  const [isDropTarget, setIsDropTarget] = useState(false)

  const handleDragOver = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes(TASK_DRAG_TYPE)) return
    event.preventDefault()
    setIsDropTarget(true)
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    setIsDropTarget(false)

    const payload = event.dataTransfer.getData(TASK_DRAG_TYPE)
    if (!payload) return
    const { id, from } = JSON.parse(payload) as { id: number; from: TaskStatus }
    if (from !== column.status) onMoveTask(id, column.status)
  }

  return (
    <section
      aria-label={`${column.status} tasks`}
      onDragOver={handleDragOver}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsDropTarget(false)
      }}
      onDrop={handleDrop}
      className={cn(
        'bg-surface border-line flex w-[85vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-shadow sm:w-auto',
        isDropTarget && 'ring-primary-500 ring-2',
      )}
    >
      <header
        className={cn('flex items-center justify-between px-4 py-4', headerTone[column.status])}
      >
        <h2 className="text-heading flex items-center gap-2 text-xs font-semibold">
          <span className={cn('size-1.5 rounded-full', dotTone[column.status])} />
          {column.status}
        </h2>
        <span className="text-subtle bg-surface rounded-full px-2 py-0.5 text-[11px]">
          {column.tasks.length}
        </span>
      </header>

      <div className="flex min-h-40 flex-1 flex-col gap-3 p-3">
        {onAddTask && (
          <button
            type="button"
            onClick={onAddTask}
            className="border-primary-500 text-primary-500 hover:bg-primary-50 flex h-10 items-center justify-center gap-2 rounded-full border border-dashed text-sm transition-colors"
          >
            Add Task
            <Plus className="size-4" />
          </button>
        )}
        {column.tasks.length === 0 ? (
          <p className="border-line text-muted grid flex-1 place-items-center rounded-xl border border-dashed text-xs">
            Drop tasks here
          </p>
        ) : (
          column.tasks.map((task) => (
            <BoardTaskCard
              key={task.id}
              task={task}
              onMove={(status) => onMoveTask(task.id, status)}
            />
          ))
        )}
      </div>
    </section>
  )
}
