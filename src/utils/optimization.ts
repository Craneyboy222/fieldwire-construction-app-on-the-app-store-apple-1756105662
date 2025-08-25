import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryDatabase = async (query: string, params: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(query, params);
    return res.rows;
  } finally {
    client.release();
  }
};

export const optimizeQueries = () => {
  // Add indexes to frequently queried columns
  return [
    'CREATE INDEX idx_users_email ON users(email);',
    'CREATE INDEX idx_projects_user_id ON projects(user_id);',
    // Add more indexes as necessary
  ];
};