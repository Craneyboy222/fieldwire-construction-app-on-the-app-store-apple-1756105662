import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT } from '../middleware/authenticate';
import { authorizeRoles } from '../middleware/authorize';
import { User, Role } from '../models';
import { logger } from '../utils/logger';

const router = express.Router();

// Validation middleware
const validate = (schemas: any[]) => [
  ...schemas,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      logger.error('Validation error', { errors: errors.array() });
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

// GET /users/:id
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles(['admin', 'manager']),
  validate([param('id').isUUID()]),
  async (req: Request, res: Response) => {
    try {
      const user = await User.findByPk(req.params.id, {
        include: [Role],
      });
      if (!user) {
        logger.warn(`User not found: ${req.params.id}`);
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      logger.error('Error fetching user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// POST /users
router.post(
  '/',
  authenticateJWT,
  authorizeRoles(['admin']),
  validate([
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
    body('name').isString().notEmpty(),
    body('roleId').isUUID(),
  ]),
  async (req: Request, res: Response) => {
    try {
      const { email, password, name, roleId } = req.body;
      const userExists = await User.findOne({ where: { email } });
      if (userExists) {
        logger.warn('User already exists', { email });
        return res.status(400).json({ message: 'User already exists' });
      }
      const user = await User.create({ email, password, name, roleId });
      res.status(201).json(user);
    } catch (error) {
      logger.error('Error creating user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /users/:id
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles(['admin', 'manager']),
  validate([
    param('id').isUUID(),
    body('email').optional().isEmail(),
    body('name').optional().isString().notEmpty(),
    body('roleId').optional().isUUID(),
  ]),
  async (req: Request, res: Response) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        logger.warn(`User not found: ${req.params.id}`);
        return res.status(404).json({ message: 'User not found' });
      }
      await user.update(req.body);
      res.json(user);
    } catch (error) {
      logger.error('Error updating user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// DELETE /users/:id
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles(['admin']),
  validate([param('id').isUUID()]),
  async (req: Request, res: Response) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        logger.warn(`User not found: ${req.params.id}`);
        return res.status(404).json({ message: 'User not found' });
      }
      await user.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
