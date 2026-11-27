import { zodResolver } from '@hookform/resolvers/zod'
import { BriefcaseBusiness, Camera, Phone, Trash2, UserRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader } from '@/components/ui/Card'
import { FormAlert } from '@/components/ui/FormAlert'
import { TextareaField } from '@/components/ui/TextareaField'
import { TextField } from '@/components/ui/TextField'
import { toApiError } from '@/lib/api/errors'
import { applyServerErrors } from '@/lib/forms'
import { useRemoveAvatar, useUpdateProfile } from '../hooks'
import { avatarTypes, profileSchema, validateAvatar, type ProfileValues } from '../schemas'
import type { ProfileUser } from '../types'

const serverFieldMap = {
  name: 'name',
  job_title: 'jobTitle',
  years_of_experience: 'experience',
  phone: 'phone',
  about: 'about',
} as const

interface PendingAvatar {
  file: File
  previewUrl: string
}

/** Keeps the chosen photo with a preview URL that is released once it's replaced. */
function usePendingAvatar() {
  const [pending, setPending] = useState<PendingAvatar | null>(null)
  const previewUrl = pending?.previewUrl

  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const choose = (file: File | null) =>
    setPending(file ? { file, previewUrl: URL.createObjectURL(file) } : null)

  return [pending, choose] as const
}

export function ProfileForm({ user }: { user: ProfileUser }) {
  const updateProfile = useUpdateProfile()
  const removeAvatar = useRemoveAvatar()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [avatar, setAvatar] = usePendingAvatar()
  const [avatarError, setAvatarError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      jobTitle: user.jobTitle ?? '',
      experience: user.experience === null ? '' : String(user.experience),
      phone: user.phone ?? '',
      about: user.about ?? '',
    },
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    updateProfile.mutate(
      {
        name: values.name,
        job_title: values.jobTitle,
        years_of_experience: values.experience,
        phone: values.phone,
        about: values.about,
        avatar: avatar?.file,
      },
      {
        onSuccess: () => {
          setAvatar(null)
          reset(values)
        },
        onError: (error) => {
          const message = applyServerErrors(error, setError, serverFieldMap)
          const avatarMessage = toApiError(error).fieldErrors.avatar
          if (avatarMessage) setAvatarError(avatarMessage)
          else setFormError(message)
        },
      },
    )
  })

  return (
    <Card>
      <CardHeader title="Personal information" />
      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <FormAlert message={formError} />

        <div className="flex flex-wrap items-center gap-4">
          <Avatar name={user.name} src={avatar?.previewUrl ?? user.avatarUrl} size="lg" />
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept={avatarTypes.join(',')}
              className="sr-only"
              aria-label="Choose a profile photo"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (!file) return
                const problem = validateAvatar(file)
                setAvatarError(problem)
                if (!problem) setAvatar(file)
              }}
            />
            <Button
              type="button"
              variant="neutral"
              size="sm"
              leftIcon={<Camera className="size-4" />}
              onClick={() => fileInputRef.current?.click()}
            >
              {user.avatarUrl || avatar ? 'Change photo' : 'Upload photo'}
            </Button>
            {avatar ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => setAvatar(null)}>
                Undo
              </Button>
            ) : (
              user.avatarUrl && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  leftIcon={<Trash2 className="size-4" />}
                  isLoading={removeAvatar.isPending}
                  onClick={() => removeAvatar.mutate()}
                >
                  Remove
                </Button>
              )
            )}
          </div>
          <p
            className={
              avatarError ? 'text-danger-500 w-full text-xs' : 'text-subtle w-full text-xs'
            }
          >
            {avatarError ?? 'JPG, PNG or WebP, up to 2 MB.'}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="Full Name"
            icon={<UserRound />}
            autoComplete="name"
            error={errors.name?.message}
            {...register('name')}
          />
          <TextField
            label="Email"
            value={user.email}
            disabled
            readOnly
            hint="Email can’t be changed."
          />
          <TextField
            label="Job Title"
            icon={<BriefcaseBusiness />}
            placeholder="Frontend Developer"
            error={errors.jobTitle?.message}
            {...register('jobTitle')}
          />
          <TextField
            label="Years of Experience"
            inputMode="numeric"
            placeholder="3"
            error={errors.experience?.message}
            {...register('experience')}
          />
          <TextField
            label="Phone"
            type="tel"
            icon={<Phone />}
            autoComplete="tel"
            placeholder="+20 100 000 0000"
            error={errors.phone?.message}
            className="sm:col-span-2"
            {...register('phone')}
          />
        </div>

        <TextareaField
          label="About"
          rows={4}
          placeholder="A few words about you and what you work on"
          error={errors.about?.message}
          {...register('about')}
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={!isDirty && !avatar}
            isLoading={updateProfile.isPending}
            className="w-full sm:w-auto"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </Card>
  )
}
