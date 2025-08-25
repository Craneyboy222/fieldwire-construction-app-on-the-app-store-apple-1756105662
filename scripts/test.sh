#!/bin/bash

# Test script for the enterprise application

# Run backend tests
npm run test:backend

# Run frontend tests
cd frontend && npm run test && cd ..

# Run integration tests
npm run test:integration

echo "All tests completed."
