import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { Report } from '../entities/Report';
import { Logger } from '../utils/logger';

export class AnalyticsService {
  async getProjectAnalytics(req: Request, res: Response, next: NextFunction) {
    try {
      const { projectId } = req.params;
      const reportRepository = getRepository(Report);
      const reports = await reportRepository.find({ where: { project_id: projectId } });

      // Example analytics: count of reports
      const reportCount = reports.length;

      res.json({ reportCount });
    } catch (error) {
      Logger.error('Error retrieving project analytics', error);
      next(error);
    }
  }
}