import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';
import { auditLog } from '../services/audit';

export const securityMiddlewares = [
  helmet(),
  (req: Request, res: Response, next: NextFunction) => {
    auditLog(req);
    next();
  }
];