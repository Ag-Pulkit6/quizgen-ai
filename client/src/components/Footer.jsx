import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Logo />
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} AI Question Generator. Built as a college project.
        </p>
      </div>
    </footer>
  )
}
