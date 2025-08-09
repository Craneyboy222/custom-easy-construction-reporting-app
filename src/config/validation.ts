import { body, param } from 'express-validator';

export const createUserValidation = [
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 })
];

export const createProjectValidation = [
  body('name').isString().isLength({ min: 1 })
];

export const createReportValidation = [
  param('project_id').isInt(),
  body('content').isString()
];