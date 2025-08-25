import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    try {
      const { rows } = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return rows[0] || null;
    } catch (error) {
      console.error(`Error finding ${this.tableName} by ID:`, error);
      throw new Error('Database error');
    }
  }

  async findAll(): Promise<T[]> {
    try {
      const { rows } = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return rows;
    } catch (error) {
      console.error(`Error finding all ${this.tableName}:`, error);
      throw new Error('Database error');
    }
  }

  async create(entity: T): Promise<void> {
    // Implement create entity logic
  }

  async update(id: number, entity: T): Promise<void> {
    // Implement update entity logic
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting ${this.tableName} by ID:`, error);
      throw new Error('Database error');
    }
  }
}