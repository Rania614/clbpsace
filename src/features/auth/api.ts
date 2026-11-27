import { apiClient, request } from '@/lib/api/client'
import type { AuthPayload, LoginInput, RegisterInput, ResetPasswordInput, User } from './types'

type UserEnvelope = User | { user: User }

function unwrapUser(data: UserEnvelope): User {
  return 'user' in data ? data.user : data
}

export function login(input: LoginInput) {
  return request<AuthPayload>(apiClient.post('/auth/login', input))
}

export function register(input: RegisterInput) {
  return request<AuthPayload>(apiClient.post('/auth/register', input))
}

export function logout() {
  return request<null>(apiClient.post('/auth/logout'))
}

export async function getCurrentUser() {
  const data = await request<UserEnvelope>(apiClient.get('/auth/me'))
  return unwrapUser(data)
}

export function requestPasswordReset(email: string) {
  return request<{ expires_in_minutes: number }>(apiClient.post('/auth/forgot-password', { email }))
}

export function verifyResetCode(email: string, otp: string) {
  return request<null>(apiClient.post('/auth/verify-reset-otp', { email, otp }))
}

export function resetPassword(input: ResetPasswordInput) {
  return request<null>(apiClient.post('/auth/reset-password', input))
}

export async function getGoogleRedirectUrl() {
  const data = await request<{ url?: string; redirect_url?: string }>(
    apiClient.get('/auth/social/google/redirect'),
  )
  return data.url ?? data.redirect_url ?? null
}
