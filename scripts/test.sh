#!/bin/bash

# Test script

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Lint the code
npm run lint

# Notify completion
echo "Tests complete."
