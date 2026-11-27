import { CalendarDays } from 'lucide-react'
import type { DragEvent } from 'react'
import { PriorityBadge } from '@/components/PriorityBadge'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/lib/cn'
import { formatShortDate, parseDate, startOfDay } from '@/lib/format'
import { taskStatuses, type BoardTask, type TaskStatus } from '../types'

export const TASK_DRAG_TYPE = 'application/x-collabspace-task'

function isOverdue({ dueDate, status }: BoardTask) {
  const due = parseDate(dueDate)
  if (!due || status === 'Completed') return false
  return due < startOfDay(new Date())
}

interface BoardTaskCardProps {
  task: BoardTask
  onMove: (status: TaskStatus) => void
}

export function BoardTaskCard({ task, onMove }: BoardTaskCardProps) {
  const handleDragStart = (event: DragEvent) => {
    event.dataTransfer.setData(TASK_DRAG_TYPE, JSON.stringify({ id: task.id, from: task.status }))
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <article
      draggable
      onDragStart={handleDragStart}
      className="bg-canvas hover:shadow-card cursor-grab rounded-xl p-3 transition-shadow active:cursor-grabbing"
    >
      <header className="flex items-start justify-between gap-2">
        <h3 className="text-heading line-clamp-2 text-sm font-semibold">{task.name}</h3>
        <PriorityBadge priority={task.priority} />
      </header>

      {task.description && (
        <p className="text-subtle mt-2 line-clamp-2 text-xs">{task.description}</p>
      )}

      {task.assignee && (
        <div className="mt-3 flex items-center gap-2">
          <Avatar name={task.assignee.name} src={task.assignee.avatarUrl} size="sm" />
          <span className="text-heading truncate text-xs">{task.assignee.name}</span>
          {task.teamName && (
            <span className="text-subtle ml-auto truncate text-[11px]">{task.teamName}</span>
          )}
        </div>
      )}

      <footer className="mt-3 flex items-center justify-between gap-2">
        <select
          value={task.status}
          onChange={(event) => onMove(event.target.value as TaskStatus)}
          aria-label={`Move “${task.name}” to another column`}
          className="text-subtle hover:text-heading border-line max-w-32 cursor-pointer rounded-md border bg-white px-1.5 py-1 text-[11px] outline-none"
        >
          {taskStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <span
          className={cn(
            'flex items-center gap-1.5 text-xs',
            isOverdue(task) ? 'text-danger-500' : 'text-heading',
          )}
        >
          {formatShortDate(task.dueDate)}
          <CalendarDays className="size-4" />
        </span>
      </footer>
    </article>
  )
}
