/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before idle connections are closed
  acquireTimeoutMillis: 10000, // Time to wait for a connection to be acquired
  connectionTimeoutMillis: 5000, // Time to wait for the first connection attempt
};