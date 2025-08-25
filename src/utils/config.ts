import dotenv from 'dotenv';

dotenv.config();

export const config = {
  apiBaseUrl: process.env.API_BASE_URL,
  environment: process.env.NODE_ENV || 'development'
};