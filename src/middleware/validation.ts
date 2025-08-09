import { Request, Response, NextFunction } from 'express';

const validation = (type: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Add validation logic based on type
    next();
  };
};

export { validation };