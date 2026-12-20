import { body, param } from 'express-validator'

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']
export const QUESTION_COUNTS = [5, 10, 15, 20]

// Checks that :id in the URL is a positive whole number.
export const idParamRule = [
  param('id').isInt({ min: 1 }).withMessage('Invalid id').toInt(),
]

export const generateQuizRules = [
  body('topic')
    .trim()
    .notEmpty().withMessage('Topic is required')
    .isLength({ min: 2, max: 100 }).withMessage('Topic must be 2 to 100 characters'),
  body('difficulty')
    .isIn(DIFFICULTIES).withMessage('Difficulty must be Beginner, Intermediate or Advanced'),
  body('questionCount')
    .isInt().withMessage('Question count must be a number')
    .toInt()
    .isIn(QUESTION_COUNTS).withMessage('Question count must be 5, 10, 15 or 20'),
  body('instructions')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 500 }).withMessage('Instructions must be 500 characters or fewer'),
]

export const submitQuizRules = [
  body('answers')
    .isArray({ max: 20 }).withMessage('Answers must be a list of at most 20 items'),
  body('answers.*.questionId')
    .isInt({ min: 1 }).withMessage('Each answer needs a valid questionId')
    .toInt(),
  body('answers.*.selectedOption')
    .isInt({ min: 0, max: 3 }).withMessage('selectedOption must be 0, 1, 2 or 3')
    .toInt(),
]