import { Card, CardHeader } from '@/components/ui/Card'
import { ProgressBar, type ProgressTone } from '@/components/ui/ProgressBar'
import type { CountItem } from '../types'

interface BreakdownCardProps {
  title: string
  items: CountItem[]
  tones: Record<string, ProgressTone>
}

export function BreakdownCard({ title, items, tones }: BreakdownCardProps) {
  const total = items.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card>
      <CardHeader title={title} />
      <ul className="space-y-4">
        {items.map((item) => {
          const share = total ? (item.count / total) * 100 : 0
          return (
            <li key={item.label}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-heading">{item.label}</span>
                <span className="text-subtle">
                  <span className="text-heading font-medium">{item.count}</span> ·{' '}
                  {Math.round(share)}%
                </span>
              </div>
              <ProgressBar value={share} tone={tones[item.label] ?? 'primary'} label={item.label} />
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
