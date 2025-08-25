/* Event configuration */
export const EVENT_CONFIG = {
  logLevel: 'info', // Options: 'info', 'warn', 'error', 'debug'
  maxListeners: 100, // Maximum number of event listeners
  eventTimeout: 5000, // Timeout for event processing in milliseconds
  retryOnFailure: true,
  retryAttempts: 3,
};