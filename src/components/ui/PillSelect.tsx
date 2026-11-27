import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface PillSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: readonly { value: string; label: string }[]
}

export function PillSelect({ label, options, className, ...props }: PillSelectProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        aria-label={label}
        className="border-heading/80 text-heading hover:bg-surface h-10 w-full cursor-pointer appearance-none rounded-xl border bg-transparent pr-9 pl-3 text-xs outline-none"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="text-heading pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
    </div>
  )
}
