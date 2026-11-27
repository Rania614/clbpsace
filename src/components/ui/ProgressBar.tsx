import { cn } from '@/lib/cn'

const tones = {
  primary: { track: 'bg-primary-50', bar: 'bg-primary-500' },
  success: { track: 'bg-success-50', bar: 'bg-success-500' },
  warning: { track: 'bg-warning-50', bar: 'bg-warning-500' },
  violet: { track: 'bg-violet-50', bar: 'bg-violet-500' },
  teal: { track: 'bg-teal-50', bar: 'bg-teal-500' },
  danger: { track: 'bg-danger-50', bar: 'bg-danger-500' },
} as const

export type ProgressTone = keyof typeof tones

interface ProgressBarProps {
  value: number
  tone?: ProgressTone
  label?: string
  className?: string
}

export function ProgressBar({ value, tone = 'primary', label, className }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, Math.round(value)))
  const colors = tones[tone]

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-label={label}
      className={cn('h-1.5 w-full overflow-hidden rounded-full', colors.track, className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500', colors.bar)}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
