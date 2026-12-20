import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'

// The server scores the quiz. Any score sent by the browser is ignored.
export async function submitQuiz(req, res) {
  const quiz = await prisma.quiz.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    include: { questions: { orderBy: { id: 'asc' } } },
  })
  if (!quiz) throw new AppError('Quiz not found', 404)

  // questionId -> selectedOption. Ignore ids that are not in this quiz.
  const validIds = new Set(quiz.questions.map((q) => q.id))
  const chosen = new Map()
  for (const answer of req.body.answers) {
    if (validIds.has(answer.questionId)) chosen.set(answer.questionId, answer.selectedOption)
  }

  const rows = quiz.questions.map((q) => {
    const selectedOption = chosen.has(q.id) ? chosen.get(q.id) : null
    return {
      questionId: q.id,
      selectedOption,
      isCorrect: selectedOption !== null && selectedOption === q.correctAnswer,
    }
  })

  const total = quiz.questions.length
  const score = rows.filter((r) => r.isCorrect).length
  const unanswered = rows.filter((r) => r.selectedOption === null).length
  const incorrect = total - score - unanswered
  const percentage = total === 0 ? 0 : Math.round((score / total) * 1000) / 10
  const attempt = await prisma.quizAttempt.create({
        data: {
      userId: req.user.id,
      quizId: quiz.id,
      score,
      correctCount: score,
      incorrectCount: incorrect,
      unansweredCount: unanswered,
      totalQuestions: total,
      percentage,
      answers: { create: rows },
    },
  })

  res.status(201).json({ success: true, message: 'Quiz submitted', data: { attemptId: attempt.id } })
}

export async function listAttempts(req, res) {
  const attempts = await prisma.quizAttempt.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    include: { quiz: { select: { id: true, title: true, topic: true , difficulty: true } } },
  })
  res.json({ success: true, data: { attempts } })
}

export async function getAttempt(req, res) {
  const attempt = await prisma.quizAttempt.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    include: {
      quiz: { select: { id: true, title: true, topic: true, difficulty: true } },
      answers: { include: { question: true }, orderBy: { questionId: 'asc' } },
    },
  })
  if (!attempt) throw new AppError('Attempt not found', 404)

  const review = attempt.answers.map((a) => ({
    questionId: a.questionId,
    questionText: a.question.questionText,
    options: a.question.options,
    correctAnswer: a.question.correctAnswer,
    explanation: a.question.explanation,
    selectedOption: a.selectedOption,
    isCorrect: a.isCorrect,
    status: a.selectedOption === null ? 'unanswered' : a.isCorrect ? 'correct' : 'incorrect',
  }))

  res.json({
    success: true,
    data: {
      attempt: {
        id: attempt.id,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        percentage: attempt.percentage,
        createdAt: attempt.createdAt,
        quiz: attempt.quiz,
        review,
      },
    },
  })
}