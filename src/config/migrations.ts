import { Client } from 'pg';
import { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } from './env';

const client = new Client({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
});

export const runMigrations = async () => {
  await client.connect();
  try {
    // Run migration scripts
  } finally {
    await client.end();
  }
};