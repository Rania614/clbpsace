import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { FormAlert } from '@/components/ui/FormAlert'
import { PasswordField } from '@/components/ui/PasswordField'
import { toApiError } from '@/lib/api/errors'
import { applyServerErrors } from '@/lib/forms'
import { resetPassword } from '../../api'
import { newPasswordSchema, type NewPasswordValues } from '../../schemas'

interface NewPasswordStepProps {
  email: string
  otp: string
  onReset: () => void
  onCodeRejected: () => void
}

export function NewPasswordStep({ email, otp, onReset, onCodeRejected }: NewPasswordStepProps) {
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '', password_confirmation: '' },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: (values: NewPasswordValues) => resetPassword({ email, otp, ...values }),
    onSuccess: onReset,
    onError: (error) => {
      if (toApiError(error).fieldErrors.otp) {
        onCodeRejected()
        return
      }
      setFormError(applyServerErrors(error, setError, ['password', 'password_confirmation']))
    },
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    mutate(values)
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <FormAlert message={formError} />
      <PasswordField
        label="New password"
        autoComplete="new-password"
        placeholder="New password"
        error={errors.password?.message}
        {...register('password')}
      />
      <PasswordField
        label="Confirm password"
        autoComplete="new-password"
        placeholder="Confirm password"
        error={errors.password_confirmation?.message}
        {...register('password_confirmation')}
      />
      <Button type="submit" fullWidth isLoading={isPending}>
        Reset password
      </Button>
    </form>
  )
}
