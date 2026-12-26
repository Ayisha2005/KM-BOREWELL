import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';

if (
  isProd &&
  (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
) {
  throw new Error(
    'JWT_SECRET must be set and at least 32 characters long in production.'
  );
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',

  isProd,

  port: Number(process.env.PORT || 5000),

  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),

  databaseUrl: process.env.DATABASE_URL || '',

  databaseSsl: process.env.DATABASE_SSL === 'true',

  jwtSecret:
    process.env.JWT_SECRET ||
    'dev-only-insecure-secret-change-in-production-min32',

  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',

  uploadDir: path.resolve(
    process.cwd(),
    process.env.UPLOAD_DIR || 'uploads'
  ),
};
