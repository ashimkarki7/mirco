pipeline {
  agent any

  environment {
    AWS_ACCESS_KEY_ID = credentials('aws-access-key-id')
    AWS_SECRET_ACCESS_KEY = credentials('aws-secret-access-key')
    AWS_DEFAULT_REGION = 'ap-south-1'
    AWS_S3_BUCKET_NAME = 'your-bucket-name'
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

    stage('Deploy Marketing') {
      steps {
        sh '''
          aws s3 sync dist s3://$AWS_S3_BUCKET_NAME/marketing/latest --delete
        '''
      }
    }
  }
}