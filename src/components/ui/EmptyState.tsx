import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center',
        className,
      )}
    >
      {icon && <span className="text-muted [&_svg]:size-8">{icon}</span>}
      <p className="text-heading text-sm font-medium">{title}</p>
      {description && <p className="text-body max-w-xs text-xs">{description}</p>}
      {action}
    </div>
  )
}
