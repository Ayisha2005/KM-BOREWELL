import { Pool } from 'pg';
import { env } from './env';

export const pool = new Pool({
  connectionString: env.databaseUrl || undefined,
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : undefined,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export async function checkDatabaseHealth(): Promise<{ connected: boolean; message: string }> {
  if (!env.databaseUrl) {
    return { connected: false, message: 'DATABASE_URL is not configured in .env' };
  }
  try {
    await pool.query('SELECT 1');
    return { connected: true, message: 'PostgreSQL connected' };
  } catch (err) {
    return {
      connected: false,
      message: err instanceof Error ? err.message : 'Unable to connect to PostgreSQL',
    };
  }
}
