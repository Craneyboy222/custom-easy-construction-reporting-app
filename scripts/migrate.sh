#!/bin/bash

# Database migration script

# Run database migrations
npx sequelize-cli db:migrate

# Notify completion
echo "Database migration complete."
