import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { generateQuizFromAi } from '../services/geminiService.js'

export async function generateQuiz(req, res) {
  const { topic, difficulty, questionCount, instructions } = req.body

  const previous = await prisma.question.findMany({
    where: {
      quiz: {
        userId: req.user.id,
        topic: { equals: topic, mode: 'insensitive' },
        difficulty,
      },
    },
    orderBy: { id: 'desc' },
    take: 40,
    select: { questionText: true },
  })

  const aiQuiz = await generateQuizFromAi({
    topic,
    difficulty,
    questionCount,
    instructions,
    avoidQuestions: previous.map((q) => q.questionText),
  })

  const quiz = await prisma.quiz.create({
    data: {
      userId: req.user.id,
      title: aiQuiz.title,
      topic,
      difficulty,
      questionCount: aiQuiz.questions.length,
      questions: { create: aiQuiz.questions },
    },
    include: { questions: { orderBy: { id: 'asc' } } },
  })

  res.status(201).json({ success: true, message: 'Quiz generated', data: { quiz } })
}

// Dashboard counts and recent quizzes
export async function getStats(req, res) {
  const userId = req.user.id
  const [totalQuizzes, totalAttempts, recent] = await Promise.all([
    prisma.quiz.count({ where: { userId } }),
    prisma.quizAttempt.count({ where: { userId } }),
    prisma.quiz.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { id: true, title: true, topic: true, difficulty: true, questionCount: true, createdAt: true },
    }),
  ])
  res.json({ success: true, data: { totalQuizzes, totalAttempts, recent } })
}


export async function listQuizzes(req, res) {
  const quizzes = await prisma.quiz.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      topic: true,
      difficulty: true,
      questionCount: true,
      createdAt: true,

      // Get the latest attempt for each quiz
      attempts: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        select: {
          id: true,
          score: true,
          totalQuestions: true,
          percentage: true,
          createdAt: true,
        },
      },
    },
  })

  res.json({
    success: true,
    data: { quizzes },
  })
}


// Full quiz WITH answers. Used by the preview page. Owner only.
export async function getQuiz(req, res) {
  const quiz = await prisma.quiz.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    include: { questions: { orderBy: { id: 'asc' } } },
  })
  if (!quiz) throw new AppError('Quiz not found', 404)
  res.json({ success: true, data: { quiz } })
}

// Quiz for taking: correctAnswer and explanation are NOT sent.
export async function getQuizForAttempt(req, res) {
  const quiz = await prisma.quiz.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    select: {
      id: true,
      title: true,
      topic: true,
      difficulty: true,
      questions: {
        orderBy: { id: 'asc' },
        select: { id: true, questionText: true, options: true },
      },
    },
  })
  if (!quiz) throw new AppError('Quiz not found', 404)
  res.json({ success: true, data: { quiz } })
}

export async function deleteQuiz(req, res) {
  const quiz = await prisma.quiz.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    select: { id: true },
  })
  if (!quiz) throw new AppError('Quiz not found', 404)

  // Questions, attempts and answers are removed by cascade.
  await prisma.quiz.delete({ where: { id: quiz.id } })
  res.json({ success: true, message: 'Quiz deleted' })
}