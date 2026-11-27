import { BriefcaseBusiness, CalendarDays, Mail, Pencil, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { formatShortDate, parseDate } from '@/lib/format'
import type { Profile } from '../types'

function Detail({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="text-body flex min-w-0 items-center gap-2 text-sm">
      <span className="text-subtle shrink-0 [&_svg]:size-4">{icon}</span>
      <span className="truncate">{children}</span>
    </li>
  )
}

function joinedLabel(value: string | null) {
  const date = parseDate(value)
  return date ? `Joined ${formatShortDate(value)}, ${date.getFullYear()}` : null
}

interface ProfileHeaderProps {
  profile: Profile
  onEdit: () => void
}

export function ProfileHeader({ profile, onEdit }: ProfileHeaderProps) {
  const { user, stats, projects } = profile
  const joined = joinedLabel(user.joinedAt)
  const isAvailable = user.availability === 'available'

  const figures = [
    { label: 'Tasks completed', value: `${stats.completedTasks}/${stats.totalTasks}` },
    { label: 'Hours worked', value: stats.hoursWorked },
    { label: 'Projects', value: projects.length },
  ]

  return (
    <Card className="gap-6 lg:flex-row lg:items-center">
      <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center">
        <span className="relative w-fit">
          <Avatar name={user.name} src={user.avatarUrl} size="xl" />
          {user.availability && (
            <span
              title={user.availability}
              className={`absolute right-1 bottom-1 size-4 rounded-full ring-3 ring-white ${
                isAvailable ? 'bg-success-500' : 'bg-warning-500'
              }`}
            />
          )}
        </span>

        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-heading text-2xl font-semibold break-words">{user.name}</h1>
              {user.roles.map((role) => (
                <Badge key={role} tone="primary">
                  {role}
                </Badge>
              ))}
            </div>
            {user.jobTitle && <p className="text-body mt-1">{user.jobTitle}</p>}
          </div>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            <Detail icon={<Mail />}>{user.email}</Detail>
            {user.phone && <Detail icon={<Phone />}>{user.phone}</Detail>}
            {user.experience !== null && (
              <Detail icon={<BriefcaseBusiness />}>
                {user.experience} {user.experience === 1 ? 'year' : 'years'} of experience
              </Detail>
            )}
            {joined && <Detail icon={<CalendarDays />}>{joined}</Detail>}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
        <dl className="bg-canvas grid flex-1 grid-cols-3 rounded-xl p-3 text-center lg:w-80">
          {figures.map((figure) => (
            <div key={figure.label} className="px-1">
              <dt className="text-subtle text-xs">{figure.label}</dt>
              <dd className="text-heading mt-1 text-lg font-semibold">{figure.value}</dd>
            </div>
          ))}
        </dl>
        <Button variant="outline" leftIcon={<Pencil className="size-4" />} onClick={onEdit}>
          Edit Profile
        </Button>
      </div>
    </Card>
  )
}
