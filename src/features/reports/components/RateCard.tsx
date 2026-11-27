import { Card } from '@/components/ui/Card'
import { Gauge } from '@/components/ui/Gauge'

interface RateCardProps {
  title: string
  rate: number
  caption: string
}

export function RateCard({ title, rate, caption }: RateCardProps) {
  return (
    <Card className="justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-subtle text-sm">{title}</h3>
          <p className="text-heading mt-3 text-[28px] leading-none font-semibold">
            {Math.round(rate)}%
          </p>
        </div>
        <Gauge percent={rate} />
      </div>
      <p className="text-subtle text-xs">{caption}</p>
    </Card>
  )
}
