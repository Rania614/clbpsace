import { cn } from '@/lib/cn'
import type { ProjectStatus } from '../types'

const statusColor: Record<ProjectStatus, string> = {
  Pending: 'text-subtle',
  'In Progress': 'text-primary-500',
  'On Hold': 'text-warning-500',
  Completed: 'text-success-500',
}

export function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  return <span className={cn('text-sm font-medium', statusColor[status])}>{status}</span>
}
