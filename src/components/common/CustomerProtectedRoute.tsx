import { Navigate, Outlet, useLocation } from 'react-router'
import { Loader } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function CustomerProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <Loader fullScreen label="Checking account session..." />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
