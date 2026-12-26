import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { pool } from '../config/db';

dotenv.config();

async function run() {
  const dbDir = path.resolve(__dirname, '../../../database');
  const migrationSql = fs.readFileSync(
    path.join(dbDir, 'migrations', '001_initial_schema.sql'),
    'utf-8'
  );
  const seedSql = fs.readFileSync(
    path.join(dbDir, 'seeds', '001_seed_verified_data.sql'),
    'utf-8'
  );

  console.log('Running migration 001_initial_schema.sql ...');
  await pool.query(migrationSql);
  console.log('Running seed 001_seed_verified_data.sql ...');
  await pool.query(seedSql);
  console.log('Database migration and verified seed completed successfully.');
  await pool.end();
}

run().catch(async (err) => {
  console.error('Migration failed:', err);
  await pool.end();
  process.exit(1);
});
