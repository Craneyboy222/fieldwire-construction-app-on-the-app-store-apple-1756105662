#!/bin/bash

# Database seeding script for the enterprise application

# Variables
DB_USER="your_db_user"
DB_NAME="your_db_name"

# Seed database
npx sequelize-cli db:seed:all --url "postgres://$DB_USER@localhost/$DB_NAME"

echo "Database seeding completed."
