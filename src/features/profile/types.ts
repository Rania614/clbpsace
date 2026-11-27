import type { Priority } from '@/lib/priority'

export const profileTabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'My Tasks' },
  { value: 'files', label: 'My Files' },
  { value: 'settings', label: 'Settings' },
] as const

export type ProfileTab = (typeof profileTabs)[number]['value']

export interface ProfileUser {
  id: number
  name: string
  email: string
  jobTitle: string | null
  about: string | null
  experience: number | null
  phone: string | null
  avatarUrl: string | null
  availability: string | null
  roles: string[]
  joinedAt: string | null
}

export interface Activity {
  id: number
  category: string
  description: string
  createdAt: string
}

export interface ProfileProject {
  id: number
  name: string
  status: string
  priority: Priority
  progress: number
  deadline: string | null
  role: string | null
}

export interface Profile {
  user: ProfileUser
  stats: { completedTasks: number; totalTasks: number; hoursWorked: number }
  activities: Activity[]
  projects: ProfileProject[]
}

export interface AssignedTask {
  id: number
  name: string
  status: string
  priority: Priority
  dueDate: string | null
  project: { id: number; name: string } | null
}

export interface UpdateProfileInput {
  name: string
  job_title: string
  years_of_experience: string
  phone: string
  about: string
  avatar?: File
}

export interface ChangePasswordInput {
  current_password: string
  password: string
  password_confirmation: string
}
