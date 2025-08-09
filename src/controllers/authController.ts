import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { authenticateUser } from '../services/authService';
import logger from '../utils/logger';

export const login = async (req: Request, res: Response): Promise<Response> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const token = await authenticateUser(req.body);
    return res.status(200).json({ token });
  } catch (error) {
    logger.error('Error logging in user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};