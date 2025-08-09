import { CronJob } from 'cron';
import { exec } from 'child_process';
import { Logger } from '../utils/logger';

export class BackupService {
  constructor() {
    const job = new CronJob('0 0 * * *', () => {
      this.runBackup();
    });
    job.start();
  }

  runBackup() {
    const backupCommand = 'pg_dump -U postgres -d mydatabase > backup.sql';

    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        Logger.error('Backup failed', error);
        return;
      }
      Logger.info('Backup completed successfully');
    });
  }
}