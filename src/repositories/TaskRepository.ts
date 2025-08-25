import { Pool } from 'pg';
import { Task } from '../models/Task';
import { BaseRepository } from './BaseRepository';

export class TaskRepository extends BaseRepository<Task> {
  constructor(pool: Pool) {
    super(pool, 'tasks');
  }

  async findTasksByProjectId(projectId: number): Promise<Task[]> {
    try {
      const { rows } = await this.pool.query('SELECT * FROM tasks WHERE project_id = $1', [projectId]);
      return rows;
    } catch (error) {
      console.error('Error finding tasks by project ID:', error);
      throw new Error('Database error');
    }
  }
}