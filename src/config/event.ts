/* Event configuration */
export const EVENT_CONFIG = {
  eventTypes: ['user_signup', 'project_created', 'report_submitted', 'task_completed'],
  logLevel: 'info', // Options: 'debug', 'info', 'warn', 'error'
  eventRetentionPeriod: 90, // Days to retain event logs
  alertThresholds: {
    errorRate: 0.05, // Alert if error rate exceeds 5%
    responseTime: 2000 // Alert if response time exceeds 2000ms
  }
};