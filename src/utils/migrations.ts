import { query } from './database';
import { logError } from './logger';

export const runMigration = async (migrationSql: string) => {
  try {
    await query(migrationSql);
    console.log('Migration executed successfully');
  } catch (err) {
    logError('Error executing migration', err);
    throw err;
  }
};

export const rollbackMigration = async (rollbackSql: string) => {
  try {
    await query(rollbackSql);
    console.log('Rollback executed successfully');
  } catch (err) {
    logError('Error executing rollback', err);
    throw err;
  }
};