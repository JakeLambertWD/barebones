import pg from 'pg';

// One shared connection pool, created the first time it's needed.
let connectionPool: pg.Pool | undefined;

export function getDatabase(): pg.Pool {
  if (!connectionPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not set. Copy .env.example to .env and fill it in.');
    }
    connectionPool = new pg.Pool({ connectionString });
  }
  return connectionPool;
}
