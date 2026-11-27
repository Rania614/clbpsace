import { Video } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { MeetingPhase } from '../timing'

interface JoinButtonProps {
  link: string | null
  phase: MeetingPhase
  className?: string
}

export function JoinButton({ link, phase, className }: JoinButtonProps) {
  if (!link || phase === 'ended' || phase === 'cancelled') return null

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      onClick={(event) => event.stopPropagation()}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors',
        phase === 'live'
          ? 'bg-primary-500 hover:bg-primary-600 text-white'
          : 'border-primary-500 text-primary-500 hover:bg-primary-50 border',
        className,
      )}
    >
      <Video className="size-3.5" />
      Join
    </a>
  )
}
