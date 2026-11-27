import { CalendarCheck, CheckCircle2, CircleAlert, FileUp } from 'lucide-react'
import { TaskActivityChart } from '@/components/TaskActivityChart'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Gauge } from '@/components/ui/Gauge'
import { useMyReport } from '../hooks'
import { MetricCard } from './MetricCard'
import { RateCard } from './RateCard'
import { ReportQueryState } from './ReportQueryState'

function levelTone(score: number) {
  if (score >= 75) return 'success'
  if (score >= 50) return 'warning'
  return 'danger'
}

export function MyReportView() {
  const query = useMyReport()

  return (
    <ReportQueryState query={query}>
      {({ tasks, meetings, files, productivity, activity }) => (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="items-center justify-center gap-3 text-center">
              <h3 className="text-subtle text-sm">Productivity score</h3>
              <Gauge percent={productivity.score} className="h-24 w-40" />
              <p className="text-heading text-[31px] leading-none font-semibold">
                {Math.round(productivity.score)}
              </p>
              <Badge tone={levelTone(productivity.score)}>{productivity.level}</Badge>
            </Card>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              <MetricCard
                label="Tasks completed"
                value={`${tasks.completed}/${tasks.assigned}`}
                caption={`${tasks.inProgress} in progress · ${tasks.pending} pending`}
                icon={<CheckCircle2 />}
                tone="success"
              />
              <MetricCard
                label="Overdue tasks"
                value={tasks.overdue}
                icon={<CircleAlert />}
                tone="danger"
              />
              <MetricCard
                label="Meetings attended"
                value={`${meetings.attended}/${meetings.invited}`}
                caption={`${Math.round(meetings.attendanceRate)}% attendance`}
                icon={<CalendarCheck />}
                tone="violet"
              />
              <MetricCard
                label="Files uploaded"
                value={files.uploaded}
                caption={files.size}
                icon={<FileUp />}
                tone="teal"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <TaskActivityChart title="My task activity" data={activity} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <RateCard
                title="Completion rate"
                rate={tasks.completionRate}
                caption="Of the tasks assigned to you"
              />
              <RateCard
                title="On-time rate"
                rate={tasks.onTimeRate}
                caption="Finished by their due date"
              />
            </div>
          </div>
        </div>
      )}
    </ReportQueryState>
  )
}
