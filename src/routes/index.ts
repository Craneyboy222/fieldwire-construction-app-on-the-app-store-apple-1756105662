import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

// Use API routes
router.use('/api', apiRoutes);

// Use Authentication routes
router.use('/auth', authRoutes);

export default router;