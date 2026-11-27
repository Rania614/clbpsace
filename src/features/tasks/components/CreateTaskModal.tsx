import { zodResolver } from '@hookform/resolvers/zod'
import { ListChecks } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { FileDropzone } from '@/components/ui/FileDropzone'
import { FormAlert } from '@/components/ui/FormAlert'
import { Modal } from '@/components/ui/Modal'
import { SelectField } from '@/components/ui/SelectField'
import { TextareaField } from '@/components/ui/TextareaField'
import { TextField } from '@/components/ui/TextField'
import { useProjectOptions, useProjectTeams } from '@/features/projects'
import { applyServerErrors } from '@/lib/forms'
import { priorities } from '@/lib/priority'
import { useCreateTask } from '../hooks'
import { createTaskSchema, type CreateTaskValues } from '../schemas'
import { taskStatuses, type TaskStatus } from '../types'

const priorityOptions = priorities.map((value) => ({ value, label: value }))
const statusOptions = taskStatuses.map((value) => ({ value, label: value }))

/** API field names that map onto a form field, for showing validation errors in place. */
const serverFieldMap = {
  name: 'name',
  description: 'description',
  priority: 'priority',
  status: 'status',
  due_date: 'dueDate',
  project_id: 'projectId',
  team_id: 'teamId',
  assigned_to: 'assigneeId',
} as const

interface CreateTaskModalProps {
  onClose: () => void
  projectId?: number
  lockProject?: boolean
  initialStatus?: TaskStatus
}

export function CreateTaskModal({
  onClose,
  projectId,
  lockProject = false,
  initialStatus = 'Pending',
}: CreateTaskModalProps) {
  const [files, setFiles] = useState<File[]>([])
  const [formError, setFormError] = useState<string | null>(null)
  const createTask = useCreateTask()
  const projects = useProjectOptions()

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors },
  } = useForm<CreateTaskValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      name: '',
      description: '',
      projectId: projectId ? String(projectId) : '',
      teamId: '',
      assigneeId: '',
      priority: 'Medium',
      status: initialStatus,
      dueDate: '',
    },
  })

  const selectedProjectId = Number(useWatch({ control, name: 'projectId' })) || 0
  const selectedTeamId = Number(useWatch({ control, name: 'teamId' })) || 0
  const teams = useProjectTeams(selectedProjectId)

  const assigneeOptions = useMemo(() => {
    const pool = (teams.data ?? [])
      .filter((team) => !selectedTeamId || team.id === selectedTeamId)
      .flatMap((team) => team.members)
    const unique = new Map(pool.map((member) => [member.id, member]))
    return [...unique.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((member) => ({ value: String(member.id), label: `${member.name} · ${member.role}` }))
  }, [teams.data, selectedTeamId])

  const projectOptions = (projects.data ?? []).map(({ id, name }) => ({
    value: String(id),
    label: name,
  }))
  const teamOptions = (teams.data ?? []).map(({ id, name }) => ({ value: String(id), label: name }))

  const projectField = register('projectId')
  const teamField = register('teamId')

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    createTask.mutate(
      {
        input: {
          project_id: Number(values.projectId),
          name: values.name,
          description: values.description || undefined,
          priority: values.priority,
          status: values.status,
          due_date: values.dueDate || undefined,
          team_id: values.teamId ? Number(values.teamId) : undefined,
          assigned_to: values.assigneeId ? Number(values.assigneeId) : undefined,
        },
        files,
      },
      {
        onSuccess: onClose,
        onError: (error) => setFormError(applyServerErrors(error, setError, serverFieldMap)),
      },
    )
  })

  return (
    <Modal open onClose={onClose} title="Create Task">
      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <FormAlert message={formError} />

        <TextField
          label="Task Name"
          placeholder="Task Name"
          icon={<ListChecks />}
          error={errors.name?.message}
          {...register('name')}
        />

        <TextareaField
          label="Description"
          placeholder="What needs to be done?"
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="grid gap-6 sm:grid-cols-3">
          <SelectField label="Priority" options={priorityOptions} {...register('priority')} />
          <SelectField label="Status" options={statusOptions} {...register('status')} />
          <TextField
            label="Due Date"
            type="date"
            error={errors.dueDate?.message}
            {...register('dueDate')}
          />
        </div>

        {!lockProject && (
          <SelectField
            label="Project"
            placeholder={projects.isPending ? 'Loading projects…' : 'Choose a project'}
            options={projectOptions}
            error={errors.projectId?.message}
            {...projectField}
            onChange={(event) => {
              projectField.onChange(event)
              setValue('teamId', '')
              setValue('assigneeId', '')
            }}
          />
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <SelectField
            label="Team"
            placeholder={teamOptions.length ? 'Any team' : 'No teams on this project'}
            options={teamOptions}
            disabled={!selectedProjectId || teams.isPending}
            error={errors.teamId?.message}
            {...teamField}
            onChange={(event) => {
              teamField.onChange(event)
              setValue('assigneeId', '')
            }}
          />
          <SelectField
            label="Assignee"
            placeholder={assigneeOptions.length ? 'Unassigned' : 'No members to assign'}
            options={assigneeOptions}
            disabled={!selectedProjectId || teams.isPending}
            error={errors.assigneeId?.message}
            {...register('assigneeId')}
          />
        </div>

        <FileDropzone label="Add Task Files" files={files} onChange={setFiles} />

        <Button type="submit" fullWidth isLoading={createTask.isPending}>
          Create Task
        </Button>
      </form>
    </Modal>
  )
}
