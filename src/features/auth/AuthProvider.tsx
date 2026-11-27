import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { onUnauthorized } from '@/lib/api/client'
import { tokenStorage } from '@/lib/api/token-storage'
import { getCurrentUser, logout } from './api'
import { AuthContext, currentUserKey, type AuthContextValue } from './auth-context'
import type { AuthPayload } from './types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState(() => tokenStorage.get())

  const { data: user, isPending } = useQuery({
    queryKey: currentUserKey,
    queryFn: getCurrentUser,
    enabled: Boolean(token),
    staleTime: Infinity,
  })

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    queryClient.clear()
    setToken(null)
  }, [queryClient])

  useEffect(() => onUnauthorized(clearSession), [clearSession])

  const signIn = useCallback(
    ({ token: newToken, user: signedInUser }: AuthPayload, remember: boolean) => {
      tokenStorage.set(newToken, remember)
      queryClient.setQueryData(currentUserKey, signedInUser)
      setToken(newToken)
    },
    [queryClient],
  )

  const signOut = useCallback(async () => {
    try {
      await logout()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: token ? (user ?? null) : null,
      isLoading: Boolean(token) && isPending,
      signIn,
      signOut,
    }),
    [token, user, isPending, signIn, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
