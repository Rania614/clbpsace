import { CheckCircle2, CircleAlert, FolderKanban, PauseCircle } from 'lucide-react'
import { Link } from 'react-router'
import { PriorityBadge } from '@/components/PriorityBadge'
import { TaskActivityChart } from '@/components/TaskActivityChart'
import { Badge } from '@/components/ui/Badge'
import { Card, CardHeader } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'
import { formatShortDate } from '@/lib/format'
import { useProjectsReport } from '../hooks'
import type { ProjectReportRow } from '../types'
import { MetricCard } from './MetricCard'
import { RateCard } from './RateCard'
import { ReportQueryState } from './ReportQueryState'

const statusColor: Record<string, string> = {
  Pending: 'text-subtle',
  'In Progress': 'text-primary-500',
  'On Hold': 'text-warning-500',
  Completed: 'text-success-500',
  Cancelled: 'text-danger-500',
}

function StatusText({ status }: { status: string }) {
  return <span className={cn('text-sm', statusColor[status] ?? 'text-subtle')}>{status}</span>
}

function ProjectName({ project }: { project: ProjectReportRow }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Link
        to={`/projects/${project.id}`}
        className="text-heading hover:text-primary-500 truncate font-medium"
      >
        {project.name}
      </Link>
      {project.isDelayed && <Badge tone="danger">Delayed</Badge>}
    </span>
  )
}

function Progress({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-3">
      <ProgressBar value={value} tone={value >= 100 ? 'success' : 'primary'} label="Progress" />
      <span className="text-heading w-10 shrink-0 text-right text-xs">{Math.round(value)}%</span>
    </span>
  )
}

export function ProjectsReportView() {
  const query = useProjectsReport()

  return (
    <ReportQueryState query={query}>
      {({ summary, projects, activity }) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <MetricCard
              label="Total projects"
              value={summary.total}
              caption={`${projects.filter(({ status }) => status === 'In Progress').length} in progress`}
              icon={<FolderKanban />}
            />
            <MetricCard
              label="Completed"
              value={summary.completed}
              icon={<CheckCircle2 />}
              tone="success"
            />
            <MetricCard
              label="Delayed"
              value={summary.delayed}
              caption="Past their deadline"
              icon={<CircleAlert />}
              tone="danger"
            />
            <MetricCard
              label="On hold"
              value={summary.onHold}
              icon={<PauseCircle />}
              tone="warning"
            />
            <RateCard
              title="Average completion"
              rate={summary.averageCompletion}
              caption="Across all projects"
            />
          </div>

          <TaskActivityChart
            title="Project activity"
            data={activity}
            seriesLabels={{ created: 'New projects', completed: 'Completed tasks' }}
          />

          <Card className="p-0 sm:p-0">
            <CardHeader title="All projects" className="mb-0 px-4 pt-4 sm:px-5 sm:pt-5" />

            <ul className="divide-line-soft divide-y md:hidden">
              {projects.map((project) => (
                <li key={project.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <ProjectName project={project} />
                    <PriorityBadge priority={project.priority} />
                  </div>
                  <Progress value={project.progress} />
                  <p className="text-subtle flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    <StatusText status={project.status} />
                    <span>
                      {project.completedTasksCount}/{project.tasksCount} tasks
                    </span>
                    <span>Due {formatShortDate(project.deadline)}</span>
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-subtle text-xs">
                  <tr className="border-line-soft border-b">
                    <th className="px-5 py-3 font-normal">Project</th>
                    <th className="px-3 py-3 font-normal">Status</th>
                    <th className="px-3 py-3 font-normal">Priority</th>
                    <th className="px-3 py-3 font-normal">Tasks</th>
                    <th className="px-3 py-3 font-normal">Teams</th>
                    <th className="px-3 py-3 font-normal">Deadline</th>
                    <th className="w-48 px-5 py-3 font-normal">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-line-soft divide-y">
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td className="max-w-72 px-5 py-3">
                        <ProjectName project={project} />
                      </td>
                      <td className="px-3 py-3">
                        <StatusText status={project.status} />
                      </td>
                      <td className="px-3 py-3">
                        <PriorityBadge priority={project.priority} />
                      </td>
                      <td className="text-body px-3 py-3">
                        {project.completedTasksCount}/{project.tasksCount}
                      </td>
                      <td className="text-body px-3 py-3">{project.teamsCount}</td>
                      <td
                        className={cn(
                          'px-3 py-3',
                          project.isDelayed ? 'text-danger-500' : 'text-body',
                        )}
                      >
                        {formatShortDate(project.deadline)}
                      </td>
                      <td className="px-5 py-3">
                        <Progress value={project.progress} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </ReportQueryState>
  )
}
