import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn('text-heading text-xl font-medium tracking-tight sm:text-2xl', className)}
    >
      Collabspace
    </Link>
  )
}
