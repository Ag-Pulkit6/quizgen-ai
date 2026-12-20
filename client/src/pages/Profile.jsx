import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, LogOut } from 'lucide-react'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'
import { getErrorInfo } from '../services/api'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Profile() {
  const navigate = useNavigate()
  const { user, updateProfile, logout } = useAuth()

  const [form, setForm] = useState({ name: user.name, email: user.email })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setSaved(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const foundErrors = {}
    if (!form.name.trim()) foundErrors.name = 'Name is required'
    else if (form.name.trim().length < 2) foundErrors.name = 'Name must be at least 2 characters'
    if (!form.email.trim()) foundErrors.email = 'Email is required'
    else if (!emailRegex.test(form.email.trim())) foundErrors.email = 'Enter a valid email address'

    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    try {
      await updateProfile({ name: form.name, email: form.email })
      setSaved(true)
    } catch (error) {
      setErrors(getErrorInfo(error).errors)
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-2xl animate-fade-up space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <p className="mt-1 text-slate-400">Manage your account details.</p>
      </div>

      {/* User details */}
      <div className="card flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-electric/15 text-2xl font-bold text-cyan-electric">
          {user.name.trim().charAt(0).toUpperCase() || '?'}
        </span>
        <div>
          <p className="text-lg font-semibold text-white">{user.name}</p>
          <p className="text-sm text-slate-400">{user.email}</p>
          <p className="text-xs text-slate-500">
            Member since {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Update form */}
      <form onSubmit={handleSubmit} noValidate className="card space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">Update profile</h2>

        <FormField
          id="name"
          label="Name"
          type="text"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4" />
            Profile updated.
          </div>
        )}

        <button type="submit" className="btn-primary w-full sm:w-auto">
          Save changes
        </button>
      </form>

      {/* Logout */}
      <div className="card flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold text-white">Log out</h2>
          <p className="text-sm text-slate-400">End your session on this device.</p>
        </div>
        <button type="button" onClick={handleLogout} className="btn-secondary">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  )
}