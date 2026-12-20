import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true while we check the cookie

  // On page load, ask the server "am I logged in?"
  useEffect(() => {
    api
      .get('/auth/me')
      .then((res) => setUser(res.data.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const register = async (values) => {
    const res = await api.post('/auth/register', values)
    setUser(res.data.data.user)
  }

  const login = async (values) => {
    const res = await api.post('/auth/login', values)
    setUser(res.data.data.user)
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      setUser(null)
    }
  }

  const updateProfile = async (values) => {
    const res = await api.put('/auth/me', values)
    setUser(res.data.data.user)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}