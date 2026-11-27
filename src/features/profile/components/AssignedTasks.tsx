import { ListChecks } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { PriorityBadge } from '@/components/PriorityBadge'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/lib/cn'
import { formatDueLabel, parseDate, startOfDay } from '@/lib/format'
import { useAssignedTasks } from '../hooks'
import type { AssignedTask } from '../types'

function isOverdue(task: AssignedTask) {
  const due = parseDate(task.dueDate)
  return due !== null && task.status !== 'Completed' && due < startOfDay(new Date())
}

export function AssignedTasks() {
  const [page, setPage] = useState(1)
  const tasks = useAssignedTasks(page)

  if (tasks.isPending) {
    return (
      <Card className="space-y-3">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-12" />
        ))}
      </Card>
    )
  }

  if (tasks.isError) {
    return (
      <Card>
        <ErrorState error={tasks.error} onRetry={() => tasks.refetch()} />
      </Card>
    )
  }

  const { items, totalPages } = tasks.data

  return (
    <Card>
      {items.length === 0 ? (
        <EmptyState
          icon={<ListChecks />}
          title="No tasks assigned to you"
          description="Tasks you’re assigned to in any project will show up here."
        />
      ) : (
        <ul className={cn('divide-line-soft divide-y', tasks.isPlaceholderData && 'opacity-60')}>
          {items.map((task) => {
            const overdue = isOverdue(task)
            return (
              <li
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-heading truncate font-medium">{task.name}</p>
                  {task.project && (
                    <Link
                      to={`/projects/${task.project.id}/tasks`}
                      className="text-subtle hover:text-primary-500 text-xs"
                    >
                      {task.project.name}
                    </Link>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-body">{task.status}</span>
                  <span className={overdue ? 'text-danger-500' : 'text-subtle'}>
                    {formatDueLabel(task.dueDate)}
                  </span>
                  <PriorityBadge priority={task.priority} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </Card>
  )
}
