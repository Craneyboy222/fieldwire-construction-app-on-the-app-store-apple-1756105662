export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
  encryptionKey: process.env.ENCRYPTION_KEY || 'defaultEncryptionKey',
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    maxRequests: 100
  },
  cors: {
    origin: process.env.CORS_ORIGIN || '*'
  }
};