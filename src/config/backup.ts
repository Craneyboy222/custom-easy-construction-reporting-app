/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Days to retain backups
  storageLocation: 's3://myapp-backups', // S3 bucket for backups
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@enterpriseapp.com' // Email for backup notifications
};