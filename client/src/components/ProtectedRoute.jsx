import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Wraps the app pages. Not logged in -> redirect to /login.
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-cyan-electric" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}