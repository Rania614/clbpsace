import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Mail, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { FormAlert } from '@/components/ui/FormAlert'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextField } from '@/components/ui/TextField'
import { applyServerErrors } from '@/lib/forms'
import { register as registerAccount } from '../api'
import { useAuth } from '../auth-context'
import { AuthCard } from '../components/AuthCard'
import { GoogleSignInButton } from '../components/GoogleSignInButton'
import { useAuthRedirect } from '../hooks/use-auth-redirect'
import { registerSchema, type RegisterValues } from '../schemas'

export function RegisterPage() {
  const { signIn } = useAuth()
  const redirectBack = useAuthRedirect()
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', remember: true },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: ({ name, email, password }: RegisterValues) =>
      registerAccount({ name, email, password, password_confirmation: password }),
    onSuccess: (payload, values) => {
      signIn(payload, values.remember)
      redirectBack()
    },
    onError: (error) =>
      setFormError(applyServerErrors(error, setError, ['name', 'email', 'password'])),
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    mutate(values)
  })

  return (
    <AuthCard
      title="Sign Up"
      subtitle="Connect with every application!"
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-primary-500 font-semibold hover:underline">
            Sign In
          </Link>
        </>
      }
    >
      <GoogleSignInButton />

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormAlert message={formError} />
        <TextField
          label="Full Name"
          autoComplete="name"
          placeholder="Full Name"
          icon={<UserRound />}
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Your Email"
          icon={<Mail />}
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          placeholder="Password"
          hint="At least 8 characters"
          error={errors.password?.message}
          {...register('password')}
        />
        <Checkbox label="Remember Me" {...register('remember')} />

        <Button type="submit" fullWidth isLoading={isPending}>
          Sign up
        </Button>
      </form>
    </AuthCard>
  )
}
