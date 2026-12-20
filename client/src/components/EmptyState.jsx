// Friendly message shown when a list has nothing in it yet.
export default function EmptyState({ icon: Icon, title, text, action }) {
    return (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-navy-700 px-6 py-12 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/15 text-coral">
                <Icon className="h-7 w-7" />
            </span>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 max-w-sm text-sm text-slate-400">{text}</p>
            {action && <div className="mt-5">{action}</div>}
        </div>
    )
}