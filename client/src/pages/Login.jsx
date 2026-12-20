import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import AuthCard from '../components/AuthCard'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'
import { getErrorInfo } from '../services/api'
import { validateLogin } from '../utils/validators'

const initialForm = { email: '', password: '' }

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setServerError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const foundErrors = validateLogin(form)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    setSubmitting(true)
    setServerError('')
    try {
      await login(form)
      navigate('/dashboard')
    } catch (error) {
      setServerError(getErrorInfo(error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthCard
      icon={LogIn}
      title="Welcome back"
      subtitle="Log in to continue to your dashboard"
      footer={
        <>
          New here?{' '}
          <Link to="/register" className="font-medium text-cyan-electric hover:text-cyan-glow">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-cyan-electric hover:text-cyan-glow">
            Forgot password?
          </Link>
        </div>

        {serverError && (
          <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
            {serverError}
            {serverError.toLowerCase().includes('invalid email or password') && (
              <>
                {' '}
                <Link to="/forgot-password" className="font-medium underline">
                  Forgot your password?
                </Link>
              </>
            )}
          </div>
        )}

        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </AuthCard>
  )
}