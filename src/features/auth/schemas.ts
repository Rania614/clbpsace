import { z } from 'zod'

const email = z.email('Enter a valid email address')
const password = z.string().min(8, 'Password must be at least 8 characters')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean(),
})

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  email,
  password,
  remember: z.boolean(),
})

export const emailStepSchema = z.object({ email })

export const otpStepSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code from your email'),
})

export const newPasswordSchema = z
  .object({
    password,
    password_confirmation: z.string(),
  })
  .refine((values) => values.password === values.password_confirmation, {
    message: 'Passwords do not match',
    path: ['password_confirmation'],
  })

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
export type EmailStepValues = z.infer<typeof emailStepSchema>
export type OtpStepValues = z.infer<typeof otpStepSchema>
export type NewPasswordValues = z.infer<typeof newPasswordSchema>
