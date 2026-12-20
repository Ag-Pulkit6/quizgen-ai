import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// For Login/Register: if already logged in, go to the dashboard.
export default function GuestRoute() {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return <Outlet />
}