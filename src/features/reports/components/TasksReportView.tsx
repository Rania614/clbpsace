import { CheckCircle2, CircleAlert, ListTodo, Timer } from 'lucide-react'
import { TaskActivityChart } from '@/components/TaskActivityChart'
import { useTasksReport } from '../hooks'
import { BreakdownCard } from './BreakdownCard'
import { MetricCard } from './MetricCard'
import { RateCard } from './RateCard'
import { ReportQueryState } from './ReportQueryState'

const priorityTones = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger',
  Critical: 'violet',
} as const

const statusTones = {
  Pending: 'warning',
  'In Progress': 'primary',
  'In Review': 'violet',
  Completed: 'success',
} as const

export function TasksReportView() {
  const query = useTasksReport()

  return (
    <ReportQueryState query={query}>
      {({ summary, byPriority, byStatus, activity }) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Total tasks"
              value={summary.total}
              caption={`${summary.pending} pending · ${summary.inReview} in review`}
              icon={<ListTodo />}
            />
            <MetricCard
              label="In progress"
              value={summary.inProgress}
              icon={<Timer />}
              tone="violet"
            />
            <MetricCard
              label="Completed"
              value={summary.completed}
              icon={<CheckCircle2 />}
              tone="success"
            />
            <MetricCard
              label="Overdue"
              value={summary.overdue}
              caption="Open tasks past their due date"
              icon={<CircleAlert />}
              tone="danger"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <TaskActivityChart title="Created vs completed" data={activity} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <RateCard
                title="Completion rate"
                rate={summary.completionRate}
                caption={`${summary.completed} of ${summary.total} tasks done`}
              />
              <RateCard
                title="On-time completion"
                rate={summary.onTimeRate}
                caption="Completed tasks finished by their due date"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <BreakdownCard title="By status" items={byStatus} tones={statusTones} />
            <BreakdownCard title="By priority" items={byPriority} tones={priorityTones} />
          </div>
        </div>
      )}
    </ReportQueryState>
  )
}
