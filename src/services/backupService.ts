import { scheduleJob } from 'node-schedule';
import { exec } from 'child_process';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  scheduleBackup() {
    scheduleJob('0 0 * * *', () => {
      this.backupDatabase();
    });
  }

  backupDatabase() {
    exec('pg_dump -U postgres -d mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error(`Error during backup: ${error.message}`);
        return;
      }
      console.log(`Database backup completed: ${stdout}`);
    });
  }
}