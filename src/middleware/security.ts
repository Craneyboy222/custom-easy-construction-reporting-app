import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';

export const securityHeaders = (app) => {
  app.use(helmet());
};