export interface User {
  id: number
  name: string
  email: string
  job_title: string | null
  years_of_experience: number | null
  phone: string | null
  avatar_url: string | null
}

export interface AuthPayload {
  token: string
  user: User
}

export interface LoginInput {
  email: string
  password: string
  remember: boolean
}

export interface RegisterInput {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface ResetPasswordInput {
  email: string
  otp: string
  password: string
  password_confirmation: string
}
