import { ListChecks } from 'lucide-react'
import { PriorityBadge } from '@/components/PriorityBadge'
import { Avatar } from '@/components/ui/Avatar'
import { Card, CardHeader, CardLink } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/cn'
import { formatDueLabel, parseDate, startOfDay } from '@/lib/format'
import type { TaskSummary } from '../types'

function isOverdue({ dueDate, status }: TaskSummary) {
  const due = parseDate(dueDate)
  if (!due || status === 'Completed') return false
  return due < startOfDay(new Date())
}

export function TasksCard({ tasks }: { tasks: TaskSummary[] }) {
  return (
    <Card>
      <CardHeader title="Tasks" action={<CardLink to="/tasks" />} />
      {tasks.length === 0 ? (
        <EmptyState icon={<ListChecks />} title="You’re all caught up" />
      ) : (
        <ul className="space-y-3">
          {tasks.slice(0, 3).map((task) => (
            <li key={task.id} className="border-line rounded-xl border p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-heading line-clamp-1 text-sm">{task.name}</p>
                <PriorityBadge priority={task.priority} />
              </div>
              {task.projectName && (
                <p className="text-subtle mt-1 truncate text-xs">{task.projectName}</p>
              )}
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className={cn(isOverdue(task) ? 'text-danger-500' : 'text-heading')}>
                  {formatDueLabel(task.dueDate)}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-subtle">{task.status}</span>
                  {task.assignee && (
                    <Avatar name={task.assignee.name} src={task.assignee.avatarUrl} size="sm" />
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
