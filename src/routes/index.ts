import { Router } from 'express';
import greetingRoutes from './greeting';
import healthRoutes from './health';
import { notFoundHandler } from '../middleware/errorHandler';

const router = Router();

// Health check route (no prefix)
router.use('/health', healthRoutes);

// Greeting routes (with API prefix)
router.use('/api/greeting', greetingRoutes);

// 404 handler for unmatched routes
router.use(notFoundHandler);

export default router;
