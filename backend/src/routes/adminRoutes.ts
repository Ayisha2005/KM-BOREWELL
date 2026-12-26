import { Router } from 'express';
import * as authCtrl from '../controllers/authController';
import * as catalogCtrl from '../controllers/catalogController';
import * as contentCtrl from '../controllers/contentController';
import { requireAuth } from '../middleware/auth';
import { authLimiter } from '../middleware/rateLimiter';
import { validateBody } from '../middleware/validate';
import { imageUpload } from '../middleware/upload';
import {
  loginSchema,
  categorySchema,
  productSchema,
  serviceSchema,
  gallerySchema,
  enquiryStatusSchema,
  businessInfoUpdateSchema,
  socialLinkUpdateSchema,
} from '../utils/validators';

const router = Router();

// Public auth endpoint (rate-limited)
router.post('/auth/login', authLimiter, validateBody(loginSchema), authCtrl.login);

// Everything below requires valid JWT authentication
router.use(requireAuth);

router.get('/auth/me', authCtrl.me);
router.get('/stats', contentCtrl.getAdminStats);

// Categories
router.post('/categories', validateBody(categorySchema), catalogCtrl.postCategory);
router.put('/categories/:id', validateBody(categorySchema), catalogCtrl.putCategory);
router.delete('/categories/:id', catalogCtrl.removeCategory);

// Products
router.post('/products', validateBody(productSchema), catalogCtrl.postProduct);
router.put('/products/:id', validateBody(productSchema), catalogCtrl.putProduct);
router.delete('/products/:id', catalogCtrl.removeProduct);

// Services
router.post('/services', validateBody(serviceSchema), contentCtrl.postService);
router.put('/services/:id', validateBody(serviceSchema), contentCtrl.putService);
router.delete('/services/:id', contentCtrl.removeService);

// Gallery
router.post('/gallery', validateBody(gallerySchema), contentCtrl.postGallery);
router.delete('/gallery/:id', contentCtrl.removeGallery);

// Enquiries
router.get('/enquiries', contentCtrl.getEnquiries);
router.patch('/enquiries/:id', validateBody(enquiryStatusSchema), contentCtrl.patchEnquiry);
router.delete('/enquiries/:id', contentCtrl.removeEnquiry);

// Business Info & Social Links
router.put('/business-info/:key', validateBody(businessInfoUpdateSchema), contentCtrl.putBusinessInfo);
router.put('/social-links/:platform', validateBody(socialLinkUpdateSchema), contentCtrl.putSocialLink);

// Image Upload
router.post('/upload', imageUpload.single('image'), contentCtrl.uploadImageHandler);

export default router;
