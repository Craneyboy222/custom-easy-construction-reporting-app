import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Project, Report, Task, Media } from '../models'; // Assume models are already defined

const router = express.Router();

// Middleware for admin authentication
const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Admin route to manage users
router.get('/admin/users', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.post('/admin/users', [
  authenticateAdmin,
  body('name').isString().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password_hash: hashedPassword, role: 'user' });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

// Admin route to manage projects
router.get('/admin/projects', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

// Admin route to manage reports
router.get('/admin/reports', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reports = await Report.findAll();
    res.json(reports);
  } catch (err) {
    next(err);
  }
});

// Admin route to delete a user
router.delete('/admin/users/:id', [
  authenticateAdmin,
  param('id').isInt().withMessage('User ID must be an integer'),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await user.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Use error handling middleware
router.use(errorHandler);

export default router;
