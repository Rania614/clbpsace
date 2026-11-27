import { useState } from 'react'
import { cn } from '@/lib/cn'

const sizes = {
  sm: 'size-7 text-[9px]',
  md: 'size-9 text-xs',
  lg: 'size-14 text-base',
  xl: 'size-24 text-2xl',
} as const

interface AvatarProps {
  name: string
  src?: string | null
  size?: keyof typeof sizes
  className?: string
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showImage = Boolean(src) && src !== failedSrc

  return (
    <span
      className={cn(
        'bg-primary-50 text-primary-500 inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold',
        sizes[size],
        className,
      )}
    >
      {showImage ? (
        <img
          src={src ?? undefined}
          alt={name}
          onError={() => setFailedSrc(src ?? null)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-label={name}>{getInitials(name)}</span>
      )}
    </span>
  )
}

interface AvatarGroupProps {
  people: { id: number | string; name: string; avatarUrl?: string | null }[]
  max?: number
}

export function AvatarGroup({ people, max = 3 }: AvatarGroupProps) {
  const visible = people.slice(0, max)
  const hiddenCount = people.length - visible.length

  return (
    <div className="flex -space-x-1.5">
      {visible.map((person) => (
        <Avatar
          key={person.id}
          name={person.name}
          src={person.avatarUrl}
          size="sm"
          className="ring-2 ring-white"
        />
      ))}
      {hiddenCount > 0 && (
        <span className="bg-field text-subtle inline-flex size-7 items-center justify-center rounded-full text-[9px] font-semibold ring-2 ring-white">
          +{hiddenCount}
        </span>
      )}
    </div>
  )
}
