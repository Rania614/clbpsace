import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { FormAlert } from '@/components/ui/FormAlert'
import { TextField } from '@/components/ui/TextField'
import { getErrorMessage } from '@/lib/api/errors'
import { applyServerErrors } from '@/lib/forms'
import { useCountdown } from '@/lib/hooks/use-countdown'
import { requestPasswordReset, verifyResetCode } from '../../api'
import { otpStepSchema, type OtpStepValues } from '../../schemas'

const RESEND_COOLDOWN_SECONDS = 60

interface CodeStepProps {
  email: string
  onVerified: (otp: string) => void
  onChangeEmail: () => void
}

export function CodeStep({ email, onVerified, onChangeEmail }: CodeStepProps) {
  const [formError, setFormError] = useState<string | null>(null)
  const cooldown = useCountdown(RESEND_COOLDOWN_SECONDS)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<OtpStepValues>({
    resolver: zodResolver(otpStepSchema),
    defaultValues: { otp: '' },
  })

  const verify = useMutation({
    mutationFn: ({ otp }: OtpStepValues) => verifyResetCode(email, otp),
    onSuccess: (_, { otp }) => onVerified(otp),
    onError: (error) => setFormError(applyServerErrors(error, setError, ['otp'])),
  })

  const resend = useMutation({
    mutationFn: () => requestPasswordReset(email),
    onSuccess: () => {
      cooldown.restart(RESEND_COOLDOWN_SECONDS)
      toast.success('A new code is on its way.')
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    verify.mutate(values)
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="text-body text-center text-sm">
        We sent a 6-digit code to <span className="text-heading font-medium">{email}</span>.{' '}
        <button type="button" onClick={onChangeEmail} className="text-primary-500 hover:underline">
          Change
        </button>
      </p>
      <FormAlert message={formError} />
      <TextField
        label="Verification code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="000000"
        icon={<KeyRound />}
        error={errors.otp?.message}
        className="[&_input]:tracking-[0.4em]"
        {...register('otp')}
      />
      <Button type="submit" fullWidth isLoading={verify.isPending}>
        Verify code
      </Button>
      <Button
        variant="ghost"
        fullWidth
        disabled={cooldown.isRunning}
        isLoading={resend.isPending}
        onClick={() => resend.mutate()}
      >
        {cooldown.isRunning ? `Resend code in ${cooldown.secondsLeft}s` : 'Resend code'}
      </Button>
    </form>
  )
}
