import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { AppError } from '../types';
import { env } from '../config/env';

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(404, 'API endpoint not found.'));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
    return;
  }

  if (err instanceof multer.MulterError) {
    const msg =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Image size exceeds the 5 MB limit.'
        : `Upload error: ${err.message}`;
    res.status(400).json({ success: false, message: msg });
    return;
  }

  const pgErr = err as { code?: string; detail?: string };
  if (pgErr?.code === '23505') {
    res.status(409).json({
      success: false,
      message: 'A record with this unique identifier already exists.',
    });
    return;
  }
  if (pgErr?.code === '23503') {
    res.status(400).json({
      success: false,
      message: 'Referenced record does not exist or cannot be deleted while in use.',
    });
    return;
  }

  if (!env.isProd) {
    console.error('[API Error]', err);
  }

  res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred.',
  });
}
