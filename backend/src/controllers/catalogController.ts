import { Request, Response, NextFunction } from 'express';
import * as catalog from '../services/catalogService';
import { AppError } from '../types';

export async function getCategories(req: Request, res: Response, next: NextFunction) {
  try {
    const includeInactive = req.query.all === 'true';
    const data = await catalog.listCategories(includeInactive);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function postCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await catalog.createCategory(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function putCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid category ID.');
    const data = await catalog.updateCategory(id, req.body);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function removeCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid category ID.');
    await catalog.deleteCategory(id);
    res.json({ success: true, message: 'Category deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function getProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await catalog.listProducts({
      category: typeof req.query.category === 'string' ? req.query.category : undefined,
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      featured: req.query.featured === 'true',
      includeInactive: req.query.all === 'true',
    });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await catalog.getProductBySlug(String(req.params.slug));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function postProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await catalog.createProduct(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function putProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid product ID.');
    const data = await catalog.updateProduct(id, req.body);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function removeProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid product ID.');
    await catalog.deleteProduct(id);
    res.json({ success: true, message: 'Product deleted.' });
  } catch (err) {
    next(err);
  }
}
