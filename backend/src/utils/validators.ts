import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const enquiryCreateSchema = z.object({
  division: z.enum(['K.M Borewells', 'K.M Enterprises']).default('K.M Borewells'),
  customerName: z.string().trim().min(2, 'Please enter your name').max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s\-()]{10,20}$/, 'Please enter a valid 10-digit phone number'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  location: z.string().trim().max(220).optional().default(''),
  topic: z.string().trim().min(2, 'Please select a service or product').max(220),
  message: z.string().trim().min(5, 'Please share a brief message').max(2000),
  sourcePage: z.string().trim().max(80).optional().default('contact'),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'quoted', 'closed']),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(500).optional().default(''),
  displayOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const productSchema = z.object({
  categoryId: z.number().int().positive(),
  slug: z.string().trim().min(2).max(140).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(200),
  modelNumber: z.string().trim().max(120).optional().default(''),
  series: z.string().trim().max(220).optional().default(''),
  powerRating: z.string().trim().max(100).optional().default(''),
  applicationSummary: z.string().trim().max(160).optional().default(''),
  summary: z.string().trim().max(2000).optional().default(''),
  imageUrl: z.string().trim().min(1).max(500),
  isSpecSheet: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
  specs: z
    .array(
      z.object({
        specLabel: z.string().trim().min(1).max(120),
        specValue: z.string().trim().min(1).max(500),
      })
    )
    .optional()
    .default([]),
});

export const serviceSchema = z.object({
  slug: z.string().trim().min(2).max(140).regex(/^[a-z0-9-]+$/),
  division: z.enum(['K.M Borewells', 'K.M Enterprises']),
  title: z.string().trim().min(2).max(180),
  subtitle: z.string().trim().max(220).optional().default(''),
  description: z.string().trim().min(5).max(2000),
  highlights: z.array(z.string().trim().min(1).max(220)).optional().default([]),
  imageUrl: z.string().trim().min(1).max(500),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2).max(180),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().max(1000).optional().default(''),
  imageUrl: z.string().trim().min(1).max(500),
  altText: z.string().trim().min(2).max(220),
  isSpecSheet: z.boolean().optional().default(false),
  displayOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const businessInfoUpdateSchema = z.object({
  value: z.string().trim().min(1).max(2000),
  isPlaceholder: z.boolean().optional().default(false),
});

export const socialLinkUpdateSchema = z.object({
  url: z
    .string()
    .trim()
    .max(500)
    .refine(
      (v) => v === '' || /^https?:\/\//i.test(v),
      'URL must start with https:// or http:// (or be empty)'
    ),
  placeholderNote: z.string().trim().max(255).optional().default(''),
  isActive: z.boolean().optional().default(true),
});
