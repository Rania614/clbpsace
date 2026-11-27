import { createContext, useContext } from 'react'
import type { AuthPayload, User } from './types'

export interface AuthContextValue {
  user: User | null
  isLoading: boolean
  signIn: (payload: AuthPayload, remember: boolean) => void
  signOut: () => Promise<void>
}

export const currentUserKey = ['auth', 'me'] as const

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return context
}
