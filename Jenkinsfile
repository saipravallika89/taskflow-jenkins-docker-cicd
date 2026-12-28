
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building Docker image...'
                bat 'docker build -t taskflow-app .'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Docker image...'
                bat 'docker image inspect taskflow-app'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                bat '''
                docker rm -f taskflow-container 2>NUL
                docker run -d --name taskflow-container -p 8081:80 taskflow-app
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }
        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}

   
