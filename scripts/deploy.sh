#!/bin/bash

# Deployment script

# Build the Docker image
docker build -t construction-reporting-app .

# Push to Docker registry (assuming Docker Hub)
docker tag construction-reporting-app:latest yourdockerhubusername/construction-reporting-app:latest
docker push yourdockerhubusername/construction-reporting-app:latest

# Apply Kubernetes configurations
kubectl apply -f k8s/

# Notify completion
echo "Deployment complete."
