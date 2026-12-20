import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import validate from '../middleware/validate.js'
import protect from '../middleware/protect.js'
import { registerRules, loginRules, updateProfileRules } from '../validators/authValidators.js'
import {
  changePasswordRules, deleteAccountRules, forgotPasswordRules, resetPasswordRules,
} from '../validators/settingsValidators.js'
import {
  register, login, logout, getMe, updateMe, changePassword, deleteAccount,
  forgotPassword, resetPassword,
} from '../controllers/authController.js'
const router = Router()

// Max 20 login/register attempts per 15 minutes per IP (slows password guessing).
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Please try again later.' },
})

router.post('/register', authLimiter, registerRules, validate, register)
router.post('/login', authLimiter, loginRules, validate, login)
router.post('/logout', logout)
router.get('/me', protect, getMe)
router.put('/me', protect, updateProfileRules, validate, updateMe)
router.put('/password', protect, authLimiter, changePasswordRules, validate, changePassword)
router.delete('/me', protect, authLimiter, deleteAccountRules, validate, deleteAccount)
router.post('/forgot-password', authLimiter, forgotPasswordRules, validate, forgotPassword)
router.post('/reset-password/:token', authLimiter, resetPasswordRules, validate, resetPassword)

export default router