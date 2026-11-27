import {
  Activity as ActivityIcon,
  CalendarDays,
  FileText,
  FolderKanban,
  ListChecks,
  MessageSquare,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router'
import { PriorityBadge } from '@/components/PriorityBadge'
import { Card, CardHeader } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { formatRelative, formatShortDate } from '@/lib/format'
import type { Profile } from '../types'

const categoryIcons = {
  chat: MessageSquare,
  task: ListChecks,
  project: FolderKanban,
  meeting: CalendarDays,
  file: FileText,
  profile: UserRound,
} as const

function ActivityGlyph({ category }: { category: string }) {
  const Icon = categoryIcons[category as keyof typeof categoryIcons] ?? ActivityIcon
  return (
    <span className="bg-primary-50 text-primary-500 grid size-8 shrink-0 place-items-center rounded-full">
      <Icon className="size-4" />
    </span>
  )
}

export function ProfileOverview({ profile }: { profile: Profile }) {
  const { user, activities, projects } = profile

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader title="About" />
          <p className="text-body text-sm whitespace-pre-line">
            {user.about || 'No bio yet. Add one from the Settings tab.'}
          </p>
        </Card>

        <Card>
          <CardHeader title="Recent activity" />
          {activities.length === 0 ? (
            <EmptyState icon={<ActivityIcon />} title="Nothing yet" />
          ) : (
            <ol className="space-y-4">
              {activities.map((activity) => (
                <li key={activity.id} className="flex gap-3">
                  <ActivityGlyph category={activity.category} />
                  <div className="min-w-0">
                    <p className="text-heading text-sm break-words">{activity.description}</p>
                    <p className="text-subtle mt-0.5 text-xs">
                      {formatRelative(activity.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <Card className="lg:col-span-3">
        <CardHeader title="My projects" />
        {projects.length === 0 ? (
          <EmptyState icon={<FolderKanban />} title="You’re not on any project yet" />
        ) : (
          <ul className="divide-line-soft divide-y">
            {projects.map((project) => (
              <li key={project.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-heading hover:text-primary-500 block truncate font-medium"
                    >
                      {project.name}
                    </Link>
                    <p className="text-subtle mt-0.5 text-xs">
                      {[project.role, project.status, `Due ${formatShortDate(project.deadline)}`]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <PriorityBadge priority={project.priority} />
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <ProgressBar
                    value={project.progress}
                    tone={project.progress >= 100 ? 'success' : 'primary'}
                    label={`${project.name} progress`}
                  />
                  <span className="text-heading w-10 shrink-0 text-right text-xs">
                    {Math.round(project.progress)}%
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
