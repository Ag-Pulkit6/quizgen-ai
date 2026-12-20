import { Router } from 'express'
import authRoutes from './authRoutes.js'
import quizRoutes from './quizRoutes.js'
import attemptRoutes from './attemptRoutes.js'

const router = Router()

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'AI Question Generator API is running' })
})

router.use('/auth', authRoutes)
router.use('/quizzes', quizRoutes)
router.use('/attempts', attemptRoutes)

export default router