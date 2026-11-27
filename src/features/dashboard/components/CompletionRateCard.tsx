import { Card } from '@/components/ui/Card'
import { Gauge } from '@/components/ui/Gauge'
import type { TaskStat } from '../types'

interface CompletionRateCardProps {
  rate: number
  completed: TaskStat
}

export function CompletionRateCard({ rate, completed }: CompletionRateCardProps) {
  return (
    <Card className="justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-heading text-xl font-medium">Completion Rate</h2>
          <p className="text-heading mt-3 text-[31px] leading-none font-semibold">{rate}%</p>
        </div>
        <Gauge percent={rate} />
      </div>
      <p className="text-subtle text-sm">
        {completed.count} of {completed.total} tasks done
      </p>
    </Card>
  )
}
