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
        stage('Install Playwright Browsers') {
    steps {
        bat 'npx playwright install'
    }
}
    }
}