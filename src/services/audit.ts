import { Request } from 'express';
import { saveAuditLog } from '../database/auditLogs';

export const auditLog = async (req: Request) => {
  const logEntry = {
    userId: req.user?.id || 'anonymous',
    method: req.method,
    path: req.path,
    ipAddress: req.ip,
    timestamp: new Date()
  };
  await saveAuditLog(logEntry);
};