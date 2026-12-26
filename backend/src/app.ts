import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { generalLimiter } from './middleware/rateLimiter';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import publicRoutes from './routes/publicRoutes';
import adminRoutes from './routes/adminRoutes';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin || env.corsOrigins.includes(origin) || !env.isProd) {
          cb(null, true);
          return;
        }
        cb(new Error('Not allowed by CORS'));
      },
      credentials: true,
    })
  );
  app.use(generalLimiter);
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));

  // Serve admin-uploaded images safely
  app.use('/uploads', express.static(env.uploadDir, { maxAge: '7d' }));

  app.use('/api', publicRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
