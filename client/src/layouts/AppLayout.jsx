import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { LayoutDashboard, Sparkles, Library, History, UserCircle, Settings, LogOut, Menu, X } from 'lucide-react'
const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/generate', label: 'Create quiz', icon: Sparkles },
  { to: '/quizzes', label: 'My quizzes', icon: Library },
  { to: '/history', label: 'Quiz history', icon: History },
  { to: '/profile', label: 'Profile', icon: UserCircle },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function NavLinks({ onNavigate }) {
  return (
    <nav className="flex flex-col gap-1">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-cyan-electric/15 text-cyan-glow'
                : 'text-slate-300 hover:bg-navy-800 hover:text-white'
            }`
          }
        >
          <Icon className="h-5 w-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-navy-950 lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-navy-800 bg-navy-900/60 p-4 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="space-y-8">
          <div className="px-2 pt-2">
            <Logo />
          </div>
          <NavLinks />
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-navy-800/60 px-3 py-3">
            <p className="text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
          <button type="button" onClick={handleLogout} className="btn-secondary w-full">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 border-b border-navy-800 bg-navy-950/90 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo />
          <button
            type="button"
            className="rounded-lg p-2 text-slate-200 hover:bg-navy-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-4 border-t border-navy-800 px-4 py-4">
            <NavLinks onNavigate={() => setMenuOpen(false)} />
            <button type="button" onClick={handleLogout} className="btn-secondary w-full">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
        )}
      </div>

      {/* Page content */}
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}