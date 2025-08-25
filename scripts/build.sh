#!/bin/bash

# Build script for the enterprise application

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Build backend
npm install
npm run build

echo "Build completed."
