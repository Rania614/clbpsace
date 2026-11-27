import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { AuthCard } from '../components/AuthCard'
import { CodeStep } from '../components/password-reset/CodeStep'
import { EmailStep } from '../components/password-reset/EmailStep'
import { NewPasswordStep } from '../components/password-reset/NewPasswordStep'

type ResetStep = 'email' | 'code' | 'password'

const stepCopy: Record<ResetStep, { title: string; subtitle: string }> = {
  email: {
    title: 'Forgot Password',
    subtitle: 'Enter your email and we’ll send you a reset code.',
  },
  code: {
    title: 'Check Your Email',
    subtitle: 'The code expires in 10 minutes.',
  },
  password: {
    title: 'New Password',
    subtitle: 'Choose a strong password you haven’t used before.',
  },
}

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<ResetStep>('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')

  const handleCodeSent = (sentTo: string) => {
    setEmail(sentTo)
    setStep('code')
  }

  const handleVerified = (code: string) => {
    setOtp(code)
    setStep('password')
  }

  const handleCodeRejected = () => {
    toast.error('Your code has expired. Request a new one to continue.')
    setStep('code')
  }

  const handleReset = () => {
    toast.success('Password updated. Sign in with your new password.')
    navigate('/login', { replace: true })
  }

  const { title, subtitle } = stepCopy[step]

  return (
    <AuthCard
      title={title}
      subtitle={subtitle}
      footer={
        <>
          Remembered it?{' '}
          <Link to="/login" className="text-primary-500 font-semibold hover:underline">
            Back to Sign In
          </Link>
        </>
      }
    >
      {step === 'email' && <EmailStep defaultEmail={email} onCodeSent={handleCodeSent} />}
      {step === 'code' && (
        <CodeStep
          email={email}
          onVerified={handleVerified}
          onChangeEmail={() => setStep('email')}
        />
      )}
      {step === 'password' && (
        <NewPasswordStep
          email={email}
          otp={otp}
          onReset={handleReset}
          onCodeRejected={handleCodeRejected}
        />
      )}
    </AuthCard>
  )
}
