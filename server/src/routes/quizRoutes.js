import { Router } from 'express'
import validate from '../middleware/validate.js'
import protect from '../middleware/protect.js'
import {
  idParamRule,
  generateQuizRules,
  submitQuizRules,
} from '../validators/quizValidators.js'
import {
  generateQuiz,
  getStats,
  listQuizzes,
  getQuiz,
  getQuizForAttempt,
  deleteQuiz,
} from '../controllers/quizController.js'
import { submitQuiz } from '../controllers/attemptController.js'

const router = Router()

router.use(protect)

router.post('/generate', generateQuizRules, validate, generateQuiz)
router.get('/stats', getStats) // must stay above '/:id'
router.get('/', listQuizzes)
router.get('/:id/attempt', idParamRule, validate, getQuizForAttempt)
router.get('/:id', idParamRule, validate, getQuiz)
router.delete('/:id', idParamRule, validate, deleteQuiz)
router.post('/:id/submit', idParamRule, submitQuizRules, validate, submitQuiz)

export default router