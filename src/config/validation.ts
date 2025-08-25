import { body, param, query } from 'express-validator';

export const projectValidation = [
  body('name').isString().withMessage('Project name must be a string.'),
  body('description').isString().optional(),
  body('startDate').isISO8601().withMessage('Invalid start date.').optional(),
];

export const userValidation = [
  body('email').isEmail().withMessage('Invalid email address.'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.'),
];