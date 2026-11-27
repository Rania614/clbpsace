import { CalendarDays, Plus } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { PillSelect } from '@/components/ui/PillSelect'
import { Skeleton } from '@/components/ui/Skeleton'
import { useProjectOptions } from '@/features/projects'
import { cn } from '@/lib/cn'
import { MeetingCard } from '../components/MeetingCard'
import { MeetingDetailsModal } from '../components/MeetingDetailsModal'
import { ScheduleMeetingModal } from '../components/ScheduleMeetingModal'
import { useMeetings } from '../hooks'
import { timeFilters, type TimeFilter } from '../types'

export function MeetingsPage() {
  const [params, setParams] = useSearchParams()
  const [isScheduling, setIsScheduling] = useState(false)
  const projects = useProjectOptions()

  const timeFilter: TimeFilter = params.get('when') === 'past' ? 'past' : 'upcoming'
  const projectId = Number(params.get('project')) || null
  const page = Math.max(1, Number(params.get('page')) || 1)
  const openMeetingId = Number(params.get('meeting')) || null

  const meetings = useMeetings({ timeFilter, projectId, page })

  const updateParams = (changes: Record<string, string | null>) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        Object.entries(changes).forEach(([key, value]) =>
          value ? next.set(key, value) : next.delete(key),
        )
        return next
      },
      { replace: true },
    )

  const projectOptions = [
    { value: '', label: 'All projects' },
    ...(projects.data ?? []).map(({ id, name }) => ({ value: String(id), label: name })),
  ]

  return (
    <>
      <PageHeader
        title="Meetings"
        actions={
          <Button rightIcon={<Plus className="size-4" />} onClick={() => setIsScheduling(true)}>
            Add Meeting
          </Button>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div
          role="tablist"
          aria-label="Meeting time"
          className="bg-line-soft flex rounded-full p-1"
        >
          {timeFilters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={timeFilter === filter.value}
              onClick={() => updateParams({ when: filter.value, page: null })}
              className={cn(
                'h-8 rounded-full px-4 text-sm transition-colors',
                timeFilter === filter.value
                  ? 'bg-surface text-primary-500 shadow-card font-medium'
                  : 'text-subtle hover:text-heading',
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <PillSelect
          label="Project"
          options={projectOptions}
          value={projectId ? String(projectId) : ''}
          onChange={(event) => updateParams({ project: event.target.value || null, page: null })}
          className="order-last w-full sm:order-none sm:w-64"
        />
        {meetings.data && (
          <span className="text-subtle ml-auto text-sm">
            {meetings.data.total} {meetings.data.total === 1 ? 'meeting' : 'meetings'}
          </span>
        )}
      </div>

      {meetings.isPending ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index}>
              <Skeleton className="rounded-card h-64" />
            </li>
          ))}
        </ul>
      ) : meetings.isError ? (
        <ErrorState error={meetings.error} onRetry={() => meetings.refetch()} />
      ) : meetings.data.items.length === 0 ? (
        <EmptyState
          icon={<CalendarDays />}
          title={timeFilter === 'upcoming' ? 'No upcoming meetings' : 'No past meetings'}
          description={
            timeFilter === 'upcoming'
              ? 'Schedule a meeting to get your team together.'
              : 'Meetings you’ve held will show up here.'
          }
          action={
            timeFilter === 'upcoming' && (
              <Button size="sm" className="mt-2" onClick={() => setIsScheduling(true)}>
                Add Meeting
              </Button>
            )
          }
        />
      ) : (
        <>
          <ul
            className={cn(
              'grid gap-4 transition-opacity sm:grid-cols-2 xl:grid-cols-3',
              meetings.isPlaceholderData && 'opacity-60',
            )}
          >
            {meetings.data.items.map((meeting) => (
              <MeetingCard
                key={meeting.id}
                meeting={meeting}
                onOpen={(id) => updateParams({ meeting: String(id) })}
              />
            ))}
          </ul>
          <Pagination
            page={meetings.data.page}
            totalPages={meetings.data.totalPages}
            onPageChange={(next) => updateParams({ page: String(next) })}
          />
        </>
      )}

      {isScheduling && (
        <ScheduleMeetingModal projectId={projectId} onClose={() => setIsScheduling(false)} />
      )}
      {openMeetingId && (
        <MeetingDetailsModal
          key={openMeetingId}
          meetingId={openMeetingId}
          onClose={() => updateParams({ meeting: null })}
        />
      )}
    </>
  )
}
