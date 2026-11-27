import { BadgeCheck } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'
import type { ProjectTeam } from '../../types'

const accents = [
  'bg-pink-50 text-pink-600',
  'bg-violet-50 text-violet-500',
  'bg-teal-50 text-teal-500',
  'bg-line text-heading',
]

const padRatio = (completed: number, total: number) =>
  `${String(completed).padStart(2, '0')}/${String(total).padStart(2, '0')}`

interface TeamProgressCardProps {
  team: ProjectTeam
  index: number
}

export function TeamProgressCard({ team, index }: TeamProgressCardProps) {
  const accent = accents[index % accents.length]

  return (
    <section className="bg-surface shadow-card overflow-hidden rounded-2xl">
      <header className={cn('flex items-center justify-between gap-3 px-4 py-4', accent)}>
        <h2 className="text-heading truncate text-xl font-medium">{team.name}</h2>
        <span className="shrink-0 text-xs">{Math.round(team.progress)}% Completed</span>
      </header>

      <div className="p-3">
        <div className="text-heading mb-2 flex justify-between px-1 text-xs">
          <span>Name</span>
          <span>Tasks</span>
        </div>
        <ul className="divide-line-soft divide-y">
          {team.members.map((member) => (
            <li key={member.id} className="flex items-center gap-3 px-1 py-3">
              <span className="relative">
                <Avatar name={member.name} src={member.avatarUrl} />
                {member.isLeader && (
                  <BadgeCheck
                    aria-label="Team leader"
                    className="fill-primary-500 absolute -top-1 -right-1 size-4 text-white"
                  />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-baseline gap-2">
                  <span className="text-heading truncate text-sm">{member.name}</span>
                  <span className="text-subtle truncate text-[11px]">{member.role}</span>
                </p>
                <ProgressBar
                  value={member.progress}
                  label={`${member.name} task progress`}
                  className="mt-1.5 h-1"
                />
              </div>
              <span className="text-heading self-end text-xs">
                {padRatio(member.completedTasks, member.totalTasks)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
