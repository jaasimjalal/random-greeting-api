pipeline {
    agent any
    
    environment {
        IMAGE_NAME = "random-greeting-api"
        CONTAINER_NAME = "random-greeting-api-container"
        PORT = "3000"
    }
    
    stages {
        stage('Clean') {
            steps {
                script {
                    echo "Cleaning up previous builds..."
                    sh "docker rm -f \${CONTAINER_NAME} || true"
                    sh "docker rmi \${IMAGE_NAME} || true"
                }
            }
        }
        
        stage('Build') {
            steps {
                script {
                    echo "Building Docker image..."
                    sh "docker build -t \${IMAGE_NAME}:latest ."
                    echo "Docker image built successfully"
                }
            }
        }
        
        stage('Run') {
            steps {
                script {
                    echo "Starting container..."
                    sh "docker run -d -p \${PORT}:\${PORT} --name \${CONTAINER_NAME} \${IMAGE_NAME}:latest"
                    echo "Container started"
                }
            }
        }
        
        stage('Health Check') {
            steps {
                script {
                    echo "Waiting for container to be ready..."
                    sh "sleep 3"
                    echo "Performing health check..."
                    sh "curl -f http://localhost:\${PORT}/health || (echo 'Health check failed'; exit 1)"
                    echo "Health check passed"
                }
            }
        }
    }
    
    post {
        success {
            echo "Pipeline completed successfully"
            echo "Service running on http://localhost:\${PORT}"
            echo "API endpoint: http://localhost:\${PORT}/api/greeting"
            echo "Health endpoint: http://localhost:\${PORT}/health"
        }
        failure {
            echo "Pipeline failed"
            sh "docker rm -f \${CONTAINER_NAME} || true"
        }
        cleanup {
            echo "Cleaning up..."
            sh "docker rm -f \${CONTAINER_NAME} || true"
        }
    }
}
