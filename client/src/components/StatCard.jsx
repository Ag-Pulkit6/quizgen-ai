// One number card on the dashboard (for example "Total quizzes: 4").
export default function StatCard({ icon: Icon, label, value }) {
    return (
        <div className="card flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-electric/15 text-cyan-electric">
                <Icon className="h-6 w-6" />
            </span>
            <div>
                <p className="text-sm text-slate-400">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    )
}