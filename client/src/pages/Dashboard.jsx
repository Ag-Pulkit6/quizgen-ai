import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, ClipboardList, FileQuestion, Library, Plus, UserCircle } from 'lucide-react'
import StatCard from '../components/StatCard'
import EmptyState from '../components/EmptyState'
import DifficultyBadge from '../components/DifficultyBadge'
import { useAuth } from '../context/AuthContext'
import api, { getErrorInfo } from '../services/api'

const quickLinks = [
  { to: '/generate', label: 'Create a new quiz', icon: Plus },
  { to: '/quizzes', label: 'Browse my quizzes', icon: Library },
  { to: '/profile', label: 'Edit my profile', icon: UserCircle },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ totalQuizzes: 0, totalAttempts: 0, recent: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/quizzes/stats')
      .then((res) => setStats(res.data.data))
      .catch((err) => setError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="animate-fade-up space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, {user.name} 👋</h1>
          <p className="mt-1 text-slate-400">Ready to practice something new today?</p>
        </div>
        <Link to="/generate" className="btn-primary">
          <Plus className="h-4 w-4" /> Create new quiz
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <StatCard icon={FileQuestion} label="Total quizzes created" value={loading ? '...' : stats.totalQuizzes} />
        <StatCard icon={ClipboardList} label="Total quiz attempts" value={loading ? '...' : stats.totalAttempts} />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Recent quizzes</h2>
          {stats.recent.length > 0 && (
            <Link to="/quizzes" className="flex items-center gap-1 text-sm text-cyan-electric hover:text-cyan-glow">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {!loading && stats.recent.length === 0 ? (
          <EmptyState
            icon={BookOpenCheck}
            title="No quizzes yet"
            text="Generate your first quiz and it will show up here."
            action={
              <Link to="/generate" className="btn-primary">
                <Plus className="h-4 w-4" /> Create your first quiz
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stats.recent.map((quiz) => (
              <Link
                key={quiz.id}
                to={`/quiz/${quiz.id}`}
                className="card flex flex-col gap-3 transition duration-200 hover:-translate-y-1 hover:border-cyan-electric/50"
              >
                <DifficultyBadge level={quiz.difficulty} />
                <h3 className="font-semibold text-white">{quiz.title}</h3>
                <p className="text-sm text-slate-400">
                  {quiz.topic} · {quiz.questionCount} questions
                </p>
                <p className="mt-auto text-xs text-slate-500">
                  Created {new Date(quiz.createdAt).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Quick navigation</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {quickLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="card flex items-center gap-3 text-sm font-medium text-slate-200 transition duration-200 hover:-translate-y-1 hover:border-cyan-electric/50 hover:text-cyan-glow"
            >
              <Icon className="h-5 w-5 text-cyan-electric" />
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}