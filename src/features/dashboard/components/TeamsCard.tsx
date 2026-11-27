import { UsersRound } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Card, CardHeader } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import type { TeamSummary } from '../types'

const pluralize = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

export function TeamsCard({ teams }: { teams: TeamSummary[] }) {
  return (
    <Card>
      <CardHeader title="Teams" />
      {teams.length === 0 ? (
        <EmptyState icon={<UsersRound />} title="No teams yet" />
      ) : (
        <>
          <div className="text-heading mb-3 flex justify-between text-xs font-medium">
            <span>Name</span>
            <span>Projects</span>
          </div>
          <ul className="space-y-4">
            {teams.slice(0, 6).map((team) => (
              <li key={team.id} className="flex items-center gap-3">
                <Avatar name={team.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-heading truncate text-xs font-medium">{team.name}</p>
                  <p className="text-subtle text-[11px]">
                    {pluralize(team.membersCount, 'member')}
                  </p>
                </div>
                <span className="text-heading text-xs">{team.projectsCount}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
