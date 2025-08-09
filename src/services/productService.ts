import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import logger from '../utils/logger';

// Database connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Verify JWT token middleware
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Authorization middleware
const authorizeRoles = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.sendStatus(403);
    }
    next();
  };
};

// Request validation
const validate = (validations: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map((validation: any) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  };
};

// Product Service
export const createProject = [
  authenticateToken,
  authorizeRoles(['admin', 'manager']),
  validate([
    body('name').notEmpty().withMessage('Project name is required'),
    body('description').isString(),
    body('start_date').isISO8601().toDate(),
    body('end_date').isISO8601().toDate(),
  ]),
  async (req: Request, res: Response) => {
    const { name, description, start_date, end_date } = req.body;
    const userId = req.user.id;

    try {
      const result = await pool.query(
        'INSERT INTO Projects (name, description, start_date, end_date, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, description, start_date, end_date, userId]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      logger.error('Error creating project:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
];

export const getProjects = [
  authenticateToken,
  authorizeRoles(['admin', 'manager', 'user']),
  async (req: Request, res: Response) => {
    try {
      const result = await pool.query('SELECT * FROM Projects WHERE user_id = $1', [req.user.id]);
      res.json(result.rows);
    } catch (error) {
      logger.error('Error retrieving projects:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
];

// More services can be implemented similarly for reports, tasks, media, etc.

export default {
  createProject,
  getProjects,
};