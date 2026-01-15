import request from 'supertest';
import app from '../src/app';

describe('Health Check', () => {
  it('should return 200 on /health', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body.status).toBe('healthy');
  });

  it('should return OK on /healthz', async () => {
    const response = await request(app)
      .get('/healthz')
      .expect(200);
  });
});
