import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader } from '@/components/ui/Card'
import { FormAlert } from '@/components/ui/FormAlert'
import { PasswordField } from '@/components/ui/PasswordField'
import { applyServerErrors } from '@/lib/forms'
import { useChangePassword } from '../hooks'
import { passwordSchema, type PasswordValues } from '../schemas'

const serverFieldMap = {
  current_password: 'currentPassword',
  password: 'password',
  password_confirmation: 'confirmPassword',
} as const

const emptyValues: PasswordValues = { currentPassword: '', password: '', confirmPassword: '' }

export function PasswordForm() {
  const changePassword = useChangePassword()
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: emptyValues,
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    changePassword.mutate(
      {
        current_password: values.currentPassword,
        password: values.password,
        password_confirmation: values.confirmPassword,
      },
      {
        onSuccess: () => reset(emptyValues),
        onError: (error) => setFormError(applyServerErrors(error, setError, serverFieldMap)),
      },
    )
  })

  return (
    <Card>
      <CardHeader title="Change password" />
      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <FormAlert message={formError} />
        <PasswordField
          label="Current Password"
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register('currentPassword')}
        />
        <PasswordField
          label="New Password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <PasswordField
          label="Confirm New Password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <Button type="submit" fullWidth isLoading={changePassword.isPending}>
          Update Password
        </Button>
      </form>
    </Card>
  )
}
