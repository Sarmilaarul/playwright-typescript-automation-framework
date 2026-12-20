
pipeline {
    agent any

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['regression', 'chrome', 'firefox', 'webkit', 'api'],
            description: 'Select the Playwright test suite to execute'
        )
    }

    environment {
        BASE_URL = 'https://automationexercise.com'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out Playwright automation framework'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                echo 'Installing Chromium, Firefox and WebKit'
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                echo "Executing test suite: ${params.TEST_SUITE}"

                withCredentials([
                    string(
                        credentialsId: 'TEST_USER_EMAIL',
                        variable: 'TEST_USER_EMAIL'
                    ),
                    string(
                        credentialsId: 'TEST_USER_PASSWORD',
                        variable: 'TEST_USER_PASSWORD'
                    )
                ]) {
                    bat '''
                        echo Selected Test Suite: %TEST_SUITE%
                        echo BASE_URL: %BASE_URL%

                        if "%TEST_SUITE%"=="regression" (
                            call npx playwright test
                        ) else if "%TEST_SUITE%"=="chrome" (
                            call npx playwright test --project="UI Tests"
                        ) else if "%TEST_SUITE%"=="firefox" (
                            call npx playwright test --project=firefox
                        ) else if "%TEST_SUITE%"=="webkit" (
                            call npx playwright test --project=webkit
                        ) else if "%TEST_SUITE%"=="api" (
                            call npx playwright test --project="API Tests"
                        ) else (
                            echo Invalid test suite selected
                            exit /b 1
                        )
                    '''
                }
            }
        }
    }

    post {
        always {
            echo 'Publishing test reports and archiving results'

            archiveArtifacts(
                artifacts: 'test-results/**, allure-results/**',
                allowEmptyArchive: true,
                fingerprint: true
            )

            allure(
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']]
            )
        }

        success {
            echo 'Playwright Pipeline completed successfully!'
        }

        failure {
            echo 'Playwright Pipeline failed. Check the test results and Console Output.'
        }

        unstable {
            echo 'Playwright Pipeline completed with unstable results.'
        }

        cleanup {
            echo 'Pipeline execution finished.'
        }
    }
}
