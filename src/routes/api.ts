import express from 'express';
import userRoutes from './users';
import projectRoutes from './projects';
import reportRoutes from './reports';
import taskRoutes from './tasks';
import mediaRoutes from './media';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/projects', projectRoutes);
router.use('/reports', reportRoutes);
router.use('/tasks', taskRoutes);
router.use('/media', mediaRoutes);

export default router;