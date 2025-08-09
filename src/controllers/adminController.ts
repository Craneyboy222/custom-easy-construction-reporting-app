import { Request, Response } from 'express';
import logger from '../utils/logger';

export const getAdminDashboard = async (req: Request, res: Response): Promise<Response> => {
  try {
    // Simulate fetching data for admin dashboard
    const dashboardData = { users: 100, projects: 50 };
    return res.status(200).json(dashboardData);
  } catch (error) {
    logger.error('Error retrieving admin dashboard data:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};