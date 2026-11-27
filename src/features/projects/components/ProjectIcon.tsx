import { BriefcaseBusiness } from 'lucide-react'
import { cn } from '@/lib/cn'

const accents = [
  'bg-violet-50 text-violet-500',
  'bg-teal-50 text-teal-500',
  'bg-primary-50 text-primary-500',
  'bg-warning-50 text-warning-500',
]

export function ProjectIcon({ id, className }: { id: number; className?: string }) {
  return (
    <span
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-full',
        accents[id % accents.length],
        className,
      )}
    >
      <BriefcaseBusiness className="size-4" />
    </span>
  )
}
