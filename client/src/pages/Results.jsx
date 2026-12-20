import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, CircleSlash, RotateCcw, Trophy, XCircle } from 'lucide-react'
import api, { getErrorInfo } from '../services/api'

const statusStyles = {
  correct: 'border-emerald-400/50 bg-emerald-400/5',
  incorrect: 'border-coral/50 bg-coral/5',
  unanswered: 'border-navy-700 bg-navy-900/70',
}

export default function Results() {
  const { id } = useParams()
  const [attempt, setAttempt] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get(`/attempts/${id}`)
      .then((res) => setAttempt(res.data.data.attempt))
      .catch((err) => setError(getErrorInfo(err).message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-cyan-electric" />
      </div>
    )
  }

  if (!attempt) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-20 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-coral" />
        <p className="text-slate-300">{error || 'Result not found'}</p>
        <Link to="/quizzes" className="btn-primary">My quizzes</Link>
      </div>
    )
  }

  const { review } = attempt
  const correct = review.filter((r) => r.status === 'correct').length
  const incorrect = review.filter((r) => r.status === 'incorrect').length
  const unanswered = review.filter((r) => r.status === 'unanswered').length

  return (
    <div className="animate-fade-up space-y-8">
      <div className="card flex flex-col items-center gap-3 p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-electric/15 text-cyan-electric">
          <Trophy className="h-7 w-7" />
        </span>
        <h1 className="text-3xl font-bold text-white">Quiz results</h1>
        <p className="text-slate-400">{attempt.quiz.title}</p>
        <p className="text-5xl font-extrabold text-cyan-electric">{attempt.percentage}%</p>
        <p className="text-lg text-slate-200">
          You scored {attempt.score} out of {attempt.totalQuestions}
        </p>

        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to={`/quiz/${attempt.quiz.id}/attempt`} className="btn-primary">
            <RotateCcw className="h-4 w-4" /> Retake quiz
          </Link>
          <Link to="/quizzes" className="btn-secondary">My quizzes</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-3">
          <CheckCircle2 className="h-8 w-8 text-emerald-300" />
          <div>
            <p className="text-sm text-slate-400">Correct</p>
            <p className="text-2xl font-bold text-white">{correct}</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <XCircle className="h-8 w-8 text-coral" />
          <div>
            <p className="text-sm text-slate-400">Incorrect</p>
            <p className="text-2xl font-bold text-white">{incorrect}</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <CircleSlash className="h-8 w-8 text-slate-400" />
          <div>
            <p className="text-sm text-slate-400">Unanswered</p>
            <p className="text-2xl font-bold text-white">{unanswered}</p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Answer review</h2>
        <div className="space-y-4">
          {review.map((item, index) => (
            <div key={item.questionId} className={`rounded-2xl border p-6 ${statusStyles[item.status]}`}>
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-wider text-slate-400">Question {index + 1}</p>
                <span
                  className={`text-xs font-semibold uppercase ${
                    item.status === 'correct'
                      ? 'text-emerald-300'
                      : item.status === 'incorrect'
                      ? 'text-coral'
                      : 'text-slate-400'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h3 className="mt-1 text-lg font-semibold text-white">{item.questionText}</h3>

              <ul className="mt-4 space-y-2">
                {item.options.map((option, oIndex) => {
                  const isCorrect = oIndex === item.correctAnswer
                  const isWrongPick = oIndex === item.selectedOption && !isCorrect
                  return (
                    <li
                      key={oIndex}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm ${
                        isCorrect
                          ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-200'
                          : isWrongPick
                          ? 'border-coral/60 bg-coral/10 text-red-200'
                          : 'border-navy-700 bg-navy-950 text-slate-300'
                      }`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                        {String.fromCharCode(65 + oIndex)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {isCorrect && <span className="text-xs font-semibold">Correct answer</span>}
                      {isWrongPick && <span className="text-xs font-semibold">Your answer</span>}
                    </li>
                  )
                })}
              </ul>

              <p className="mt-4 rounded-xl bg-navy-800/60 px-4 py-3 text-sm text-slate-300">
                <span className="font-semibold text-cyan-glow">Explanation: </span>
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}