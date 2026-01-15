import { config } from '../src/config';

describe('Config', () => {
  it('should load config from environment', () => {
    expect(config.port).toBeDefined();
    expect(config.nodeEnv).toBeDefined();
    expect(config.apiPrefix).toBe('/api');
  });
});
