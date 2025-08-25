import { Request, Response, NextFunction } from 'express';
import { Project, Task, Blueprint, Photo, File, Report, Issue, RFI, Submittal, Schedule, Notification } from '../models';
import { validateProject, validateTask } from '../validators';
import { authorizeUser, authenticateUser } from '../middleware/auth';
import { logger } from '../utils/logger';
import { ApiError } from '../utils/errors';
import { createNotification } from './notificationService';

class ProductService {
  async createProject(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'create_project');

      const { error } = validateProject(req.body);
      if (error) throw new ApiError(400, error.details[0].message);

      const project = await Project.create(req.body);
      await createNotification(req.user.id, `Project ${project.name} created successfully`);

      res.status(201).json({ project });
    } catch (err) {
      logger.error(`Failed to create project: ${err}`);
      next(err);
    }
  }

  async getProject(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'view_project');

      const project = await Project.findByPk(req.params.id);
      if (!project) throw new ApiError(404, 'Project not found');

      res.json({ project });
    } catch (err) {
      logger.error(`Failed to retrieve project: ${err}`);
      next(err);
    }
  }

  async updateProject(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'update_project');

      const { error } = validateProject(req.body);
      if (error) throw new ApiError(400, error.details[0].message);

      const project = await Project.findByPk(req.params.id);
      if (!project) throw new ApiError(404, 'Project not found');

      await project.update(req.body);
      await createNotification(req.user.id, `Project ${project.name} updated successfully`);

      res.json({ project });
    } catch (err) {
      logger.error(`Failed to update project: ${err}`);
      next(err);
    }
  }

  async deleteProject(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'delete_project');

      const project = await Project.findByPk(req.params.id);
      if (!project) throw new ApiError(404, 'Project not found');

      await project.destroy();
      await createNotification(req.user.id, `Project ${project.name} deleted successfully`);

      res.status(204).send();
    } catch (err) {
      logger.error(`Failed to delete project: ${err}`);
      next(err);
    }
  }

  // Implement other service methods such as task management, blueprint management, etc.

}

export default new ProductService();