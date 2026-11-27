import { ListChecks, UsersRound, UserRound } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useTeamsReport } from '../hooks'
import { MetricCard } from './MetricCard'
import { ReportQueryState } from './ReportQueryState'

export function TeamsReportView() {
  const query = useTeamsReport()

  return (
    <ReportQueryState query={query}>
      {({ summary, teams }) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <MetricCard label="Teams" value={summary.teams} icon={<UsersRound />} />
            <MetricCard
              label="Members"
              value={summary.members}
              icon={<UserRound />}
              tone="violet"
            />
            <MetricCard
              label="Assigned tasks"
              value={summary.assignedTasks}
              icon={<ListChecks />}
              tone="teal"
            />
          </div>

          {teams.length === 0 ? (
            <Card>
              <EmptyState icon={<UsersRound />} title="No teams yet" />
            </Card>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[...teams]
                .sort((a, b) => b.workloadShare - a.workloadShare)
                .map((team) => (
                  <li key={team.id}>
                    <Card className="h-full gap-4">
                      <CardHeader
                        className="mb-0 items-start"
                        title={<span className="text-base">{team.name}</span>}
                        action={
                          <span className="text-subtle shrink-0 text-xs">
                            {team.membersCount} members
                          </span>
                        }
                      />
                      {team.description && (
                        <p className="text-body line-clamp-2 text-sm">{team.description}</p>
                      )}

                      <div className="mt-auto space-y-3">
                        <div>
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="text-subtle">Completion</span>
                            <span className="text-heading font-medium">
                              {Math.round(team.completionRate)}%
                            </span>
                          </div>
                          <ProgressBar
                            value={team.completionRate}
                            tone="success"
                            label={`${team.name} completion`}
                          />
                        </div>
                        <div>
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="text-subtle">Share of workload</span>
                            <span className="text-heading font-medium">
                              {Math.round(team.workloadShare)}%
                            </span>
                          </div>
                          <ProgressBar
                            value={team.workloadShare}
                            tone="violet"
                            label={`${team.name} workload share`}
                          />
                        </div>
                      </div>

                      <dl className="border-line-soft grid grid-cols-3 border-t pt-4 text-center">
                        {[
                          ['Tasks', team.totalTasks],
                          ['Done', team.completedTasks],
                          ['Open', team.pendingTasks],
                        ].map(([label, value]) => (
                          <div key={label}>
                            <dt className="text-subtle text-xs">{label}</dt>
                            <dd className="text-heading mt-1 font-semibold">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </Card>
                  </li>
                ))}
            </ul>
          )}
        </div>
      )}
    </ReportQueryState>
  )
}
