
import { Pool } from 'pg';
import { databaseConfig } from '../config/databaseConfig';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  getPool(): Pool {
    return this.pool;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();
