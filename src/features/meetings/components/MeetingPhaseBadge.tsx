import { Badge } from '@/components/ui/Badge'
import type { MeetingPhase } from '../timing'

const phases = {
  live: { tone: 'success', label: 'Live now' },
  upcoming: { tone: 'primary', label: 'Scheduled' },
  ended: { tone: 'neutral', label: 'Ended' },
  cancelled: { tone: 'danger', label: 'Cancelled' },
} as const

export function MeetingPhaseBadge({ phase }: { phase: MeetingPhase }) {
  const { tone, label } = phases[phase]
  return <Badge tone={tone}>{label}</Badge>
}
