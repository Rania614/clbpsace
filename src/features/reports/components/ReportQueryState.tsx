import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'

interface ReportQueryStateProps<T> {
  query: UseQueryResult<T>
  children: (data: T) => ReactNode
}

export function ReportQueryState<T>({ query, children }: ReportQueryStateProps<T>) {
  if (query.isPending) {
    return (
      <div className="space-y-6" aria-busy>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="rounded-card h-32" />
          ))}
        </div>
        <Skeleton className="rounded-card h-72" />
        <Skeleton className="rounded-card h-80" />
      </div>
    )
  }

  if (query.isError) return <ErrorState error={query.error} onRetry={() => query.refetch()} />

  return children(query.data)
}
