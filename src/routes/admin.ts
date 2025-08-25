import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin } from '../middleware/auth';
import { errorHandler } from '../middleware/errorHandler';
import { AdminController } from '../controllers/AdminController';

const router = express.Router();
const adminController = new AdminController();

// Middleware for authentication and authorization
router.use(authenticateAdmin);

// Generic validation error handler
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin route to manage users
router.get('/users', adminController.getUsers);
router.post(
  '/users',
  [body('email').isEmail(), body('role').isString()],
  validate,
  adminController.createUser
);
router.put(
  '/users/:id',
  [param('id').isUUID(), body('role').isString()],
  validate,
  adminController.updateUser
);
router.delete(
  '/users/:id',
  [param('id').isUUID()],
  validate,
  adminController.deleteUser
);

// Admin route to manage projects
router.get('/projects', adminController.getProjects);
router.post(
  '/projects',
  [body('name').isString(), body('description').isString()],
  validate,
  adminController.createProject
);
router.put(
  '/projects/:id',
  [param('id').isUUID(), body('name').isString()],
  validate,
  adminController.updateProject
);
router.delete(
  '/projects/:id',
  [param('id').isUUID()],
  validate,
  adminController.deleteProject
);

// Admin route to manage roles
router.get('/roles', adminController.getRoles);
router.post(
  '/roles',
  [body('name').isString()],
  validate,
  adminController.createRole
);
router.put(
  '/roles/:id',
  [param('id').isUUID(), body('name').isString()],
  validate,
  adminController.updateRole
);
router.delete(
  '/roles/:id',
  [param('id').isUUID()],
  validate,
  adminController.deleteRole
);

// Error handling middleware
router.use(errorHandler);

export default router;
