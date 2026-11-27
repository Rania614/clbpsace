import { ProjectFiles } from '@/features/files'
import { useProjectId } from '../hooks'

export function ProjectFilesTab() {
  const projectId = useProjectId()
  return projectId ? <ProjectFiles projectId={projectId} /> : null
}
