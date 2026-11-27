import { zodResolver } from '@hookform/resolvers/zod'
import { CalendarPlus, Link2 } from 'lucide-react'
import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { FormAlert } from '@/components/ui/FormAlert'
import { Modal } from '@/components/ui/Modal'
import { SelectField } from '@/components/ui/SelectField'
import { TextareaField } from '@/components/ui/TextareaField'
import { TextField } from '@/components/ui/TextField'
import { useProjectOptions } from '@/features/projects'
import { applyServerErrors } from '@/lib/forms'
import { useCreateMeeting } from '../hooks'
import { createMeetingSchema, type CreateMeetingValues } from '../schemas'
import { ParticipantsPicker } from './ParticipantsPicker'

const serverFieldMap = {
  title: 'title',
  description: 'description',
  project_id: 'projectId',
  meeting_date: 'date',
  start_time: 'startTime',
  end_time: 'endTime',
  meeting_link: 'link',
  participants: 'participants',
} as const

interface ScheduleMeetingModalProps {
  onClose: () => void
  projectId?: number | null
}

const withSeconds = (time: string) => (time.length === 5 ? `${time}:00` : time)

export function ScheduleMeetingModal({ onClose, projectId }: ScheduleMeetingModalProps) {
  const [formError, setFormError] = useState<string | null>(null)
  const projects = useProjectOptions()
  const createMeeting = useCreateMeeting()

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors },
  } = useForm<CreateMeetingValues>({
    resolver: zodResolver(createMeetingSchema),
    defaultValues: {
      title: '',
      description: '',
      projectId: projectId ? String(projectId) : '',
      date: '',
      startTime: '',
      endTime: '',
      link: '',
      participants: [],
    },
  })

  const selectedProjectId = Number(useWatch({ control, name: 'projectId' })) || 0
  const projectField = register('projectId')
  const projectOptions = (projects.data ?? []).map(({ id, name }) => ({
    value: String(id),
    label: name,
  }))

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    createMeeting.mutate(
      {
        project_id: Number(values.projectId),
        title: values.title,
        description: values.description || undefined,
        meeting_date: values.date,
        start_time: withSeconds(values.startTime),
        end_time: withSeconds(values.endTime),
        meeting_link: values.link || undefined,
        participants: values.participants,
      },
      {
        onSuccess: onClose,
        onError: (error) => setFormError(applyServerErrors(error, setError, serverFieldMap)),
      },
    )
  })

  return (
    <Modal open onClose={onClose} title="Add Meeting">
      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <FormAlert message={formError} />

        <TextField
          label="Meeting Title"
          placeholder="Sprint review"
          icon={<CalendarPlus />}
          error={errors.title?.message}
          {...register('title')}
        />

        <TextareaField
          label="Description"
          placeholder="What will you cover?"
          error={errors.description?.message}
          {...register('description')}
        />

        <SelectField
          label="Project"
          placeholder={projects.isPending ? 'Loading projects…' : 'Choose a project'}
          options={projectOptions}
          error={errors.projectId?.message}
          {...projectField}
          onChange={(event) => {
            projectField.onChange(event)
            setValue('participants', [])
          }}
        />

        <div className="grid gap-6 sm:grid-cols-3">
          <TextField label="Date" type="date" error={errors.date?.message} {...register('date')} />
          <TextField
            label="Start Time"
            type="time"
            error={errors.startTime?.message}
            {...register('startTime')}
          />
          <TextField
            label="End Time"
            type="time"
            error={errors.endTime?.message}
            {...register('endTime')}
          />
        </div>

        <TextField
          label="Meeting Link"
          type="url"
          placeholder="https://meet.google.com/…"
          icon={<Link2 />}
          error={errors.link?.message}
          {...register('link')}
        />

        <Controller
          control={control}
          name="participants"
          render={({ field, fieldState }) => (
            <ParticipantsPicker
              projectId={selectedProjectId}
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />

        <Button type="submit" fullWidth isLoading={createMeeting.isPending}>
          Schedule Meeting
        </Button>
      </form>
    </Modal>
  )
}
