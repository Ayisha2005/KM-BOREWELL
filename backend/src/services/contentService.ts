import { pool } from '../config/db';
import { AppError } from '../types';

export async function listServices(division?: string, includeInactive = false) {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (!includeInactive) conditions.push('is_active = TRUE');
  if (division) {
    params.push(division);
    conditions.push(`division = $${params.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(
    `SELECT * FROM services ${where} ORDER BY display_order ASC, id ASC`,
    params
  );
  return rows;
}

export async function createService(data: {
  slug: string;
  division: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  isFeatured: boolean;
  isActive: boolean;
  displayOrder: number;
}) {
  const { rows } = await pool.query(
    `INSERT INTO services (slug, division, title, subtitle, description, highlights, image_url, is_featured, is_active, display_order)
     VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10)
     RETURNING *`,
    [
      data.slug,
      data.division,
      data.title,
      data.subtitle,
      data.description,
      JSON.stringify(data.highlights),
      data.imageUrl,
      data.isFeatured,
      data.isActive,
      data.displayOrder,
    ]
  );
  return rows[0];
}

export async function updateService(
  id: number,
  data: {
    slug: string;
    division: string;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    imageUrl: string;
    isFeatured: boolean;
    isActive: boolean;
    displayOrder: number;
  }
) {
  const { rows } = await pool.query(
    `UPDATE services
     SET slug=$1, division=$2, title=$3, subtitle=$4, description=$5, highlights=$6::jsonb,
         image_url=$7, is_featured=$8, is_active=$9, display_order=$10
     WHERE id=$11
     RETURNING *`,
    [
      data.slug,
      data.division,
      data.title,
      data.subtitle,
      data.description,
      JSON.stringify(data.highlights),
      data.imageUrl,
      data.isFeatured,
      data.isActive,
      data.displayOrder,
      id,
    ]
  );
  if (!rows[0]) throw new AppError(404, 'Service not found.');
  return rows[0];
}

export async function deleteService(id: number) {
  const { rowCount } = await pool.query(`DELETE FROM services WHERE id = $1`, [id]);
  if (!rowCount) throw new AppError(404, 'Service not found.');
}

export async function listGallery(category?: string, includeInactive = false) {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (!includeInactive) conditions.push('is_active = TRUE');
  if (category && category.toLowerCase() !== 'all') {
    params.push(category.toLowerCase());
    conditions.push(`LOWER(category) = $${params.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(
    `SELECT * FROM gallery_items ${where} ORDER BY display_order ASC, id ASC`,
    params
  );
  return rows;
}

export async function createGalleryItem(data: {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  altText: string;
  isSpecSheet: boolean;
  displayOrder: number;
  isActive: boolean;
}) {
  const { rows } = await pool.query(
    `INSERT INTO gallery_items (title, category, description, image_url, alt_text, is_spec_sheet, display_order, is_active)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *`,
    [
      data.title,
      data.category,
      data.description,
      data.imageUrl,
      data.altText,
      data.isSpecSheet,
      data.displayOrder,
      data.isActive,
    ]
  );
  return rows[0];
}

export async function deleteGalleryItem(id: number) {
  const { rowCount } = await pool.query(`DELETE FROM gallery_items WHERE id = $1`, [id]);
  if (!rowCount) throw new AppError(404, 'Gallery item not found.');
}
