import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import api, { getErrorInfo } from '../services/api'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address')
      return
    }
    setLoading(true)
    try {
      await api.post('/auth/forgot-password', { email })
      setSent(true)
    } catch (err) {
      const info = getErrorInfo(err)
      setError(info.errors.email || info.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="card space-y-5">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-white">
          <Mail className="h-6 w-6 text-cyan-electric" /> Forgot password
        </h1>

        {sent ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-cyan-electric/40 bg-cyan-electric/10 px-4 py-3 text-sm text-cyan-glow">
              If that email is registered, a reset link has been sent. It is valid for 15 minutes.
              Check your spam folder too.
            </div>
            <Link to="/login" className="btn-secondary w-full">Back to login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-slate-400">
              Enter your account email and we will send you a link to choose a new password.
            </p>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Email address</label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-navy-800 bg-navy-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-electric focus:outline-none"
              />
              {error && <p className="mt-1 text-xs text-coral">{error}</p>}
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
            <Link to="/login" className="block text-center text-sm text-cyan-electric hover:text-cyan-glow">
              Back to login
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}