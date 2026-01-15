import { config } from '../config';

interface LogEntry {
  level: 'info' | 'error' | 'warn' | 'debug';
  message: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

const log = (entry: LogEntry): void => {
  const { level, message, timestamp, metadata } = entry;
  
  const formattedLog = {
    timestamp,
    level,
    message,
    ...(metadata && { metadata }),
    ...(config.nodeEnv === 'development' && { service: 'random-greeting-api' }),
  };

  if (config.nodeEnv === 'test') {
    return;
  }

  console.log(JSON.stringify(formattedLog));
};

export const logger = {
  info: (message: string, metadata?: Record<string, unknown>) => {
    log({
      level: 'info',
      message,
      metadata,
      timestamp: new Date().toISOString(),
    });
  },

  error: (message: string, metadata?: Record<string, unknown>) => {
    log({
      level: 'error',
      message,
      metadata,
      timestamp: new Date().toISOString(),
    });
  },

  warn: (message: string, metadata?: Record<string, unknown>) => {
    log({
      level: 'warn',
      message,
      metadata,
      timestamp: new Date().toISOString(),
    });
  },

  debug: (message: string, metadata?: Record<string, unknown>) => {
    if (config.nodeEnv === 'development') {
      log({
        level: 'debug',
        message,
        metadata,
        timestamp: new Date().toISOString(),
      });
    }
  },
};
