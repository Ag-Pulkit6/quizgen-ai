// An error we throw on purpose, with an HTTP status code attached.
// Example: throw new AppError('Quiz not found', 404)
export default class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message)
    this.statusCode = statusCode
    this.errors = errors // optional per-field messages
  }
}