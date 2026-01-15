import { Router, Request, Response } from 'express';
import { config } from '../config';

const router = Router();

/**
 * GET /health
 * @summary Health check endpoint
 * @tags Health
 * @return {object} 200 - Health status
 */
router.get('/', (req: Request, res: Response): void => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    uptime: process.uptime(),
  });
});

export default router;
