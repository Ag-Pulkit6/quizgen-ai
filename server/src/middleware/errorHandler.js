import AppError from '../utils/AppError.js'
import config from '../config/env.js'

// Used when no route matched.
export function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404))
}

// Express recognizes an error handler by its 4 parameters. Keep all four.
export function errorHandler(err, req, res, next) {
  // Broken JSON sent by the client
  if (err.type === 'entity.parse.failed') {
    err = new AppError('Request body is not valid JSON', 400)
  }
  if (err.type === 'entity.too.large') {
    err = new AppError('Request body is too large', 413)
  }

  const isKnown = err instanceof AppError
  const status = isKnown ? err.statusCode : 500

  // Unexpected errors are logged for us, but hidden from the user.
  if (!isKnown) console.error(err)

  res.status(status).json({
    success: false,
    message: isKnown ? err.message : 'Something went wrong on the server',
    ...(err.errors && { errors: err.errors }),
    ...(!isKnown && config.nodeEnv === 'development' && { debug: err.message }),
  })
}