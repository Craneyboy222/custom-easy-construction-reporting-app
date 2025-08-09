import { AuditEvent } from '../types/security';

export const logAuditEvent = (event: AuditEvent): void => {
  // Implement logging to file or external system
  console.log(`Audit Event: ${JSON.stringify(event)}`);
};