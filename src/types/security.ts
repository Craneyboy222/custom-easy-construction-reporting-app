export interface AuditEvent {
  userId: number;
  action: string;
  timestamp: Date;
  details: string;
}