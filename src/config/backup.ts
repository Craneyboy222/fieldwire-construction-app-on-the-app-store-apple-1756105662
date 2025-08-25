/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Number of days to keep backups
  storageLocation: 's3://enterprise-app-backups',
  encryption: true,
  maxRetryAttempts: 3,
  retryDelay: 3000, // in milliseconds
};