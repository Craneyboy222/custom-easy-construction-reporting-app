import { check, validationResult } from 'express-validator';

export const validateUserCreation = [
  check('name').isString().notEmpty(),
  check('email').isEmail(),
  check('password').isLength({ min: 6 })
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};