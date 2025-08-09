import { Request, Response, NextFunction } from 'express';
import { cache } from '../services/cache';

export const cacheMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const key = `cache:${req.originalUrl}`;
  cache.get(key).then(cachedResponse => {
    if (cachedResponse) {
      return res.send(JSON.parse(cachedResponse));
    }
    res.sendResponse = res.send;
    res.send = (body: any) => {
      cache.set(key, JSON.stringify(body), 60); // Cache for 1 minute
      res.sendResponse(body);
    };
    next();
  });
};

export const performanceLoggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();

  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Request to ${req.path} took ${elapsedTimeInMs}ms`);
  });

  next();
};
