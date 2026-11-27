import { cn } from '@/lib/cn'

export function fieldFrame(hasError: boolean, className?: string) {
  return cn(
    'bg-surface relative flex items-center gap-2 rounded-lg border px-3 transition-colors',
    'focus-within:border-primary-500',
    hasError ? 'border-danger-500' : 'border-line-strong',
    className,
  )
}

export const fieldLabel =
  'bg-surface text-subtle absolute -top-2 left-2.5 px-1 text-[11px] leading-4'

export function fieldMessage(hasError: boolean) {
  return cn('mt-1.5 text-xs', hasError ? 'text-danger-500' : 'text-body')
}
