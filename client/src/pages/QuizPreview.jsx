import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, Check, Play, RefreshCw } from 'lucide-react'
import DifficultyBadge from '../components/DifficultyBadge'
import api, { getErrorInfo } from '../services/api'

export default function QuizPreview() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [regenerating, setRegenerating] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError('')
    api
      .get(`/quizzes/${id}`)
      .then((res) => setQuiz(res.data.data.quiz))
      .catch((err) => setError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [id])

  // Makes a brand new quiz with the same topic, difficulty and size.
  const handleRegenerate = async () => {
    setRegenerating(true)
    setError('')
    try {
      const res = await api.post(
        '/quizzes/generate',
        { topic: quiz.topic, difficulty: quiz.difficulty, questionCount: quiz.questionCount },
        { timeout: 90000 }
      )
      navigate(`/quiz/${res.data.data.quiz.id}`)
    } catch (err) {
      setError(getErrorInfo(err).message)
    } finally {
      setRegenerating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-cyan-electric" />
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-20 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-coral" />
        <p className="text-slate-300">{error || 'Quiz not found'}</p>
        <Link to="/generate" className="btn-primary">Create a quiz</Link>
      </div>
    )
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <DifficultyBadge level={quiz.difficulty} />
          <h1 className="mt-2 text-3xl font-bold text-white">{quiz.title}</h1>
          <p className="mt-1 text-slate-400">
            {quiz.topic} · {quiz.questions.length} questions · Preview mode (answers visible)
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleRegenerate}
            disabled={regenerating}
            className="btn-secondary disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${regenerating ? 'animate-spin' : ''}`} />
            {regenerating ? 'Regenerating...' : 'Regenerate'}
          </button>
          <Link to={`/quiz/${quiz.id}/attempt`} className="btn-primary">
            <Play className="h-4 w-4" /> Start quiz
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
          {error}
        </div>
      )}

      <div className="space-y-5">
        {quiz.questions.map((question, qIndex) => (
          <div key={question.id} className="card">
            <p className="text-xs uppercase tracking-wider text-slate-400">Question {qIndex + 1}</p>
            <h2 className="mt-1 text-lg font-semibold text-white">{question.questionText}</h2>

            <ul className="mt-4 space-y-2">
              {question.options.map((option, oIndex) => {
                const isCorrect = oIndex === question.correctAnswer
                return (
                  <li
                    key={oIndex}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                      isCorrect
                        ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-200'
                        : 'border-navy-700 bg-navy-950 text-slate-300'
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                      {String.fromCharCode(65 + oIndex)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {isCorrect && <Check className="h-4 w-4" />}
                  </li>
                )
              })}
            </ul>

            <p className="mt-4 rounded-xl bg-navy-800/60 px-4 py-3 text-sm text-slate-300">
              <span className="font-semibold text-cyan-glow">Explanation: </span>
              {question.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}