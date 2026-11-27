import { TaskActivityChart } from '@/components/TaskActivityChart'
import { Card, CardHeader } from '@/components/ui/Card'
import { ProjectDetailsCard } from '../components/detail/ProjectDetailsCard'
import { ProjectMembersCard } from '../components/detail/ProjectMembersCard'
import { ProjectProgressCard } from '../components/detail/ProjectProgressCard'
import { useProjectId, useProjectOverview } from '../hooks'

export function ProjectOverviewTab() {
  const projectId = useProjectId()
  const { data: project } = useProjectOverview(projectId ?? 0)

  if (!project) return null

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_345px]">
      <div className="space-y-6">
        <Card>
          <CardHeader title="Description" className="mb-2" />
          <p className="text-body max-w-2xl text-sm leading-relaxed">
            {project.description || 'No description has been added to this project yet.'}
          </p>
        </Card>
        <TaskActivityChart title="Project overview" data={project.activity} />
        <ProjectDetailsCard project={project} />
      </div>
      <div className="space-y-6">
        <ProjectProgressCard progress={project.progress} tasks={project.tasks} />
        <ProjectMembersCard members={project.members} />
      </div>
    </div>
  )
}
