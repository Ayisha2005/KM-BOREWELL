import { Router } from 'express';
import * as catalogCtrl from '../controllers/catalogController';
import * as contentCtrl from '../controllers/contentController';
import { validateBody } from '../middleware/validate';
import { enquiryLimiter } from '../middleware/rateLimiter';
import { enquiryCreateSchema } from '../utils/validators';
import { checkDatabaseHealth } from '../config/db';

const router = Router();

router.get('/health', async (_req, res) => {
  const db = await checkDatabaseHealth();
  res.status(db.connected ? 200 : 503).json({
    success: true,
    service: 'K.M Borewells & K.M Enterprises API',
    timestamp: new Date().toISOString(),
    database: db,
  });
});

router.get('/categories', catalogCtrl.getCategories);
router.get('/products', catalogCtrl.getProducts);
router.get('/products/:slug', catalogCtrl.getProduct);
router.get('/services', contentCtrl.getServices);
router.get('/gallery', contentCtrl.getGallery);
router.get('/business-info', contentCtrl.fetchBusinessInfo);
router.get('/social-links', contentCtrl.fetchSocialLinks);

router.post(
  '/enquiries',
  enquiryLimiter,
  validateBody(enquiryCreateSchema),
  contentCtrl.submitEnquiry
);

export default router;
