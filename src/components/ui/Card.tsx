import type { HTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn('rounded-card bg-surface shadow-card flex flex-col p-4 sm:p-5', className)}
      {...props}
    />
  )
}

interface CardHeaderProps {
  title: ReactNode
  action?: ReactNode
  className?: string
}

export function CardHeader({ title, action, className }: CardHeaderProps) {
  return (
    <header className={cn('mb-4 flex items-center justify-between gap-3', className)}>
      <h2 className="text-heading text-lg font-semibold sm:text-xl">{title}</h2>
      {action}
    </header>
  )
}

export function CardLink({ to, children = 'View All' }: { to: string; children?: ReactNode }) {
  return (
    <Link to={to} className="text-primary-500 text-xs font-medium hover:underline">
      {children}
    </Link>
  )
}
