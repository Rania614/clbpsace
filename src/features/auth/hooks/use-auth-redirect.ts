import { useLocation, useNavigate } from 'react-router'

interface RedirectState {
  from?: string
}

export function useAuthRedirect() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as RedirectState | null)?.from ?? '/'

  return () => navigate(from, { replace: true })
}
