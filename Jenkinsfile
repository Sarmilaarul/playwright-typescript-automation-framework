pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Starting Playwright CI/CD Pipeline'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }
    }
}