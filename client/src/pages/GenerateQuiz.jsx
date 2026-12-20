// import { useState } from 'react'
// import { Sparkles } from 'lucide-react'
// import FormField from '../components/FormField'
// import {
//   DIFFICULTIES,
//   QUESTION_COUNTS,
//   MAX_INSTRUCTIONS_LENGTH,
//   validateQuizForm,
// } from '../utils/validators'

// const topicSuggestions = ['JavaScript', 'Python', 'React', 'DBMS', 'Operating Systems', 'Computer Networks']

// const initialForm = {
//   topic: '',
//   difficulty: 'Beginner',
//   questionCount: 10,
//   instructions: '',
// }

// export default function GenerateQuiz() {
//   const [form, setForm] = useState(initialForm)
//   const [errors, setErrors] = useState({})
//   const [notice, setNotice] = useState('')

//   // Update one field and clear its error.
//   const updateField = (name, value) => {
//     setForm((prev) => ({ ...prev, [name]: value }))
//     setErrors((prev) => ({ ...prev, [name]: undefined }))
//     setNotice('')
//   }

//   const handleSubmit = (event) => {
//     event.preventDefault()
//     const foundErrors = validateQuizForm(form)
//     setErrors(foundErrors)
//     if (Object.keys(foundErrors).length > 0) return

//     // TEMPORARY: in Phase 6 this sends the form to the backend,
//     // which calls Gemini and saves the quiz.
//     setNotice('Form is valid. Quiz generation will be connected in Phase 6.')
//   }

//   return (
//     <div className="mx-auto max-w-2xl animate-fade-up">
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-white">Create a new quiz</h1>
//         <p className="mt-1 text-slate-400">
//           Tell the AI what you want to practice and it will write the questions.
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} noValidate className="card space-y-6 p-6 sm:p-8">
//         {/* Topic */}
//         <div>
//           <FormField
//             id="topic"
//             label="Topic or subject"
//             type="text"
//             placeholder="e.g. JavaScript closures, DBMS, Computer Networks"
//             value={form.topic}
//             onChange={(event) => updateField('topic', event.target.value)}
//             error={errors.topic}
//             maxLength={100}
//           />
//           <div className="mt-3 flex flex-wrap gap-2">
//             {topicSuggestions.map((suggestion) => (
//               <button
//                 key={suggestion}
//                 type="button"
//                 onClick={() => updateField('topic', suggestion)}
//                 className="rounded-full border border-navy-700 bg-navy-800/60 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-electric/60 hover:text-cyan-glow"
//               >
//                 {suggestion}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Difficulty */}
//         <div>
//           <p className="mb-1.5 text-sm font-medium text-slate-200">Difficulty</p>
//           <div className="grid grid-cols-3 gap-3">
//             {DIFFICULTIES.map((level) => (
//               <button
//                 key={level}
//                 type="button"
//                 aria-pressed={form.difficulty === level}
//                 onClick={() => updateField('difficulty', level)}
//                 className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
//                   form.difficulty === level
//                     ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
//                     : 'border-navy-700 bg-navy-950 text-slate-300 hover:border-cyan-electric/40'
//                 }`}
//               >
//                 {level}
//               </button>
//             ))}
//           </div>
//           {errors.difficulty && <p className="mt-1.5 text-sm text-coral">{errors.difficulty}</p>}
//         </div>

//         {/* Number of questions */}
//         <div>
//           <p className="mb-1.5 text-sm font-medium text-slate-200">Number of questions</p>
//           <div className="grid grid-cols-4 gap-3">
//             {QUESTION_COUNTS.map((count) => (
//               <button
//                 key={count}
//                 type="button"
//                 aria-pressed={form.questionCount === count}
//                 onClick={() => updateField('questionCount', count)}
//                 className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
//                   form.questionCount === count
//                     ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
//                     : 'border-navy-700 bg-navy-950 text-slate-300 hover:border-cyan-electric/40'
//                 }`}
//               >
//                 {count}
//               </button>
//             ))}
//           </div>
//           {errors.questionCount && <p className="mt-1.5 text-sm text-coral">{errors.questionCount}</p>}
//         </div>

//         {/* Question type (only MCQ for now) */}
//         <div>
//           <p className="mb-1.5 text-sm font-medium text-slate-200">Question type</p>
//           <span className="inline-block rounded-xl border border-cyan-electric bg-cyan-electric/10 px-4 py-2 text-sm font-medium text-cyan-glow">
//             Multiple choice (MCQ)
//           </span>
//         </div>

//         {/* Optional instructions */}
//         <div>
//           <label htmlFor="instructions" className="mb-1.5 block text-sm font-medium text-slate-200">
//             Additional instructions <span className="text-slate-500">(optional)</span>
//           </label>
//           <textarea
//             id="instructions"
//             name="instructions"
//             rows={4}
//             placeholder="e.g. Focus on interview-style questions, include code snippets"
//             value={form.instructions}
//             onChange={(event) => updateField('instructions', event.target.value)}
//             className={errors.instructions ? 'input input-error' : 'input'}
//           />
//           <div className="mt-1.5 flex justify-between text-xs">
//             <span className="text-coral">{errors.instructions}</span>
//             <span className="text-slate-500">
//               {form.instructions.length}/{MAX_INSTRUCTIONS_LENGTH}
//             </span>
//           </div>
//         </div>

//         {notice && (
//           <div className="rounded-xl border border-cyan-electric/30 bg-cyan-electric/10 px-4 py-3 text-sm text-cyan-glow">
//             {notice}
//           </div>
//         )}

//         <button type="submit" className="btn-primary w-full">
//           <Sparkles className="h-4 w-4" /> Generate quiz
//         </button>
//       </form>
//     </div>
//   )
// }

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import FormField from '../components/FormField'
import api, { getErrorInfo } from '../services/api'
import {
  DIFFICULTIES,
  QUESTION_COUNTS,
  MAX_INSTRUCTIONS_LENGTH,
  validateQuizForm,
} from '../utils/validators'

const topicSuggestions = ['JavaScript', 'Python', 'React', 'DBMS', 'Operating Systems', 'Computer Networks']

const initialForm = {
  topic: '',
  difficulty: 'Beginner',
  questionCount: 10,
  instructions: '',
}

export default function GenerateQuiz() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setServerError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const foundErrors = validateQuizForm(form)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      const res = await api.post(
        '/quizzes/generate',
        {
          topic: form.topic.trim(),
          difficulty: form.difficulty,
          questionCount: form.questionCount,
          instructions: form.instructions.trim(),
        },
        { timeout: 90000 }
      )
      navigate(`/quiz/${res.data.data.quiz.id}`)
    } catch (error) {
      const info = getErrorInfo(error)
      setErrors(info.errors)
      setServerError(Object.keys(info.errors).length ? '' : info.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Create a new quiz</h1>
        <p className="mt-1 text-slate-400">
          Tell the AI what you want to practice and it will write the questions.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="card space-y-6 p-6 sm:p-8">
        <div>
          <FormField
            id="topic"
            label="Topic or subject"
            type="text"
            placeholder="e.g. JavaScript closures, DBMS, Computer Networks"
            value={form.topic}
            onChange={(event) => updateField('topic', event.target.value)}
            error={errors.topic}
            maxLength={100}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {topicSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => updateField('topic', suggestion)}
                className="rounded-full border border-navy-700 bg-navy-800/60 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-electric/60 hover:text-cyan-glow"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-200">Difficulty</p>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map((level) => (
              <button
                key={level}
                type="button"
                aria-pressed={form.difficulty === level}
                onClick={() => updateField('difficulty', level)}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  form.difficulty === level
                    ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
                    : 'border-navy-700 bg-navy-950 text-slate-300 hover:border-cyan-electric/40'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          {errors.difficulty && <p className="mt-1.5 text-sm text-coral">{errors.difficulty}</p>}
        </div>

        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-200">Number of questions</p>
          <div className="grid grid-cols-4 gap-3">
            {QUESTION_COUNTS.map((count) => (
              <button
                key={count}
                type="button"
                aria-pressed={form.questionCount === count}
                onClick={() => updateField('questionCount', count)}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  form.questionCount === count
                    ? 'border-cyan-electric bg-cyan-electric/10 text-cyan-glow'
                    : 'border-navy-700 bg-navy-950 text-slate-300 hover:border-cyan-electric/40'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
          {errors.questionCount && <p className="mt-1.5 text-sm text-coral">{errors.questionCount}</p>}
        </div>

        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-200">Question type</p>
          <span className="inline-block rounded-xl border border-cyan-electric bg-cyan-electric/10 px-4 py-2 text-sm font-medium text-cyan-glow">
            Multiple choice (MCQ)
          </span>
        </div>

        <div>
          <label htmlFor="instructions" className="mb-1.5 block text-sm font-medium text-slate-200">
            Additional instructions <span className="text-slate-500">(optional)</span>
          </label>
          <textarea
            id="instructions"
            name="instructions"
            rows={4}
            placeholder="e.g. Focus on interview-style questions, include code snippets"
            value={form.instructions}
            onChange={(event) => updateField('instructions', event.target.value)}
            className={errors.instructions ? 'input input-error' : 'input'}
          />
          <div className="mt-1.5 flex justify-between text-xs">
            <span className="text-coral">{errors.instructions}</span>
            <span className="text-slate-500">
              {form.instructions.length}/{MAX_INSTRUCTIONS_LENGTH}
            </span>
          </div>
        </div>

        {serverError && (
          <div className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
            {serverError}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
          <Sparkles className={`h-4 w-4 ${loading ? 'animate-pulse' : ''}`} />
          {loading ? 'Generating your quiz... this can take up to a minute' : 'Generate quiz'}
        </button>
      </form>
    </div>
  )
}