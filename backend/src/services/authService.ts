import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { pool } from '../config/db';
import { env } from '../config/env';
import { AppError, AuthPayload } from '../types';

export async function loginAdmin(email: string, password: string) {
  const normalized = email.trim().toLowerCase();
  const { rows } = await pool.query(
    `SELECT id, email, password_hash, full_name, role, is_active
     FROM admin_users
     WHERE email = $1`,
    [normalized]
  );

  const user = rows[0];
  if (!user || !user.is_active) {
    throw new AppError(401, 'Invalid email or password.');
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new AppError(401, 'Invalid email or password.');
  }

  await pool.query('UPDATE admin_users SET last_login_at = NOW() WHERE id = $1', [user.id]);

  const payload: AuthPayload = {
    sub: user.id,
    email: user.email,
    fullName: user.full_name,
    role: user.role,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    },
  };
}
