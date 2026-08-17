pipeline {
  agent any

  environment {
    AWS_ACCESS_KEY_ID = credentials('aws-access-key-id')
        AWS_SECRET_ACCESS_KEY = credentials('aws_secret_access_key')
       AWS_DEFAULT_REGION = 'us-east-1'
       AWS_S3_BUCKET_NAME = 'dialaxy-s3-microfrontend'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm install'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Deploy Container') {
      steps {
        sh '''
          aws s3 sync dist s3://$AWS_S3_BUCKET_NAME/container/latest --delete
        '''
      }
    }
  }
}