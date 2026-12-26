import { Request, Response, NextFunction } from 'express';
import { loginAdmin } from '../services/authService';
import { AuthenticatedRequest } from '../middleware/auth';

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await loginAdmin(req.body.email, req.body.password);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export function me(req: AuthenticatedRequest, res: Response) {
  res.json({ success: true, data: { user: req.user } });
}
