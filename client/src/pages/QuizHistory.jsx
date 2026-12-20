import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { History, Plus, ArrowRight } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import DifficultyBadge from '../components/DifficultyBadge'
import api, { getErrorInfo } from '../services/api'

export default function QuizHistory() {
  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/attempts')
      .then((res) => setAttempts(res.data.data.attempts))
      .catch((err) => setError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="animate-fade-up space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Quiz history</h1>
          <p className="mt-1 text-slate-400">Every quiz you have submitted, newest first.</p>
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

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card h-24 animate-pulse bg-navy-800/60" />
          ))}
        </div>
      ) : attempts.length === 0 && !error ? (
        <EmptyState
          icon={History}
          title="No attempts yet"
          text="Take a quiz and your results will appear here."
          action={
            <Link to="/quizzes" className="btn-primary">
              Go to my quizzes
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {attempts.map((a) => {
            const hasCounts = a.correctCount + a.incorrectCount + a.unansweredCount > 0
            return (
              <Link
                key={a.id}
                to={`/results/${a.id}`}
                className="card flex flex-col gap-3 transition duration-200 hover:-translate-y-1 hover:border-cyan-electric/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-white">{a.quiz.title}</h3>
                    {a.quiz.difficulty && <DifficultyBadge level={a.quiz.difficulty} />}
                  </div>
                  <p className="text-sm text-slate-400">{a.quiz.topic}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(a.createdAt).toLocaleString()}
                    {hasCounts &&
                      ` · ${a.correctCount} correct · ${a.incorrectCount} wrong · ${a.unansweredCount} skipped`}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p
                      className={`text-2xl font-bold ${
                        a.percentage >= 50 ? 'text-cyan-glow' : 'text-coral'
                      }`}
                    >
                      {a.percentage}%
                    </p>
                    <p className="text-xs text-slate-400">
                      {a.score}/{a.totalQuestions} correct
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-cyan-electric" />
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}