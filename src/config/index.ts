import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export interface Config {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  apiPrefix: string;
  corsOrigin: string;
}

export const config: Config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: (process.env.NODE_ENV as Config['nodeEnv']) || 'development',
  apiPrefix: process.env.API_PREFIX || '/api',
  corsOrigin: process.env.CORS_ORIGIN || '*',
};

// Validation
export const validateConfig = (): void => {
  const required = [] as string[];

  if (config.port < 1024 || config.port > 65535) {
    throw new Error('Port must be between 1024 and 65535');
  }

  if (config.nodeEnv === 'test') {
    console.log('Running in test mode');
  }
};

validateConfig();
