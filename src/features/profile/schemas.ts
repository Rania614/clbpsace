import { z } from 'zod'

const MAX_AVATAR_BYTES = 2 * 1024 * 1024

export const avatarTypes = ['image/jpeg', 'image/png', 'image/webp']

export function validateAvatar(file: File) {
  if (!avatarTypes.includes(file.type)) return 'Use a JPG, PNG or WebP image.'
  if (file.size > MAX_AVATAR_BYTES) return 'The photo must be 2 MB or smaller.'
  return null
}

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(255),
  jobTitle: z.string().trim().max(255),
  experience: z
    .string()
    .trim()
    .refine((value) => value === '' || /^\d{1,2}$/.test(value), 'Enter a number of years'),
  phone: z
    .string()
    .trim()
    .refine((value) => value === '' || /^\+?[\d\s-]{7,20}$/.test(value), 'Enter a valid phone'),
  about: z.string().trim().max(1000, 'Keep it under 1000 characters'),
})

export type ProfileValues = z.infer<typeof profileSchema>

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Confirm the new password'),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords don’t match',
  })
  .refine(({ password, currentPassword }) => !password || password !== currentPassword, {
    path: ['password'],
    message: 'Choose a password different from the current one',
  })

export type PasswordValues = z.infer<typeof passwordSchema>
