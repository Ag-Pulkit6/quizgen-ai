import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import api, { getErrorInfo } from '../services/api'

const inputClass =
  'w-full rounded-xl border border-navy-800 bg-navy-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-electric focus:outline-none'

export default function ResetPassword() {
  const { token } = useParams()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 8) return setError('Password must be at least 8 characters')
    if (password !== confirm) return setError('Passwords do not match')

    setLoading(true)
    try {
      await api.post(`/auth/reset-password/${token}`, { password })
      setDone(true)
    } catch (err) {
      const info = getErrorInfo(err)
      setError(info.errors.password || info.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="card space-y-5">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-white">
          <KeyRound className="h-6 w-6 text-cyan-electric" /> Choose a new password
        </h1>

        {done ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-cyan-electric/40 bg-cyan-electric/10 px-4 py-3 text-sm text-cyan-glow">
              Your password has been reset.
            </div>
            <Link to="/login" className="btn-primary w-full">Go to login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">New password</label>
              <input type="password" autoComplete="new-password" className={inputClass}
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Confirm new password</label>
              <input type="password" autoComplete="new-password" className={inputClass}
                value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
            {error && <p className="text-sm text-coral">{error}</p>}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Saving...' : 'Reset password'}
            </button>
            <Link to="/forgot-password" className="block text-center text-sm text-cyan-electric hover:text-cyan-glow">
              Need a new link?
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}
