import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -d ${process.env.DB_NAME} -F c -b -v -f ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      Logger.error('Error backing up database', err);
      throw err;
    }
    if (stderr) {
      Logger.warn('Backup process stderr', stderr);
    }
    Logger.info('Database backup completed successfully.');
  });
};
