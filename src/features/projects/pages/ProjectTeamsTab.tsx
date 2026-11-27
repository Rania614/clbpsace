import { UsersRound } from 'lucide-react'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { TeamProgressCard } from '../components/detail/TeamProgressCard'
import { useProjectId, useProjectTeams } from '../hooks'

export function ProjectTeamsTab() {
  const projectId = useProjectId()
  const { data: teams, isPending, isError, error, refetch } = useProjectTeams(projectId ?? 0)

  if (isPending) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-96 rounded-2xl" />
        ))}
      </div>
    )
  }

  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />

  if (teams.length === 0) {
    return (
      <EmptyState
        icon={<UsersRound />}
        title="No teams assigned yet"
        description="Teams added to this project will appear here with their progress."
      />
    )
  }

  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {teams.map((team, index) => (
        <TeamProgressCard key={team.id} team={team} index={index} />
      ))}
    </div>
  )
}
