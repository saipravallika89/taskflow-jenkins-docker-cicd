pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building Docker image'
                sh 'docker build -t myapp .'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Docker image'
                sh 'docker image inspect myapp'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application'
                sh '''
                docker rm -f myapp-container || true
                docker run -d --name myapp-container -P myapp
                '''
            }
        }
    }
}
