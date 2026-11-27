import type { Priority } from '@/lib/priority'
import { Badge } from './ui/Badge'

const priorityTone = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger',
  Critical: 'violet',
} as const

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <Badge tone={priorityTone[priority]}>{priority}</Badge>
}
