import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { KeyRound, Trash2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api, { getErrorInfo } from '../services/api'

const inputClass =
  'w-full rounded-xl border border-navy-800 bg-navy-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-electric focus:outline-none'

function Field({ label, error, ...props }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-300">{label}</label>
      <input className={inputClass} {...props} />
      {error && <p className="mt-1 text-xs text-coral">{error}</p>}
    </div>
  )
}

export default function Settings() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwMessage, setPwMessage] = useState('')
  const [pwSaving, setPwSaving] = useState(false)

  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')
  const [deleteError, setDeleteError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    setPwMessage('')
    const errors = {}
    if (!pw.currentPassword) errors.currentPassword = 'Current password is required'
    if (pw.newPassword.length < 8) errors.newPassword = 'New password must be at least 8 characters'
    if (pw.confirm !== pw.newPassword) errors.confirm = 'Passwords do not match'
    setPwErrors(errors)
    if (Object.keys(errors).length) return

    setPwSaving(true)
    try {
      await api.put('/auth/password', {
        currentPassword: pw.currentPassword,
        newPassword: pw.newPassword,
      })
      setPwMessage('Password updated successfully.')
      setPw({ currentPassword: '', newPassword: '', confirm: '' })
    } catch (err) {
      const info = getErrorInfo(err)
      setPwErrors(Object.keys(info.errors).length ? info.errors : { currentPassword: info.message })
    } finally {
      setPwSaving(false)
    }
  }

  const handleDelete = async (e) => {
    e.preventDefault()
    setDeleteError('')
    if (!deletePassword) {
      setDeleteError('Enter your password to confirm')
      return
    }
    setDeleting(true)
    try {
      await api.delete('/auth/me', { data: { password: deletePassword } })
      await logout()
      navigate('/')
    } catch (err) {
      const info = getErrorInfo(err)
      setDeleteError(info.errors.password || info.message)
      setDeleting(false)
    }
  }

  return (
    <div className="animate-fade-up space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-slate-400">Manage your password and account.</p>
      </div>

      <form onSubmit={handlePasswordSubmit} className="card max-w-xl space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <KeyRound className="h-5 w-5 text-cyan-electric" /> Change password
        </h2>
        {pwMessage && (
          <div className="rounded-xl border border-cyan-electric/40 bg-cyan-electric/10 px-4 py-3 text-sm text-cyan-glow">
            {pwMessage}
          </div>
        )}
        <Field
          label="Current password"
          type="password"
          autoComplete="current-password"
          value={pw.currentPassword}
          error={pwErrors.currentPassword}
          onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })}
        />
        <Field
          label="New password"
          type="password"
          autoComplete="new-password"
          value={pw.newPassword}
          error={pwErrors.newPassword}
          onChange={(e) => setPw({ ...pw, newPassword: e.target.value })}
        />
        <Field
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          value={pw.confirm}
          error={pwErrors.confirm}
          onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
        />
        <button type="submit" className="btn-primary" disabled={pwSaving}>
          {pwSaving ? 'Saving...' : 'Update password'}
        </button>
      </form>

      <section className="card max-w-xl space-y-4 border-coral/40">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-coral">
          <Trash2 className="h-5 w-5" /> Delete account
        </h2>
        <p className="text-sm text-slate-400">
          This permanently deletes your account, all your quizzes and your attempt history. It cannot be undone.
        </p>
        {!showDelete ? (
          <button type="button" className="btn-secondary" onClick={() => setShowDelete(true)}>
            Delete my account
          </button>
        ) : (
          <form onSubmit={handleDelete} className="space-y-3">
            <Field
              label="Enter your password to confirm"
              type="password"
              autoComplete="current-password"
              value={deletePassword}
              error={deleteError}
              onChange={(e) => setDeletePassword(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={deleting}
                className="rounded-xl bg-coral px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Permanently delete'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setShowDelete(false)
                  setDeletePassword('')
                  setDeleteError('')
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}