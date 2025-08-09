#!/bin/bash

# Setup script for initializing development environment

# Install Node.js dependencies
npm install

# Setup PostgreSQL database
psql -c "CREATE DATABASE construction_reporting;"

# Run migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Prepare .env file
cp .env.example .env

# Generate JWT secret
JWT_SECRET=$(openssl rand -base64 32)
echo "JWT_SECRET=$JWT_SECRET" >> .env

# Install AWS CLI for S3 interactions if not installed
if ! command -v aws &> /dev/null
then
    echo "AWS CLI could not be found. Installing..."
    pip install awscli --upgrade --user
fi

# Notify completion
echo "Setup complete."
