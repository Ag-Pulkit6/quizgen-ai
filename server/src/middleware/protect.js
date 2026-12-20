import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { COOKIE_NAME, verifyToken } from '../utils/token.js'

// Put this before any route that needs a logged-in user.
export default async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token) throw new AppError('Please log in to continue', 401)

  let payload
  try {
    payload = verifyToken(token)
  } catch {
    throw new AppError('Your session is invalid or has expired. Please log in again.', 401)
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.id },
    select: { id: true, name: true, email: true, createdAt: true },
  })
  if (!user) throw new AppError('This account no longer exists', 401)

  req.user = user
  next()
}