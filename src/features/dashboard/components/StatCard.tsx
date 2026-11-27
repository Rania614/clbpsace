import type { ReactNode } from 'react'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'
import type { TaskStat } from '../types'

const tones = {
  warning: 'bg-warning-50 text-warning-500',
  primary: 'bg-primary-50 text-primary-500',
  success: 'bg-success-50 text-success-500',
} as const

interface StatCardProps {
  title: string
  stat: TaskStat
  icon: ReactNode
  tone: keyof typeof tones
}

export function StatCard({ title, stat, icon, tone }: StatCardProps) {
  return (
    <Card className="gap-3">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-heading text-xl font-medium">{title}</h2>
        <span
          className={cn('grid size-10 place-items-center rounded-full [&_svg]:size-5', tones[tone])}
        >
          {icon}
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-heading text-[31px] leading-none font-semibold">{stat.count}</span>
        <span className="text-subtle text-sm">{Math.round(stat.percentage)}% of all tasks</span>
      </div>
      <div>
        <p className="text-subtle mb-2 text-right text-xs">
          {stat.count}/{stat.total}
        </p>
        <ProgressBar value={stat.percentage} tone={tone} label={title} />
      </div>
    </Card>
  )
}
