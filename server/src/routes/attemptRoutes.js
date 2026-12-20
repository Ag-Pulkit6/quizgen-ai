import { Router } from 'express'
import validate from '../middleware/validate.js'
import protect from '../middleware/protect.js'
import { idParamRule } from '../validators/quizValidators.js'
import { listAttempts, getAttempt } from '../controllers/attemptController.js'

const router = Router()

router.use(protect) // every attempt route now requires login

router.get('/', listAttempts)
router.get('/:id', idParamRule, validate, getAttempt)

export default router