import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

export const query = async (text: string, params?: any[]) => {
  try {
    const start = Date.now();
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logError('Error executing query', err);
    throw err;
  }
};

export const getClient = async () => {
  try {
    const client = await pool.connect();
    return client;
  } catch (err) {
    logError('Error getting client', err);
    throw err;
  }
};

export const closePool = async () => {
  try {
    await pool.end();
    console.log('Database pool closed');
  } catch (err) {
    logError('Error closing pool', err);
  }
};