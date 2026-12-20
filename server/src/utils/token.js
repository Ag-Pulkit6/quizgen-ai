import jwt from 'jsonwebtoken'
import config from '../config/env.js'

export const COOKIE_NAME = 'token'

export function signToken(userId) {
  return jwt.sign({ id: userId }, config.jwtSecret, { expiresIn: config.jwtExpiresIn })
}

export function verifyToken(token) {
  return jwt.verify(token, config.jwtSecret)
}

const cookieOptions = {
  httpOnly: true, // JavaScript cannot read it
  sameSite: 'lax', // helps block CSRF
  secure: config.nodeEnv === 'production', // HTTPS only in production
  path: '/',
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions)
}