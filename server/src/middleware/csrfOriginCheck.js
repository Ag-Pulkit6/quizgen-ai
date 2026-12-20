import config from '../config/env.js'
import AppError from '../utils/AppError.js'

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS']

// Rejects POST/PUT/PATCH/DELETE requests that come from another website.
export default function csrfOriginCheck(req, res, next) {
  if (SAFE_METHODS.includes(req.method)) return next()

  const origin = req.get('origin')
  // Tools like Postman send no Origin header. Browsers always do.
  if (origin && origin !== config.clientUrl) {
    throw new AppError('Request blocked: untrusted origin', 403)
  }
  next()
}