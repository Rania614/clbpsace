import { useState } from 'react'
import { CreateTaskModal, ProjectBoard, type TaskStatus } from '@/features/tasks'
import { useProjectId } from '../hooks'

export function ProjectTasksTab() {
  const projectId = useProjectId()
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus | null>(null)

  if (!projectId) return null

  return (
    <>
      <ProjectBoard projectId={projectId} onAddTask={setNewTaskStatus} />
      {newTaskStatus && (
        <CreateTaskModal
          projectId={projectId}
          lockProject
          initialStatus={newTaskStatus}
          onClose={() => setNewTaskStatus(null)}
        />
      )}
    </>
  )
}
