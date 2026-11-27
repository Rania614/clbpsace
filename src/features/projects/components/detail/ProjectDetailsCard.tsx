import {
  CalendarClock,
  CalendarDays,
  CircleAlert,
  CircleCheckBig,
  Activity,
  Paperclip,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Card, CardHeader } from '@/components/ui/Card'
import { cn } from '@/lib/cn'
import { formatShortDate } from '@/lib/format'
import type { ProjectOverview } from '../../types'

interface DetailProps {
  icon: ReactNode
  label: string
  value: ReactNode
  tone: string
}

function Detail({ icon, label, value, tone }: DetailProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn('grid size-11 shrink-0 place-items-center rounded-full [&_svg]:size-5', tone)}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-subtle text-xs">{label}</dt>
        <dd className="text-heading truncate text-base font-medium">{value}</dd>
      </div>
    </div>
  )
}

export function ProjectDetailsCard({ project }: { project: ProjectOverview }) {
  return (
    <Card>
      <CardHeader title="Project Details" />
      <dl className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Detail
          icon={<Activity />}
          label="Status"
          value={project.status}
          tone="bg-primary-50 text-primary-500"
        />
        <Detail
          icon={<CalendarDays />}
          label="Start Date"
          value={formatShortDate(project.schedule.startDate)}
          tone="bg-violet-50 text-violet-500"
        />
        <Detail
          icon={<CalendarClock />}
          label="Deadline"
          value={formatShortDate(project.schedule.deadline)}
          tone="bg-warning-50 text-warning-500"
        />
        <Detail
          icon={<CircleAlert />}
          label="Priority"
          value={project.priority}
          tone="bg-danger-50 text-danger-500"
        />
        <Detail
          icon={<CircleCheckBig />}
          label="Total Tasks"
          value={project.tasks.total}
          tone="bg-field text-heading"
        />
        <Detail
          icon={<Paperclip />}
          label="Files"
          value={project.counts.files}
          tone="bg-teal-50 text-teal-500"
        />
      </dl>
    </Card>
  )
}
