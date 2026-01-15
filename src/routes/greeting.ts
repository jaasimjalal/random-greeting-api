import { Router, Request, Response } from 'express';
import { greetingService } from '../services/greeting';
import { logger } from '../utils/logger';

const router = Router();

/**
 * GET /api/greeting
 * @summary Get a random greeting
 * @tags Greeting
 * @return {object} 200 - Random greeting response
 * @example response - { "greeting": "Hello, World!", "timestamp": "2024-01-01T00:00:00.000Z" }
 */
router.get('/', (req: Request, res: Response): void => {
  try {
    const greeting = greetingService.getRandomGreeting();
    
    logger.info('Generated random greeting', {
      ip: req.ip,
      userAgents: req.headers['user-agent'],
    });

    res.status(200).json({
      greeting,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Failed to generate greeting', {
      error: (error as Error).message,
    });
    res.status(500).json({
      error: {
        message: 'Failed to generate greeting',
        statusCode: 500,
      },
    });
  }
});

/**
 * GET /api/greeting/all
 * @summary Get all available greetings
 * @tags Greeting
 * @return {object} 200 - List of all greetings
 */
router.get('/all', (req: Request, res: Response): void => {
  try {
    const greetings = greetingService.getAllGreetings();
    
    logger.info('Fetched all greetings', {
      count: greetings.length,
    });

    res.status(200).json({
      greetings,
      count: greetings.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Failed to fetch greetings', {
      error: (error as Error).message,
    });
    res.status(500).json({
      error: {
        message: 'Failed to fetch greetings',
        statusCode: 500,
      },
    });
  }
});

/**
 * POST /api/greeting
 * @summary Add a new greeting
 * @tags Greeting
 * @param {string} greeting.body.required - Greeting text
 * @return {object} 201 - Greeting added successfully
 */
router.post('/', (req: Request, res: Response): void => {
  try {
    const { greeting } = req.body;

    if (!greeting || typeof greeting !== 'string') {
      res.status(400).json({
        error: {
          message: 'Greeting text is required',
          statusCode: 400,
        },
      });
      return;
    }

    const added = greetingService.addGreeting(greeting);

    if (!added) {
      res.status(400).json({
        error: {
          message: 'Invalid greeting text or already exists',
          statusCode: 400,
        },
      });
      return;
    }

    logger.info('Added new greeting', {
      greeting,
    });

    res.status(201).json({
      message: 'Greeting added successfully',
      greeting,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Failed to add greeting', {
      error: (error as Error).message,
    });
    res.status(500).json({
      error: {
        message: 'Failed to add greeting',
        statusCode: 500,
      },
    });
  }
});

export default router;
