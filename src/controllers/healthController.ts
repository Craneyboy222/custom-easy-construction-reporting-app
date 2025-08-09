import { Request, Response } from 'express';

export const getHealthStatus = (req: Request, res: Response): Response => {
  return res.status(200).json({ status: 'Healthy' });
};