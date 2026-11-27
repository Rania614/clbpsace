import type { ReactNode } from 'react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

const tones = {
  primary: 'bg-primary-50 text-primary-500',
  success: 'bg-success-50 text-success-500',
  warning: 'bg-warning-50 text-warning-500',
  danger: 'bg-danger-50 text-danger-500',
  violet: 'bg-violet-50 text-violet-500',
  teal: 'bg-teal-50 text-teal-500',
} as const

export type MetricTone = keyof typeof tones

interface MetricCardProps {
  label: string
  value: ReactNode
  caption?: string
  icon: ReactNode
  tone?: MetricTone
}

export function MetricCard({ label, value, caption, icon, tone = 'primary' }: MetricCardProps) {
  return (
    <Card className="gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-subtle text-sm">{label}</h3>
        <span
          className={cn(
            'grid size-9 shrink-0 place-items-center rounded-full [&_svg]:size-4',
            tones[tone],
          )}
        >
          {icon}
        </span>
      </div>
      <p className="text-heading text-[28px] leading-none font-semibold">{value}</p>
      {caption && <p className="text-subtle text-xs">{caption}</p>}
    </Card>
  )
}
