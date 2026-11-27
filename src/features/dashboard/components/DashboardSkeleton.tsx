import { Skeleton } from '@/components/ui/Skeleton'

export function DashboardSkeleton() {
  return (
    <div aria-busy className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={`stat-${index}`} className="h-40 rounded-2xl" />
      ))}
      <Skeleton className="h-72 rounded-2xl sm:col-span-2" />
      <Skeleton className="h-72 rounded-2xl" />
      <Skeleton className="h-72 rounded-2xl" />
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={`panel-${index}`} className="h-[414px] rounded-2xl" />
      ))}
    </div>
  )
}
