
import { Pool } from 'pg';
import { databaseConfig } from '../config/databaseConfig';

export const pool = new Pool(databaseConfig);

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } catch (err) {
    console.error('Error executing query', err.stack);
    throw err;
  } finally {
    client.release();
  }
};
