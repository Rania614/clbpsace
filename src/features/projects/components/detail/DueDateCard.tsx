import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'
import { formatShortDate } from '@/lib/format'
import type { ProjectOverview } from '../../types'

function describeRemaining({ daysRemaining, isOverdue }: ProjectOverview['schedule']) {
  if (isOverdue) {
    const days = Math.abs(daysRemaining)
    return `Overdue by ${days} ${days === 1 ? 'day' : 'days'}`
  }
  if (daysRemaining === 0) return 'Due today'
  return `${daysRemaining} ${daysRemaining === 1 ? 'day' : 'days'} left`
}

export function DueDateCard({ schedule }: { schedule: ProjectOverview['schedule'] }) {
  const elapsed =
    schedule.totalDays > 0
      ? ((schedule.totalDays - schedule.daysRemaining) / schedule.totalDays) * 100
      : 100

  return (
    <section className="bg-surface shadow-card w-full rounded-xl p-3 sm:w-80">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs">
        <h2 className="text-heading text-sm">Due Date</h2>
        <span className={cn(schedule.isOverdue ? 'text-danger-500' : 'text-subtle')}>
          {describeRemaining(schedule)}
        </span>
      </div>
      <ProgressBar
        value={schedule.isOverdue ? 100 : elapsed}
        label="Time elapsed"
        tone={schedule.isOverdue ? 'danger' : 'primary'}
      />
      <dl className="text-heading mt-2 flex justify-between text-xs">
        <div className="flex gap-1">
          <dt className="text-subtle">Start Date:</dt>
          <dd>{formatShortDate(schedule.startDate)}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="text-subtle">Deadline:</dt>
          <dd>{formatShortDate(schedule.deadline)}</dd>
        </div>
      </dl>
    </section>
  )
}
