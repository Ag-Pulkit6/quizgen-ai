
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpenCheck,
  Eye,
  Plus,
  Search,
  Trash2,
  RotateCcw,
  Play,
  Trophy,
} from 'lucide-react'
import DifficultyBadge from '../components/DifficultyBadge'
import EmptyState from '../components/EmptyState'
import ConfirmDialog from '../components/ConfirmDialog'
import api, { getErrorInfo } from '../services/api'

export default function MyQuizzes() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    api
      .get('/quizzes')
      .then((res) => setQuizzes(res.data.data.quizzes))
      .catch((err) => setError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = quizzes.filter((quiz) =>
    `${quiz.title} ${quiz.topic}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  const confirmDelete = async () => {
    setDeleting(true)

    try {
      await api.delete(`/quizzes/${toDelete.id}`)

      setQuizzes((prev) =>
        prev.filter((quiz) => quiz.id !== toDelete.id)
      )

      setToDelete(null)
    } catch (err) {
      setError(getErrorInfo(err).message)
      setToDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-cyan-electric" />
      </div>
    )
  }

  return (
    <div className="animate-fade-up space-y-6">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">
            My quizzes
          </h1>
          <p className="mt-1 text-slate-400">
            View your quizzes, previous scores and results.
          </p>
        </div>

        <Link to="/generate" className="btn-primary">
          <Plus className="h-4 w-4" />
          Create new quiz
        </Link>
      </div>

      {/* Error message */}
      {error && (
        <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
          {error}
        </div>
      )}

      {/* Search */}
      {quizzes.length > 0 && (
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title or topic"
            className="input pl-10"
            aria-label="Search quizzes"
          />
        </div>
      )}

      {/* Empty states */}
      {quizzes.length === 0 ? (
        <EmptyState
          icon={BookOpenCheck}
          title="No quizzes yet"
          text="Generate your first quiz and it will be saved here."
          action={
            <Link to="/generate" className="btn-primary">
              <Plus className="h-4 w-4" />
              Create your first quiz
            </Link>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching quizzes"
          text="Try a different search word."
        />
      ) : (

        /* Quiz cards */
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {filtered.map((quiz) => {
            const latestAttempt = quiz.attempts?.[0]
            const completed = Boolean(latestAttempt)

            return (
              <div
                key={quiz.id}
                className="card flex flex-col gap-4 transition duration-200 hover:-translate-y-1 hover:border-cyan-electric/50"
              >

                {/* Quiz title and status */}
                <div className="flex items-center justify-between gap-2">
                  <DifficultyBadge level={quiz.difficulty} />

                  {completed ? (
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      Completed
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-400">
                      Not attempted
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {quiz.title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    {quiz.topic} · {quiz.questionCount} questions
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Created {new Date(quiz.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Previous score */}
                {completed ? (
                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-navy-700 bg-navy-950 p-3">
                      <p className="text-xs text-slate-400">
                        Previous score
                      </p>

                      <p className="mt-1 text-2xl font-bold text-emerald-300">
                        {latestAttempt.score}/{latestAttempt.totalQuestions}
                      </p>
                    </div>

                    <div className="rounded-xl border border-navy-700 bg-navy-950 p-3">
                      <p className="text-xs text-slate-400">
                        Accuracy
                      </p>

                      <p className="mt-1 text-2xl font-bold text-white">
                        {latestAttempt.percentage}%
                      </p>
                    </div>

                  </div>
                ) : (
                  <div className="rounded-xl border border-navy-700 bg-navy-950 p-4">
                    <p className="text-sm text-slate-400">
                      You haven't attempted this quiz yet.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Start the quiz to see your score here.
                    </p>
                  </div>
                )}

                {/* Action buttons */}
                <div className="mt-auto space-y-2 pt-2">

                  {completed ? (
                    <>
                      <Link
                        to={`/results/${latestAttempt.id}`}
                        className="btn-primary w-full"
                      >
                        <Trophy className="h-4 w-4" />
                        View Result
                      </Link>

                      <Link
                        to={`/quiz/${quiz.id}/attempt`}
                        className="btn-secondary w-full"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Retake Quiz
                      </Link>
                    </>
                  ) : (
                    <Link
                      to={`/quiz/${quiz.id}/attempt`}
                      className="btn-primary w-full"
                    >
                      <Play className="h-4 w-4" />
                      Start Quiz
                    </Link>
                  )}

                  <div className="flex gap-2">
                    <Link
                      to={`/quiz/${quiz.id}`}
                      className="btn-secondary flex-1"
                    >
                      <Eye className="h-4 w-4" />
                      Preview
                    </Link>

                    <button
                      type="button"
                      onClick={() => setToDelete(quiz)}
                      aria-label={`Delete ${quiz.title}`}
                      className="rounded-xl border border-navy-700 px-4 text-slate-400 transition hover:border-coral/60 hover:text-coral"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              </div>
            )
          })}

        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(toDelete)}
        danger
        title="Delete this quiz?"
        message={
          toDelete
            ? `"${toDelete.title}" and its attempts will be permanently deleted. This cannot be undone.`
            : ''
        }
        confirmLabel={deleting ? 'Deleting...' : 'Delete quiz'}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />

    </div>
  )
}
