#!/bin/bash

# Deployment script for the enterprise application

# Variables
AWS_BUCKET="your-s3-bucket"
AWS_REGION="us-west-2"
EC2_INSTANCE="your-ec2-instance"

# Build the application
./scripts/build.sh

# Deploy backend
scp -r dist/ ubuntu@$EC2_INSTANCE:/var/www/your-app

# Deploy frontend
aws s3 sync ./frontend/build s3://$AWS_BUCKET --region $AWS_REGION

# Restart services
ssh ubuntu@$EC2_INSTANCE 'sudo systemctl restart your-app'

# Invalidate CloudFront cache (if applicable)
echo "Deployment completed."
