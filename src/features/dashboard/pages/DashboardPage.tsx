import { ClipboardCheck, ClipboardClock, ClipboardList } from 'lucide-react'
import { TaskActivityChart } from '@/components/TaskActivityChart'
import { Card } from '@/components/ui/Card'
import { ErrorState } from '@/components/ui/ErrorState'
import { AskAiCard } from '@/features/assistant'
import { ActiveProjectsCard } from '../components/ActiveProjectsCard'
import { CompletionRateCard } from '../components/CompletionRateCard'
import { DashboardSkeleton } from '../components/DashboardSkeleton'
import { RecentFilesCard } from '../components/RecentFilesCard'
import { StatCard } from '../components/StatCard'
import { TasksCard } from '../components/TasksCard'
import { TeamsCard } from '../components/TeamsCard'
import { UpcomingMeetingsCard } from '../components/UpcomingMeetingsCard'
import { useDashboard } from '../hooks'

export function DashboardPage() {
  const { data, isPending, isError, error, refetch } = useDashboard()

  if (isPending) return <DashboardSkeleton />

  if (isError) {
    return (
      <Card>
        <ErrorState error={error} onRetry={() => refetch()} />
      </Card>
    )
  }

  const { stats } = data

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <h1 className="sr-only">Dashboard</h1>

      <StatCard
        title="Pending Tasks"
        stat={stats.pending}
        tone="warning"
        icon={<ClipboardClock />}
      />
      <StatCard
        title="In Progress"
        stat={stats.inProgress}
        tone="primary"
        icon={<ClipboardList />}
      />
      <StatCard title="Completed" stat={stats.completed} tone="success" icon={<ClipboardCheck />} />
      <CompletionRateCard rate={stats.completionRate} completed={stats.completed} />

      <div className="sm:col-span-2">
        <TaskActivityChart title="Project overview" data={data.timeline} />
      </div>
      <ActiveProjectsCard projects={data.activeProjects} />
      <RecentFilesCard files={data.recentFiles} />

      <TasksCard tasks={data.tasks} />
      <TeamsCard teams={data.teams} />
      <UpcomingMeetingsCard meetings={data.upcomingMeetings} />
      <AskAiCard />
    </div>
  )
}
