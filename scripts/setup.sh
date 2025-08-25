#!/bin/bash

# Setup script for the enterprise application

# Variables
NODE_VERSION="14.x"
POSTGRES_VERSION="13"

# Update and install required packages
sudo apt-get update -y
sudo apt-get install -y curl gnupg build-essential

# Install Node.js
curl -sL https://deb.nodesource.com/setup_$NODE_VERSION | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
docker pull postgres:$POSTGRES_VERSION

echo "Setup completed. Please configure your environment variables as needed."
