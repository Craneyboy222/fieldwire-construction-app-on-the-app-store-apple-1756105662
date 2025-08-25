import { Request, Response, NextFunction } from 'express';
import { getUserRoles } from '../services/auth';

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRoles = getUserRoles(req.user.id);
    if (!roles.some(role => userRoles.includes(role))) {
      return res.status(403).json({ message: 'Forbidden: Access is denied' });
    }
    next();
  };
};