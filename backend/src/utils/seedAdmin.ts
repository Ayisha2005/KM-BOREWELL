import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { pool } from '../config/db';

dotenv.config();

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;
  const fullName = process.env.ADMIN_SEED_NAME?.trim() || 'Mohammed Asim.T';

  if (!email || !password || password.length < 8) {
    console.error(
      'Set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD (min 8 chars) in backend/.env before running seed:admin.'
    );
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 12);
  await pool.query(
    `INSERT INTO admin_users (email, password_hash, full_name, role, is_active)
     VALUES ($1, $2, $3, 'super_admin', TRUE)
     ON CONFLICT (email)
     DO UPDATE SET password_hash = EXCLUDED.password_hash,
                   full_name = EXCLUDED.full_name,
                   is_active = TRUE`,
    [email, hash, fullName]
  );

  console.log(`Admin user configured safely for: ${email}`);
  await pool.end();
}

main().catch(async (err) => {
  console.error('Failed to seed admin user:', err);
  await pool.end();
  process.exit(1);
});
