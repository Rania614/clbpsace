import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { FormAlert } from '@/components/ui/FormAlert'
import { TextField } from '@/components/ui/TextField'
import { applyServerErrors } from '@/lib/forms'
import { requestPasswordReset } from '../../api'
import { emailStepSchema, type EmailStepValues } from '../../schemas'

interface EmailStepProps {
  defaultEmail: string
  onCodeSent: (email: string) => void
}

export function EmailStep({ defaultEmail, onCodeSent }: EmailStepProps) {
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EmailStepValues>({
    resolver: zodResolver(emailStepSchema),
    defaultValues: { email: defaultEmail },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email }: EmailStepValues) => requestPasswordReset(email),
    onSuccess: (_, { email }) => onCodeSent(email),
    onError: (error) => setFormError(applyServerErrors(error, setError, ['email'])),
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    mutate(values)
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <FormAlert message={formError} />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="Your Email"
        icon={<Mail />}
        error={errors.email?.message}
        {...register('email')}
      />
      <Button type="submit" fullWidth isLoading={isPending}>
        Send reset code
      </Button>
    </form>
  )
}
