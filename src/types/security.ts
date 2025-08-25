export interface AuditLog {
  userId: string;
  method: string;
  path: string;
  ipAddress: string;
  timestamp: Date;
}