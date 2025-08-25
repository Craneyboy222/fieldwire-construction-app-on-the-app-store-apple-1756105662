import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const { rows } = await this.pool.query('SELECT * FROM users WHERE email = $1', [email]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw new Error('Database error');
    }
  }
}