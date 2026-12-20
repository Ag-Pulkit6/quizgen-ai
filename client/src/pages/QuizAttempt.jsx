import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ChevronLeft, ChevronRight, Send } from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import api, { getErrorInfo } from '../services/api'

export default function QuizAttempt() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    api
      .get(`/quizzes/${id}/attempt`)
      .then((res) => setQuiz(res.data.data.quiz))
      .catch((err) => setLoadError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [id])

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
        <p className="text-slate-300">{loadError || 'Quiz not found'}</p>
        <Link to="/quizzes" className="btn-primary">My quizzes</Link>
      </div>
    )
  }

  const total = quiz.questions.length
  const question = quiz.questions[current]
  const answeredCount = Object.keys(answers).length
  const unanswered = total - answeredCount
  const progress = Math.round((answeredCount / total) * 100)

  const selectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }))
  }

  // Only the choices are sent. The server calculates the score.
  const handleSubmit = async () => {
    setSubmitting(true)
    setSubmitError('')
    try {
      const payload = Object.entries(answers).map(([questionId, selectedOption]) => ({
        questionId: Number(questionId),
        selectedOption,
      }))
      const res = await api.post(`/quizzes/${id}/submit`, { answers: payload })
      navigate(`/results/${res.data.data.attemptId}`)
    } catch (err) {
      setSubmitError(getErrorInfo(err).message)
      setConfirmOpen(false)
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl animate-fade-up space-y-6">
      <div>
        <p className="text-sm text-slate-400">{quiz.title}</p>
        <div className="mt-1 flex items-end justify-between">
          <h1 className="text-2xl font-bold text-white">
            Question {current + 1} <span className="text-slate-500">of {total}</span>
          </h1>
          <p className="text-sm text-slate-400">{answeredCount}/{total} answered</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy-800">
          <div
            className="h-full rounded-full bg-cyan-electric transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold text-white">{question.questionText}</h2>

        <div className="mt-5 space-y-3" role="radiogroup" aria-label="Answer options">
          {question.options.map((option, index) => {
            const selected = answers[question.id] === index
            return (
              <button
                key={index}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => selectOption(index)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                  selected
                    ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
                    : 'border-navy-700 bg-navy-950 text-slate-300 hover:border-cyan-electric/40'
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setCurrent((c) => c - 1)}
          disabled={current === 0}
          className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>

        {current < total - 1 ? (
          <button type="button" onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
            Next <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button type="button" onClick={() => setConfirmOpen(true)} className="btn-primary">
            <Send className="h-4 w-4" /> Submit quiz
          </button>
        )}
      </div>

      <div className="card">
        <p className="mb-3 text-sm font-medium text-slate-200">Jump to question</p>
        <div className="flex flex-wrap gap-2">
          {quiz.questions.map((q, index) => {
            const isCurrent = index === current
            const isAnswered = answers[q.id] !== undefined
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to question ${index + 1}${isAnswered ? ' (answered)' : ''}`}
                className={`h-10 w-10 rounded-lg border text-sm font-semibold transition ${
                  isCurrent
                    ? 'border-cyan-electric bg-cyan-electric text-navy-950'
                    : isAnswered
                    ? 'border-cyan-electric/50 bg-cyan-electric/10 text-cyan-glow'
                    : 'border-navy-700 bg-navy-950 text-slate-400 hover:border-cyan-electric/40'
                }`}
              >
                {index + 1}
              </button>
            )
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
          <span>Filled = answered</span>
          <span>Dark = unanswered</span>
        </div>
      </div>

      <div className="flex justify-center">
        <button type="button" onClick={() => setConfirmOpen(true)} className="btn-secondary">
          <Send className="h-4 w-4" /> Finish and submit
        </button>
      </div>

      {unanswered > 0 && answeredCount > 0 && (
        <p className="flex items-center justify-center gap-2 text-sm text-coral">
          <AlertCircle className="h-4 w-4" /> {unanswered} question{unanswered > 1 ? 's' : ''} still unanswered
        </p>
      )}

      {submitError && (
        <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
          {submitError}
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Submit your quiz?"
        message={
          unanswered > 0
            ? `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}. Unanswered questions count as incorrect. You cannot change answers after submitting.`
            : 'You answered every question. You cannot change answers after submitting.'
        }
        confirmLabel={submitting ? 'Submitting...' : 'Submit quiz'}
        cancelLabel="Keep working"
        onConfirm={handleSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}