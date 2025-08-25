
import { exec } from 'child_process';

class BackupService {
  async createBackup(): Promise<void> {
    const backupCommand = 'pg_dump -U your_username -d your_database -f backup.sql';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw new Error('Backup failed');
      }
      console.log('Backup successfully created:', stdout);
    });
  }
}

export default new BackupService();
