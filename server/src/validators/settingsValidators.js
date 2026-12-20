import { body } from 'express-validator'

export const changePasswordRules = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8, max: 72 })
    .withMessage('New password must be 8 to 72 characters'),
]

export const deleteAccountRules = [
  body('password').notEmpty().withMessage('Password is required to delete your account'),
]
export const forgotPasswordRules = [
  body('email').trim().isEmail().withMessage('Enter a valid email address'),
]

export const resetPasswordRules = [
  body('password')
    .isLength({ min: 8, max: 72 })
    .withMessage('Password must be 8 to 72 characters'),
]