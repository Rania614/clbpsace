import { Navigate, Outlet, useLocation } from 'react-router'
import { PageLoader } from '@/components/ui/PageLoader'
import { useAuth } from '../auth-context'

export function RequireAuth() {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <PageLoader />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />

  return <Outlet />
}

export function GuestOnly() {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (isLoading) return <PageLoader />
  if (user) return <Navigate to={from} replace />

  return <Outlet />
}
