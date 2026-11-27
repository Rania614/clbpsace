import type { ComponentType } from 'react'
import { useSearchParams } from 'react-router'
import { PageHeader } from '@/components/ui/PageHeader'
import { SegmentTabs } from '@/components/ui/SegmentTabs'
import { MyReportView } from '../components/MyReportView'
import { ProjectsReportView } from '../components/ProjectsReportView'
import { TasksReportView } from '../components/TasksReportView'
import { TeamsReportView } from '../components/TeamsReportView'
import { reportViews, type ReportView } from '../types'

const views: Record<ReportView, ComponentType> = {
  projects: ProjectsReportView,
  tasks: TasksReportView,
  teams: TeamsReportView,
  me: MyReportView,
}

function isReportView(value: string | null): value is ReportView {
  return reportViews.some((view) => view.value === value)
}

export function ReportsPage() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('view')
  const active: ReportView = isReportView(requested) ? requested : 'projects'
  const ActiveView = views[active]

  return (
    <>
      <PageHeader
        title="Reports"
        description="How projects, tasks and teams are doing this year."
      />
      <SegmentTabs
        label="Report type"
        items={reportViews}
        value={active}
        onChange={(view) => setParams({ view }, { replace: true })}
      />
      <ActiveView />
    </>
  )
}
