import { ChartSpline } from 'lucide-react'
import { useId } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCompact } from '@/lib/format'
import { Card, CardHeader } from './ui/Card'
import { EmptyState } from './ui/EmptyState'

export interface TaskActivityPoint {
  label: string
  created: number
  completed: number
}

const AXIS_TICK = { fill: 'var(--color-subtle)', fontSize: 12 }

const defaultLabels = { created: 'Created tasks', completed: 'Completed tasks' }

const colors = {
  created: 'var(--color-primary-500)',
  completed: 'var(--color-success-500)',
} as const

interface TaskActivityChartProps {
  title: string
  data: TaskActivityPoint[]
  seriesLabels?: { created: string; completed: string }
}

export function TaskActivityChart({
  title,
  data,
  seriesLabels = defaultLabels,
}: TaskActivityChartProps) {
  const series = (['created', 'completed'] as const).map((key) => ({
    key,
    name: seriesLabels[key],
    color: colors[key],
  }))
  const gradientId = useId()

  return (
    <Card className="min-h-72">
      <CardHeader title={title} action={<span className="text-subtle text-xs">This Year</span>} />
      {data.length === 0 ? (
        <EmptyState icon={<ChartSpline />} title="No activity yet" />
      ) : (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
              <defs>
                {series.map(({ key, color }) => (
                  <linearGradient key={key} id={`${gradientId}-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.12} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid vertical={false} stroke="var(--color-line-soft)" />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={AXIS_TICK} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={AXIS_TICK}
                tickFormatter={formatCompact}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ stroke: 'var(--color-primary-100)' }}
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: 'var(--shadow-pop)' }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, top: -4 }}
              />
              {series.map(({ key, name, color }) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={name}
                  stroke={color}
                  strokeWidth={2}
                  fill={`url(#${gradientId}-${key})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}
