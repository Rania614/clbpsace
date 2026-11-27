import { ChevronRight, SearchX } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { TabNav } from '@/components/ui/TabNav'
import { ApiError } from '@/lib/api/errors'
import { DueDateCard } from '../components/detail/DueDateCard'
import { useProjectId, useProjectOverview } from '../hooks'

const tabs = [
  { label: 'Overview', to: '', end: true },
  { label: 'Tasks', to: 'tasks' },
  { label: 'Teams', to: 'teams' },
  { label: 'Files', to: 'files' },
] as const

function ProjectNotFound() {
  return (
    <EmptyState
      icon={<SearchX />}
      title="Project not found"
      description="It may have been deleted, or you don’t have access to it."
      action={
        <Link to="/projects" className="text-primary-500 text-sm font-medium hover:underline">
          Back to all projects
        </Link>
      }
    />
  )
}

function ProjectHeaderSkeleton() {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-9 w-64" />
      </div>
      <Skeleton className="h-20 w-full rounded-xl sm:w-80" />
    </div>
  )
}

export function ProjectLayout() {
  const projectId = useProjectId()
  const overview = useProjectOverview(projectId ?? 0)

  if (projectId === null) return <ProjectNotFound />
  if (overview.isPending) return <ProjectHeaderSkeleton />
  if (overview.isError) {
    const { status } = overview.error instanceof ApiError ? overview.error : { status: null }
    if (status === 404 || status === 403) return <ProjectNotFound />
    return <ErrorState error={overview.error} onRetry={() => overview.refetch()} />
  }

  const project = overview.data

  return (
    <>
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-subtle mb-2 flex items-center gap-2 text-sm">
            <Link to="/projects" className="hover:text-heading">
              Projects
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-heading truncate" aria-current="page">
              {project.name}
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-heading text-2xl font-semibold sm:text-[31px]">{project.name}</h1>
            <Badge tone="success" className="rounded-full px-2.5 py-1">
              {Math.round(project.progress)}% Completed
            </Badge>
          </div>
        </div>
        <DueDateCard schedule={project.schedule} />
      </header>

      <div className="mb-6">
        <TabNav label="Project sections" tabs={tabs} />
      </div>

      <Outlet />
    </>
  )
}
