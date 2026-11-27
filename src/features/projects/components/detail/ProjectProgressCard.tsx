import { Card, CardHeader } from '@/components/ui/Card'
import { Gauge } from '@/components/ui/Gauge'
import { cn } from '@/lib/cn'
import type { ProjectTaskStats } from '../../types'

interface ProjectProgressCardProps {
  progress: number
  tasks: ProjectTaskStats
}

export function ProjectProgressCard({ progress, tasks }: ProjectProgressCardProps) {
  const breakdown = [
    { label: 'Pending', count: tasks.pending, dot: 'bg-muted' },
    { label: 'In progress', count: tasks.inProgress, dot: 'bg-primary-500' },
    { label: 'In review', count: tasks.inReview, dot: 'bg-violet-500' },
    { label: 'Completed', count: tasks.completed, dot: 'bg-success-500' },
  ]

  return (
    <Card>
      <CardHeader title="Project Progress" />
      <div className="flex flex-col items-center">
        <Gauge percent={progress} className="h-24 w-40" />
        <p className="text-heading mt-3 text-lg font-semibold">{Math.round(progress)}%</p>
        <p className="text-subtle text-xs">Project Completed</p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-4">
        {breakdown.map(({ label, count, dot }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-subtle flex items-center gap-1.5 text-xs">
              <span className={cn('size-1.5 rounded-full', dot)} />
              {label} tasks
            </dt>
            <dd className="text-heading text-base font-semibold">
              {count}
              <span className="text-subtle text-xs font-normal">/{tasks.total}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
