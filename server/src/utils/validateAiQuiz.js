import AppError from './AppError.js'

const bad = (message) => new AppError(`AI returned an invalid quiz: ${message}`, 502)

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

// Takes the parsed AI output and returns a clean, safe list of questions.
// Throws an error if anything is wrong. It never guesses or repairs.
export function validateAiQuiz(data, expectedCount) {
  if (!data || typeof data !== 'object') throw bad('response is not an object')

  const title = clean(data.title)
  if (!title) throw bad('missing title')

  if (!Array.isArray(data.questions)) throw bad('questions is not a list')
  if (data.questions.length !== expectedCount) {
    throw bad(`expected ${expectedCount} questions but got ${data.questions.length}`)
  }

  const seenQuestions = new Set()

  const questions = data.questions.map((q, i) => {
    const n = i + 1
    if (!q || typeof q !== 'object') throw bad(`question ${n} is not an object`)

    const questionText = clean(q.questionText)
    if (!questionText) throw bad(`question ${n} has no text`)

    const key = questionText.toLowerCase()
    if (seenQuestions.has(key)) throw bad(`question ${n} is a duplicate`)
    seenQuestions.add(key)

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw bad(`question ${n} must have exactly 4 options`)
    }
    const options = q.options.map(clean)
    if (options.some((o) => !o)) throw bad(`question ${n} has an empty option`)
    if (new Set(options.map((o) => o.toLowerCase())).size !== 4) {
      throw bad(`question ${n} has duplicate options`)
    }

    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) {
      throw bad(`question ${n} has an invalid correctAnswer`)
    }

    const explanation = clean(q.explanation)
    if (!explanation) throw bad(`question ${n} has no explanation`)

    return { questionText, options, correctAnswer: q.correctAnswer, explanation }
  })

  return { title: title.slice(0, 150), questions }
}