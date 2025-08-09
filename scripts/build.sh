#!/bin/bash

# Build script for the application

# Build the frontend
cd frontend
npm install
npm run build
cd ..

# Build the backend
cd backend
npm install
npm run build
cd ..

# Notify completion
echo "Build complete."
