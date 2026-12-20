import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

export default function Navbar() {
  // open = is the mobile menu currently shown?
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-navy-800 bg-navy-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />

        {/* Desktop links (hidden on small screens) */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="/#features" className="text-sm text-slate-300 transition hover:text-cyan-glow">
            Features
          </a>
          <a href="/#how-it-works" className="text-sm text-slate-300 transition hover:text-cyan-glow">
            How it works
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="btn-secondary">Log in</Link>
          <Link to="/register" className="btn-primary">Get started</Link>
        </div>

        {/* Mobile menu button (hidden on large screens) */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-200 hover:bg-navy-800 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="flex flex-col gap-3 border-t border-navy-800 px-4 py-4 md:hidden">
          <a href="/#features" onClick={close} className="text-slate-300">Features</a>
          <a href="/#how-it-works" onClick={close} className="text-slate-300">How it works</a>
          <Link to="/login" onClick={close} className="btn-secondary">Log in</Link>
          <Link to="/register" onClick={close} className="btn-primary">Get started</Link>
        </div>
      )}
    </header>
  )
}