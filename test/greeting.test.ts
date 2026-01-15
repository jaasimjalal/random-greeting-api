import request from 'supertest';
import app from '../src/app';
import { greetingService } from '../src/services/greeting';

describe('Greeting API', () => {
  describe('GET /api/greeting', () => {
    it('should return a random greeting', async () => {
      const response = await request(app)
        .get('/api/greeting')
        .expect(200);

      expect(response.body).toHaveProperty('greeting');
      expect(response.body).toHaveProperty('timestamp');
      expect(typeof response.body.greeting).toBe('string');
    });

    it('should return proper headers', async () => {
      const response = await request(app)
        .get('/api/greeting')
        .expect('Content-Type', /json/);
    });
  });

  describe('GET /api/greeting/all', () => {
    it('should return all greetings', async () => {
      const response = await request(app)
        .get('/api/greeting/all')
        .expect(200);

      expect(response.body).toHaveProperty('greetings');
      expect(response.body).toHaveProperty('count');
      expect(Array.isArray(response.body.greetings)).toBe(true);
      expect(response.body.count).toBeGreaterThan(0);
    });
  });

  describe('POST /api/greeting', () => {
    it('should add a new greeting', async () => {
      const newGreeting = 'Hello Test!';
      
      // Clear any existing
      greetingService.addGreeting(newGreeting);

      const response = await request(app)
        .post('/api/greeting')
        .send({ greeting: newGreeting })
        .expect(201);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('greeting');
      expect(response.body.greeting).toBe(newGreeting);
    });

    it('should return 400 for invalid greeting', async () => {
      const response = await request(app)
        .post('/api/greeting')
        .send({ greeting: '' })
        .expect(400);

      expect(response.body.error.message).toBe('Greeting text is required');
    });

    it('should return 400 for missing body', async () => {
      const response = await request(app)
        .post('/api/greeting')
        .expect(400);

      expect(response.body.error.message).toBe('Greeting text is required');
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('environment');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body.status).toBe('healthy');
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect(404);

      expect(response.body.error.message).toBe('Resource not found');
    });
  });
});
