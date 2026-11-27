import { FolderKanban, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PillSelect } from '@/components/ui/PillSelect'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/features/auth'
import { useProjectOptions } from '@/features/projects'
import { CreateTaskModal } from '../components/CreateTaskModal'
import { ProjectBoard } from '../components/ProjectBoard'
import type { TaskStatus } from '../types'

const scopeOptions = [
  { value: 'mine', label: 'My Tasks' },
  { value: 'all', label: 'All Tasks' },
] as const

type Scope = (typeof scopeOptions)[number]['value']

export function TasksPage() {
  const { user } = useAuth()
  const projects = useProjectOptions()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus | null>(null)

  const scope: Scope = params.get('scope') === 'all' ? 'all' : 'mine'
  const projectId = Number(params.get('project')) || projects.data?.[0]?.id || 0

  const updateParam = (key: string, value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.set(key, value)
        return next
      },
      { replace: true },
    )

  const projectOptions = (projects.data ?? []).map(({ id, name }) => ({
    value: String(id),
    label: name,
  }))

  return (
    <>
      <h1 className="sr-only">Tasks</h1>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search tasks</span>
          <Search className="text-heading pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="bg-line-soft placeholder:text-heading focus:border-primary-500 h-10 w-full rounded-full border border-transparent pr-4 pl-10 text-sm outline-none"
          />
        </label>
        {projectOptions.length > 0 && (
          <PillSelect
            label="Project"
            options={projectOptions}
            value={String(projectId)}
            onChange={(event) => updateParam('project', event.target.value)}
            className="min-w-0 flex-1 sm:max-w-56 sm:flex-none"
          />
        )}
        <PillSelect
          label="Whose tasks"
          options={scopeOptions}
          value={scope}
          onChange={(event) => updateParam('scope', event.target.value)}
        />
        <Button
          rightIcon={<Plus className="size-4" />}
          onClick={() => setNewTaskStatus('Pending')}
          className="w-full sm:ml-auto sm:w-auto"
        >
          Create Task
        </Button>
      </div>

      {projects.isPending ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-96 rounded-2xl" />
          ))}
        </div>
      ) : projectId === 0 ? (
        <EmptyState
          icon={<FolderKanban />}
          title="No projects yet"
          description="Tasks live inside projects. Create a project first, then add tasks to it."
        />
      ) : (
        <ProjectBoard
          projectId={projectId}
          filters={{ search, assigneeId: scope === 'mine' ? user?.id : null }}
          onAddTask={setNewTaskStatus}
        />
      )}

      {newTaskStatus && (
        <CreateTaskModal
          projectId={projectId || undefined}
          initialStatus={newTaskStatus}
          onClose={() => setNewTaskStatus(null)}
        />
      )}
    </>
  )
}
