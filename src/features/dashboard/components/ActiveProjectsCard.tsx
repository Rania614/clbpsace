import { BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router'
import { Card, CardHeader, CardLink } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'
import type { ProjectProgress } from '../types'

const accents = [
  { icon: 'bg-violet-50 text-violet-500', tone: 'violet' },
  { icon: 'bg-teal-50 text-teal-500', tone: 'teal' },
  { icon: 'bg-primary-50 text-primary-500', tone: 'primary' },
] as const

export function ActiveProjectsCard({ projects }: { projects: ProjectProgress[] }) {
  return (
    <Card>
      <CardHeader title="Active Projects" action={<CardLink to="/projects" />} />
      {projects.length === 0 ? (
        <EmptyState icon={<BriefcaseBusiness />} title="No active projects" />
      ) : (
        <ul className="space-y-3">
          {projects.slice(0, 2).map((project, index) => {
            const accent = accents[index % accents.length]
            return (
              <li key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className="border-line hover:border-primary-100 block rounded-xl border p-2.5 transition-colors"
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <span
                      className={cn('grid size-8 place-items-center rounded-full', accent.icon)}
                    >
                      <BriefcaseBusiness className="size-4" />
                    </span>
                    <span className="text-heading truncate text-sm font-medium">
                      {project.name}
                    </span>
                  </div>
                  <ProgressBar
                    value={project.progress}
                    tone={accent.tone}
                    label={`${project.name} progress`}
                    className="h-2"
                  />
                  <p className="text-heading mt-2 flex justify-between text-xs">
                    <span>
                      Task: {project.completedTasks} /{project.totalTasks}
                    </span>
                    <span className="text-subtle">{Math.round(project.progress)}%</span>
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
