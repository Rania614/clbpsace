import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { FormAlert } from '@/components/ui/FormAlert'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextField } from '@/components/ui/TextField'
import { applyServerErrors } from '@/lib/forms'
import { login } from '../api'
import { useAuth } from '../auth-context'
import { AuthCard } from '../components/AuthCard'
import { GoogleSignInButton } from '../components/GoogleSignInButton'
import { useAuthRedirect } from '../hooks/use-auth-redirect'
import { loginSchema, type LoginValues } from '../schemas'

export function LoginPage() {
  const { signIn } = useAuth()
  const redirectBack = useAuthRedirect()
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: true },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (payload, values) => {
      signIn(payload, values.remember)
      redirectBack()
    },
    onError: (error) => setFormError(applyServerErrors(error, setError, ['email', 'password'])),
  })

  const onSubmit = handleSubmit((values) => {
    setFormError(null)
    mutate(values)
  })

  return (
    <AuthCard
      title="Sign In"
      subtitle="Welcome back, you’ve been missed!"
      footer={
        <>
          Don’t have an account yet?{' '}
          <Link to="/register" className="text-primary-500 font-semibold hover:underline">
            Sign Up
          </Link>
        </>
      }
    >
      <GoogleSignInButton />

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
        <PasswordField
          label="Password"
          autoComplete="current-password"
          placeholder="Password"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between gap-3">
          <Checkbox label="Remember Me" {...register('remember')} />
          <Link to="/forgot-password" className="text-primary-500 text-sm hover:underline">
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" fullWidth isLoading={isPending}>
          Log in
        </Button>
      </form>
    </AuthCard>
  )
}
