pipeline {
    agent any

    tools {
        nodejs 'node-22'   // must match the name set in Manage Jenkins -> Tools -> NodeJS
    }

    options {
        timeout(time: 10, unit: 'MINUTES')
        timestamps()
    }

    triggers {
        pollSCM('H/5 * * * *')   // check GitHub for new commits every ~5 minutes
        cron('H 3 * * *')        // nightly run (uses the Jenkins server's time zone)
    }

    environment {
        CI = 'true'
        TEST_ENV = 'demo'
    }

    stages {
        stage('Install') {
            steps {
                sh 'node -v && npm -v'
                sh 'npm ci'
            }
        }

        stage('API tests') {
            steps {
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'results/junit.xml'
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
        }
    }
}
