import { config } from './config';

// Simple health check script for Docker HEALTHCHECK
const healthCheck = () => {
  fetch(`http://localhost:${config.port}/healthz`, {
    timeout: 3000,
  })
    .then((response) => {
      if (response.ok) {
        process.exit(0);
      } else {
        process.exit(1);
      }
    })
    .catch(() => {
      process.exit(1);
    });
};

healthCheck();
