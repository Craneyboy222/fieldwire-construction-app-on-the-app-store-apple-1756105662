import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async logAction(action: string, userId: number, details: string): Promise<void> {
    try {
      await this.pool.query('INSERT INTO audit_logs (action, user_id, details) VALUES ($1, $2, $3)', [action, userId, details]);
    } catch (error) {
      console.error('Error logging action:', error);
      throw new Error('Database error');
    }
  }
}