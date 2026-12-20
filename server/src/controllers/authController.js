import bcrypt from 'bcrypt'
import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { signToken, setAuthCookie, clearAuthCookie } from '../utils/token.js'
import crypto from 'crypto'
import { sendPasswordResetEmail } from '../services/mailService.js'

const SALT_ROUNDS = 12

// A real bcrypt hash of a random string. Used so login takes the same time
// whether or not the email exists.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', SALT_ROUNDS)

// Never send passwordHash to the browser.
const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
})

export async function register(req, res) {
  const { name, email, password } = req.body

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw new AppError('Validation failed', 409, { email: 'This email is already registered' })
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
  const user = await prisma.user.create({ data: { name, email, passwordHash } })

  setAuthCookie(res, signToken(user.id))
  res.status(201).json({ success: true, message: 'Account created', data: { user: publicUser(user) } })
}

export async function login(req, res) {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({ where: { email } })
  const matches = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH)

  // Same message for "no such email" and "wrong password".
  if (!user || !matches) throw new AppError('Invalid email or password', 401)

  setAuthCookie(res, signToken(user.id))
  res.json({ success: true, message: 'Logged in', data: { user: publicUser(user) } })
}

export function logout(req, res) {
  clearAuthCookie(res)
  res.json({ success: true, message: 'Logged out' })
}

export function getMe(req, res) {
  res.json({ success: true, data: { user: req.user } })
}

export async function updateMe(req, res) {
  const { name, email } = req.body

  const taken = await prisma.user.findFirst({ where: { email, NOT: { id: req.user.id } } })
  if (taken) {
    throw new AppError('Validation failed', 409, { email: 'This email is already in use' })
  }

  const user = await prisma.user.update({ where: { id: req.user.id }, data: { name, email } })
  res.json({ success: true, message: 'Profile updated', data: { user: publicUser(user) } })
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body

  // req.user has no passwordHash, so load the full user.
  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  const matches = await bcrypt.compare(currentPassword, user.passwordHash)
  if (!matches) {
    throw new AppError('Validation failed', 400, { currentPassword: 'Current password is incorrect' })
  }
  if (currentPassword === newPassword) {
    throw new AppError('Validation failed', 400, {
      newPassword: 'New password must be different from the current one',
    })
  }

  const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS)
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } })
  res.json({ success: true, message: 'Password updated' })
}

export async function deleteAccount(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  const matches = await bcrypt.compare(req.body.password, user.passwordHash)
  if (!matches) {
    throw new AppError('Validation failed', 400, { password: 'Password is incorrect' })
  }

  // Quizzes, questions, attempts and answers are removed too (onDelete: Cascade).
  await prisma.user.delete({ where: { id: user.id } })
  clearAuthCookie(res)
  res.json({ success: true, message: 'Account deleted' })
}
const RESET_MINUTES = 15
const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex')

export async function forgotPassword(req, res) {
  const email = req.body.email.toLowerCase()
  const user = await prisma.user.findUnique({ where: { email } })

  if (user) {
    const token = crypto.randomBytes(32).toString('hex')
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetTokenHash: hashToken(token),
        resetTokenExpires: new Date(Date.now() + RESET_MINUTES * 60 * 1000),
      },
    })

    const base = process.env.CLIENT_URL || 'http://localhost:5173'
    const link = `${base}/reset-password/${token}`
    // Not awaited, so the response time is the same whether or not the email exists.
    sendPasswordResetEmail(user.email, user.name, link).catch((err) =>
      console.error('Could not send reset email:', err.message),
    )
  }

  // Same answer either way, so nobody can discover which emails are registered.
  res.json({ success: true, message: 'If that email is registered, a reset link has been sent.' })
}

export async function resetPassword(req, res) {
  const user = await prisma.user.findFirst({
    where: {
      resetTokenHash: hashToken(req.params.token),
      resetTokenExpires: { gt: new Date() },
    },
  })
  if (!user) throw new AppError('This reset link is invalid or has expired', 400)

  const passwordHash = await bcrypt.hash(req.body.password, SALT_ROUNDS)
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash, resetTokenHash: null, resetTokenExpires: null },
  })

  res.json({ success: true, message: 'Password reset. You can now log in.' })
}