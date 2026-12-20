// The centered card used by both Login and Register.
export default function AuthCard({ icon: Icon, title, subtitle, children, footer }) {
  return (
    <section className="relative flex min-h-[calc(100vh-140px)] items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-electric/15 blur-3xl" />

      <div className="card relative w-full max-w-md animate-fade-up p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-electric/15 text-cyan-electric">
            <Icon className="h-6 w-6" />
          </span>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>

        {children}

        <p className="mt-6 text-center text-sm text-slate-400">{footer}</p>
      </div>
    </section>
  )
}