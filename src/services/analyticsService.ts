import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../utils/analytics';

export class AnalyticsService {
  logUserActivity(req: Request, res: Response, next: NextFunction) {
    try {
      const activityData = req.body;
      Analytics.trackUserActivity(activityData);
      res.status(200).json({ message: 'Activity logged successfully' });
    } catch (error) {
      next(error);
    }
  }

  getAnalyticsData(req: Request, res: Response, next: NextFunction) {
    try {
      const analyticsData = Analytics.getData();
      res.json(analyticsData);
    } catch (error) {
      next(error);
    }
  }
}