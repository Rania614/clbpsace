import { cn } from '@/lib/cn'

const RADIUS = 34
const ARC_LENGTH = Math.PI * RADIUS

interface GaugeProps {
  percent: number
  className?: string
}

export function Gauge({ percent, className }: GaugeProps) {
  const clamped = Math.min(100, Math.max(0, percent))
  const angle = Math.PI * (1 - clamped / 100)
  const needleX = 40 + Math.cos(angle) * (RADIUS - 10)
  const needleY = 42 - Math.sin(angle) * (RADIUS - 10)

  return (
    <svg viewBox="0 0 80 48" className={cn('h-14 w-24 shrink-0', className)} aria-hidden>
      <path
        d="M6 42a34 34 0 0 1 68 0"
        fill="none"
        stroke="var(--color-line)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M6 42a34 34 0 0 1 68 0"
        fill="none"
        stroke="var(--color-secondary-500)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={ARC_LENGTH}
        strokeDashoffset={ARC_LENGTH * (1 - clamped / 100)}
      />
      <line
        x1="40"
        y1="42"
        x2={needleX}
        y2={needleY}
        stroke="var(--color-secondary-500)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="40"
        cy="42"
        r="3.5"
        fill="white"
        stroke="var(--color-secondary-500)"
        strokeWidth="2"
      />
    </svg>
  )
}
