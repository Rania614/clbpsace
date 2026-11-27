import { BriefcaseBusiness, Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { PillSelect } from '@/components/ui/PillSelect'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDebouncedValue } from '@/lib/hooks/use-debounced-value'
import { CreateProjectModal } from '../components/CreateProjectModal'
import { ProjectsTable } from '../components/ProjectsTable'
import { useProjects } from '../hooks'
import {
  projectSorts,
  projectStatuses,
  type ProjectFilters,
  type ProjectSort,
  type ProjectStatus,
} from '../types'

const statusOptions = [
  { value: '', label: 'All Projects' },
  ...projectStatuses.map((status) => ({ value: status, label: status })),
]

function readFilters(params: URLSearchParams): ProjectFilters {
  return {
    page: Number(params.get('page')) || 1,
    search: params.get('search') ?? '',
    status: (params.get('status') as ProjectStatus | null) ?? '',
    sort: (params.get('sort') as ProjectSort | null) ?? 'newest',
  }
}

export function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const [searchDraft, setSearchDraft] = useState(filters.search)
  const debouncedSearch = useDebouncedValue(searchDraft)
  const [isCreating, setIsCreating] = useState(false)
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useProjects(filters)

  const updateFilters = (changes: Partial<ProjectFilters>) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        Object.entries({ page: 1, ...changes }).forEach(([key, value]) => {
          if (value === '' || (key === 'page' && value === 1)) next.delete(key)
          else next.set(key, String(value))
        })
        return next
      },
      { replace: true },
    )
  }

  useEffect(() => {
    if (debouncedSearch !== filters.search) updateFilters({ search: debouncedSearch })
    // Only react to the user's typing, not to URL changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  return (
    <>
      <PageHeader
        title="All Projects"
        actions={
          <Button rightIcon={<Plus className="size-4" />} onClick={() => setIsCreating(true)}>
            Add Project
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search projects</span>
          <Search className="text-heading pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={searchDraft}
            onChange={(event) => setSearchDraft(event.target.value)}
            placeholder="Search"
            className="bg-surface placeholder:text-heading focus:border-primary-500 h-10 w-full rounded-full border border-transparent pr-4 pl-10 text-sm outline-none"
          />
        </label>
        <div className="flex gap-3">
          <PillSelect
            label="Filter by status"
            options={statusOptions}
            value={filters.status}
            onChange={(event) => updateFilters({ status: event.target.value as ProjectStatus })}
          />
          <PillSelect
            label="Sort projects"
            options={projectSorts}
            value={filters.sort}
            onChange={(event) => updateFilters({ sort: event.target.value as ProjectSort })}
          />
        </div>
      </div>

      {isPending ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-14" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={<BriefcaseBusiness />}
          title={
            filters.search || filters.status ? 'No projects match your filters' : 'No projects yet'
          }
          description="Try a different search, or create a new project."
        />
      ) : (
        <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
          <ProjectsTable projects={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPageChange={(page) => updateFilters({ page })}
          />
        </div>
      )}

      <CreateProjectModal open={isCreating} onClose={() => setIsCreating(false)} />
    </>
  )
}
