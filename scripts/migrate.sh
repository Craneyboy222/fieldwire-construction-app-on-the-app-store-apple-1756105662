#!/bin/bash

# Database migration script for the enterprise application

# Variables
DB_USER="your_db_user"
DB_NAME="your_db_name"

# Run migrations
npx sequelize-cli db:migrate --url "postgres://$DB_USER@localhost/$DB_NAME"

echo "Database migrations completed."
