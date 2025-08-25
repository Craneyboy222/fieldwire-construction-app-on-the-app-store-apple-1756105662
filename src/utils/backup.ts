import { exec } from 'child_process';
import { logError } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c -b -v -f ${backupPath} ${process.env.DB_NAME}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Error during database backup', error);
      return;
    }
    console.log('Database backup completed', stdout);
  });
};

export const restoreDatabase = (backupPath: string) => {
  const command = `pg_restore -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -d ${process.env.DB_NAME} -v ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Error during database restore', error);
      return;
    }
    console.log('Database restore completed', stdout);
  });
};