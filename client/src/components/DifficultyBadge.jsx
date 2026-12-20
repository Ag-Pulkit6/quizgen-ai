// A small colored label for Beginner / Intermediate / Advanced.
const styles = {
    Beginner: 'bg-emerald-400/15 text-emerald-300',
    Intermediate: 'bg-cyan-electric/15 text-cyan-glow',
    Advanced: 'bg-coral/15 text-coral',
}

export default function DifficultyBadge({ level }) {
    return (
        <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[level] || 'bg-navy-700 text-slate-300'
                }`}
        >
            {level}
        </span>
    )
}