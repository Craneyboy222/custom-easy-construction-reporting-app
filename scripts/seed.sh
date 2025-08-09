#!/bin/bash

# Database seeding script

# Run database seeds
npx sequelize-cli db:seed:all

# Notify completion
echo "Database seeding complete."
