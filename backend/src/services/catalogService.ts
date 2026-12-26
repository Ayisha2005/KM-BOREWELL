import { pool } from '../config/db';
import { AppError } from '../types';

interface ProductFilters {
  category?: string;
  search?: string;
  featured?: boolean;
  includeInactive?: boolean;
}

export async function listCategories(includeInactive = false) {
  const sql = includeInactive
    ? `SELECT * FROM product_categories ORDER BY display_order ASC, name ASC`
    : `SELECT c.*, COUNT(p.id)::int AS product_count
       FROM product_categories c
       LEFT JOIN products p ON p.category_id = c.id AND p.is_active = TRUE
       WHERE c.is_active = TRUE
       GROUP BY c.id
       ORDER BY c.display_order ASC, c.name ASC`;
  const { rows } = await pool.query(sql);
  return rows;
}

export async function createCategory(data: {
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
}) {
  const { rows } = await pool.query(
    `INSERT INTO product_categories (name, slug, description, display_order, is_active)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [data.name, data.slug, data.description, data.displayOrder, data.isActive]
  );
  return rows[0];
}

export async function updateCategory(
  id: number,
  data: {
    name: string;
    slug: string;
    description: string;
    displayOrder: number;
    isActive: boolean;
  }
) {
  const { rows } = await pool.query(
    `UPDATE product_categories
     SET name = $1, slug = $2, description = $3, display_order = $4, is_active = $5
     WHERE id = $6
     RETURNING *`,
    [data.name, data.slug, data.description, data.displayOrder, data.isActive, id]
  );
  if (!rows[0]) throw new AppError(404, 'Category not found.');
  return rows[0];
}

export async function deleteCategory(id: number) {
  const { rowCount } = await pool.query(`DELETE FROM product_categories WHERE id = $1`, [id]);
  if (!rowCount) throw new AppError(404, 'Category not found.');
}

export async function listProducts(filters: ProductFilters = {}) {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (!filters.includeInactive) {
    conditions.push(`p.is_active = TRUE`);
  }
  if (filters.featured) {
    conditions.push(`p.is_featured = TRUE`);
  }
  if (filters.category && filters.category.toLowerCase() !== 'all') {
    params.push(filters.category.toLowerCase());
    conditions.push(`(LOWER(c.slug) = $${params.length} OR LOWER(c.name) = $${params.length})`);
  }
  if (filters.search) {
    params.push(`%${filters.search.toLowerCase()}%`);
    conditions.push(
      `(LOWER(p.name) LIKE $${params.length} OR LOWER(p.model_number) LIKE $${params.length} OR LOWER(p.series) LIKE $${params.length} OR LOWER(p.summary) LIKE $${params.length})`
    );
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug,
            COALESCE(
              (SELECT json_agg(json_build_object('id', s.id, 'specLabel', s.spec_label, 'specValue', s.spec_value) ORDER BY s.display_order ASC, s.id ASC)
               FROM product_specifications s WHERE s.product_id = p.id),
              '[]'::json
            ) AS specs
     FROM products p
     JOIN product_categories c ON c.id = p.category_id
     ${whereClause}
     ORDER BY p.display_order ASC, p.id ASC`,
    params
  );
  return rows;
}

export async function getProductBySlug(slug: string) {
  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug,
            COALESCE(
              (SELECT json_agg(json_build_object('id', s.id, 'specLabel', s.spec_label, 'specValue', s.spec_value) ORDER BY s.display_order ASC, s.id ASC)
               FROM product_specifications s WHERE s.product_id = p.id),
              '[]'::json
            ) AS specs
     FROM products p
     JOIN product_categories c ON c.id = p.category_id
     WHERE p.slug = $1 AND p.is_active = TRUE`,
    [slug]
  );
  if (!rows[0]) throw new AppError(404, 'Product not found.');
  return rows[0];
}

export async function createProduct(data: {
  categoryId: number;
  slug: string;
  name: string;
  modelNumber: string;
  series: string;
  powerRating: string;
  applicationSummary: string;
  summary: string;
  imageUrl: string;
  isSpecSheet: boolean;
  isFeatured: boolean;
  isActive: boolean;
  displayOrder: number;
  specs: { specLabel: string; specValue: string }[];
}) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `INSERT INTO products (category_id, slug, name, model_number, series, power_rating, application_summary, summary, image_url, is_spec_sheet, is_featured, is_active, display_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       RETURNING *`,
      [
        data.categoryId,
        data.slug,
        data.name,
        data.modelNumber,
        data.series,
        data.powerRating,
        data.applicationSummary,
        data.summary,
        data.imageUrl,
        data.isSpecSheet,
        data.isFeatured,
        data.isActive,
        data.displayOrder,
      ]
    );
    const product = rows[0];

    for (let i = 0; i < data.specs.length; i++) {
      await client.query(
        `INSERT INTO product_specifications (product_id, spec_label, spec_value, display_order)
         VALUES ($1, $2, $3, $4)`,
        [product.id, data.specs[i].specLabel, data.specs[i].specValue, i + 1]
      );
    }

    await client.query('COMMIT');
    return product;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export async function updateProduct(
  id: number,
  data: {
    categoryId: number;
    slug: string;
    name: string;
    modelNumber: string;
    series: string;
    powerRating: string;
    applicationSummary: string;
    summary: string;
    imageUrl: string;
    isSpecSheet: boolean;
    isFeatured: boolean;
    isActive: boolean;
    displayOrder: number;
    specs: { specLabel: string; specValue: string }[];
  }
) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      `UPDATE products
       SET category_id = $1, slug = $2, name = $3, model_number = $4, series = $5,
           power_rating = $6, application_summary = $7, summary = $8, image_url = $9,
           is_spec_sheet = $10, is_featured = $11, is_active = $12, display_order = $13
       WHERE id = $14
       RETURNING *`,
      [
        data.categoryId,
        data.slug,
        data.name,
        data.modelNumber,
        data.series,
        data.powerRating,
        data.applicationSummary,
        data.summary,
        data.imageUrl,
        data.isSpecSheet,
        data.isFeatured,
        data.isActive,
        data.displayOrder,
        id,
      ]
    );
    if (!rows[0]) throw new AppError(404, 'Product not found.');

    await client.query(`DELETE FROM product_specifications WHERE product_id = $1`, [id]);
    for (let i = 0; i < data.specs.length; i++) {
      await client.query(
        `INSERT INTO product_specifications (product_id, spec_label, spec_value, display_order)
         VALUES ($1, $2, $3, $4)`,
        [id, data.specs[i].specLabel, data.specs[i].specValue, i + 1]
      );
    }

    await client.query('COMMIT');
    return rows[0];
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export async function deleteProduct(id: number) {
  const { rowCount } = await pool.query(`DELETE FROM products WHERE id = $1`, [id]);
  if (!rowCount) throw new AppError(404, 'Product not found.');
}
