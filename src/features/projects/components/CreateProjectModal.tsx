import { zodResolver } from '@hookform/resolvers/zod'
import { BriefcaseBusiness, Check } from 'lucide-react'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { FileDropzone } from '@/components/ui/FileDropzone'
import { FormAlert } from '@/components/ui/FormAlert'
import { Modal } from '@/components/ui/Modal'
import { SelectField } from '@/components/ui/SelectField'
import { Skeleton } from '@/components/ui/Skeleton'
import { TextareaField } from '@/components/ui/TextareaField'
import { TextField } from '@/components/ui/TextField'
import { cn } from '@/lib/cn'
import { applyServerErrors } from '@/lib/forms'
import { priorities } from '@/lib/priority'
import { useCreateProject, useTeamOptions } from '../hooks'
import { createProjectSchema, type CreateProjectValues } from '../schemas'

const priorityOptions = priorities.map((value) => ({ value, label: value }))

const defaultValues: CreateProjectValues = {
  name: '',
  description: '',
  priority: 'Medium',
  start_date: '',
  deadline: '',
  teams: [],
}

interface CreateProjectModalProps {
  open: boolean
  onClose: () => void
}

export function CreateProjectModal({ open, onClose }: CreateProjectModalProps) {
  const navigate = useNavigate()
  const [files, setFiles] = useState<File[]>([])
  const [formError, setFormError] = useState<string | null>(null)
  const teamOptions = useTeamOptions(open)
  const createProject = useCreateProject()

  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues,
  })

  const close = () => {
    reset(defaultValues)
    setFiles([])
    setFormError(null)
    onClose()
  }

  const onSubmit = handleSubmit(({ start_date, deadline, description, ...values }) => {
    setFormError(null)
    createProject.mutate(
      {
        input: {
          ...values,
          description: description || undefined,
          start_date: start_date || undefined,
          deadline: deadline || undefined,
        },
        files,
      },
      {
        onSuccess: ({ project, failedUploads }) => {
          if (failedUploads > 0) {
            toast.warning(`Project created, but ${failedUploads} file(s) failed to upload.`)
          } else {
            toast.success('Project created')
          }
          close()
          navigate(`/projects/${project.id}`)
        },
        onError: (error) =>
          setFormError(
            applyServerErrors(error, setError, [
              'name',
              'priority',
              'start_date',
              'deadline',
              'description',
            ]),
          ),
      },
    )
  })

  return (
    <Modal open={open} onClose={close} title="New Project">
      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <FormAlert message={formError} />

        <div className="grid gap-6 sm:grid-cols-[1fr_200px]">
          <TextField
            label="Project Name"
            placeholder="Project Name"
            icon={<BriefcaseBusiness />}
            error={errors.name?.message}
            {...register('name')}
          />
          <SelectField label="Priority" options={priorityOptions} {...register('priority')} />
        </div>

        <TextareaField
          label="Description"
          placeholder="What is this project about?"
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="Start Date"
            type="date"
            error={errors.start_date?.message}
            {...register('start_date')}
          />
          <TextField
            label="Deadline"
            type="date"
            error={errors.deadline?.message}
            {...register('deadline')}
          />
        </div>

        <fieldset>
          <legend className="text-subtle mb-3 text-xs font-medium">Assign Teams</legend>
          {teamOptions.isPending ? (
            <div className="flex gap-2">
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
          ) : (
            <Controller
              control={control}
              name="teams"
              render={({ field }) => (
                <div className="flex flex-wrap gap-2">
                  {teamOptions.data?.map((team) => {
                    const isSelected = field.value.includes(team.id)
                    return (
                      <button
                        key={team.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          field.onChange(
                            isSelected
                              ? field.value.filter((id) => id !== team.id)
                              : [...field.value, team.id],
                          )
                        }
                        className={cn(
                          'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs transition-colors',
                          isSelected
                            ? 'border-primary-500 bg-primary-50 text-primary-500'
                            : 'border-line text-heading hover:bg-canvas',
                        )}
                      >
                        {isSelected && <Check className="size-3.5" />}
                        {team.name}
                      </button>
                    )
                  })}
                </div>
              )}
            />
          )}
        </fieldset>

        <FileDropzone label="Add Project Files" files={files} onChange={setFiles} />

        <Button type="submit" fullWidth isLoading={createProject.isPending}>
          Add Project
        </Button>
      </form>
    </Modal>
  )
}
