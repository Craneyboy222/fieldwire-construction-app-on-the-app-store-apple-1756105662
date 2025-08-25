import { Pool } from 'pg';
import { Project } from '../models/Project';
import { BaseRepository } from './BaseRepository';

export class ProjectRepository extends BaseRepository<Project> {
  constructor(pool: Pool) {
    super(pool, 'projects');
  }

  async findProjectsByUserId(userId: number): Promise<Project[]> {
    try {
      const { rows } = await this.pool.query('SELECT * FROM projects WHERE user_id = $1', [userId]);
      return rows;
    } catch (error) {
      console.error('Error finding projects by user ID:', error);
      throw new Error('Database error');
    }
  }
}