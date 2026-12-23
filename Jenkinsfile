
pipeline {
    agent any
     
    triggers {
        pollSCM('H/2 * * * *') // Check GitHub every two minutes
        // githubPush() // Alternative: use after configuring a webhook
    }
    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
        skipDefaultCheckout(true)
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['regression', 'chrome', 'firefox', 'api'],
            description: 'Select the Playwright test suite'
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

        stage('Clean Previous Test Results') {
            steps {
                echo 'Cleaning previous execution results'

                bat '''
                    if exist allure-results rmdir /s /q allure-results
                    if exist allure-report rmdir /s /q allure-report
                    if exist test-results rmdir /s /q test-results
                    if exist playwright-report rmdir /s /q playwright-report
                '''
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
                echo 'Installing Playwright browsers'
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                script {

                    echo "Selected test suite: ${params.TEST_SUITE}"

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

                        catchError(
                            buildResult: 'FAILURE',
                            stageResult: 'FAILURE'
                        ) {

                            if (params.TEST_SUITE == 'regression') {

                                bat 'npx playwright test'

                            } else if (params.TEST_SUITE == 'chrome') {

                                bat 'npx playwright test --project="UI Tests"'

                            } else if (params.TEST_SUITE == 'firefox') {

                                bat 'npx playwright test --project=firefox'

                            }  else if (params.TEST_SUITE == 'api') {

                                bat 'npx playwright test --project="API Tests"'

                            } else {

                                error "Invalid test suite: ${params.TEST_SUITE}"
                            }
                        }
                    }
                }
            }
        }
    }

    post {

        always {

            echo 'Processing Playwright test results'
            archiveArtifacts(
                artifacts: 'test-results/**, allure-results/**, playwright-report/**',
                allowEmptyArchive: true,
                fingerprint: true
            )

            script {
                if (fileExists('allure-results')) {

                    echo 'Generating Allure report'

                    allure(
                        includeProperties: false,
                        results: [[path: 'allure-results']]
                    )

                    echo 'Allure report generated successfully'

                } else {

                    echo 'Allure results directory not found'
                }
            }
        }

        success {
            echo 'Playwright Pipeline completed successfully!'
        }

        failure {
            echo 'Playwright Pipeline failed. Check Console Output and Allure Report.'
        }

        unstable {
            echo 'Playwright Pipeline completed with unstable results.'
        }

        cleanup {
            echo 'Pipeline execution finished.'
        }
    }
}
