# Random Greeting API

A simple RESTful API that generates random greetings.

## Architecture Overview

### Technology Stack
- **Language:** TypeScript + Node.js
- **Framework:** Express
- **Build Tool:** TypeScript compiler
- **Container:** Docker (multi-stage build)

### API Design
- RESTful conventions
- JSON-only responses
- Proper HTTP status codes
- Health check endpoint

## API Specification

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/health` | GET | Health check endpoint | `200 OK` |
| `/api/greeting` | GET | Get random greeting | `200 OK` |

### Response Schema

#### Random Greeting
```json
{
  "greeting": "Hello, World!",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
| `NODE_ENV` | `development` | Environment mode |
| `API_PREFIX` | `/api` | API route prefix |
| `CORS_ORIGIN` | `*` | CORS allowed origins |

## Local Development

### Prerequisites
- Node.js 20+
- npm

### Setup

1. Clone the repository:
```bash
git clone https://github.com/jaasimjalal/random-greeting-api.git
cd random-greeting-api
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start development server:
```bash
npm run dev
```

5. Test the API:
```bash
curl http://localhost:3000/api/greeting
```

### Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## Docker

### Build Docker Image
```bash
docker build -t random-greeting-api:latest .
```

### Run Docker Container
```bash
docker run -p 3000:3000 --name random-greeting-api random-greeting-api:latest
```

### Using Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  random-greeting-api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    restart: unless-stopped
```

Run with Docker Compose:
```bash
docker-compose up -d
```

## Jenkins Pipeline

### Local Docker Build and Run

The Jenkins pipeline builds the Docker image and runs the container locally. No external dependencies.

#### Pipeline Steps
1. Build Docker image
2. Run container locally on port 3000
3. Health check verification

#### Manual Pipeline Setup (Alternative)

1. Create Jenkins job manually:
   - Go to Jenkins dashboard
   - Click "New Item"
   - Enter job name (e.g., `random-greeting-api-pipeline`)
   - Select "Pipeline"
   - Add pipeline script from SCM
   - Configure Git repository URL
   - Set branch specifier to `*/develop`

2. Jenkinsfile:
   ```groovy
   pipeline {
     agent any
     stages {
       stage('Build') {
         steps {
           sh 'docker build -t random-greeting-api:latest .'
         }
       }
       stage('Run') {
         steps {
           sh 'docker run -d -p 3000:3000 --name random-greeting-api random-greeting-api:latest'
         }
       }
       stage('Health Check') {
         steps {
           sh 'sleep 3 && curl -f http://localhost:3000/health || exit 1'
         }
       }
     }
   }
   ```

## Example API Requests

### Get Random Greeting

```bash
# Basic request
curl http://localhost:3000/api/greeting

# With JSON output
curl http://localhost:3000/api/greeting | jq
```

### Health Check

```bash
curl http://localhost:3000/health
```

## Security Considerations

- CORS is configurable via environment variable
- Helmet middleware is used for security headers
- All secrets must be provided via environment variables
- No database or external dependencies required
- Container runs as non-root user

## License

MIT