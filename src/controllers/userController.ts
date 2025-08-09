import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { createUser, getAllUsers } from '../services/userService';
import logger from '../utils/logger';

export const getUsers = async (req: Request, res: Response): Promise<Response> => {
  try {
    const users = await getAllUsers();
    return res.status(200).json(users);
  } catch (error) {
    logger.error('Error retrieving users:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createUserController = async (req: Request, res: Response): Promise<Response> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = await createUser(req.body);
    return res.status(201).json(user);
  } catch (error) {
    logger.error('Error creating user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};