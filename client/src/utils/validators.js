const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Each function returns an object of errors.
// An empty object {} means "everything is valid".

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Name is required'
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'

  if (!email.trim()) errors.email = 'Email is required'
  else if (!emailRegex.test(email.trim())) errors.email = 'Enter a valid email address'

  if (!password) errors.password = 'Password is required'
  else if (password.length < 8) errors.password = 'Password must be at least 8 characters'
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = 'Use at least one letter and one number'

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'

  return errors
}

export function validateLogin({ email, password }) {
  const errors = {}

  if (!email.trim()) errors.email = 'Email is required'
  else if (!emailRegex.test(email.trim())) errors.email = 'Enter a valid email address'

  if (!password) errors.password = 'Password is required'

  return errors
}

// Allowed values for the quiz form. The backend will use the same lists later.
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']
export const QUESTION_COUNTS = [5, 10, 15, 20]
export const MAX_INSTRUCTIONS_LENGTH = 500

export function validateQuizForm({ topic, difficulty, questionCount, instructions }) {
  const errors = {}

  if (!topic.trim()) errors.topic = 'Please enter a topic or subject'
  else if (topic.trim().length < 2) errors.topic = 'Topic must be at least 2 characters'
  else if (topic.trim().length > 100) errors.topic = 'Topic must be 100 characters or fewer'

  if (!DIFFICULTIES.includes(difficulty)) errors.difficulty = 'Choose a difficulty'

  if (!QUESTION_COUNTS.includes(questionCount))
    errors.questionCount = 'Choose 5, 10, 15 or 20 questions'

  if (instructions.length > MAX_INSTRUCTIONS_LENGTH)
    errors.instructions = `Instructions must be ${MAX_INSTRUCTIONS_LENGTH} characters or fewer`

  return errors
}