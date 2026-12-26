import { pool } from '../config/db';
import { AppError } from '../types';

export async function createEnquiry(data: {
  division: string;
  customerName: string;
  phone: string;
  email?: string;
  location?: string;
  topic: string;
  message: string;
  sourcePage?: string;
}) {
  const { rows } = await pool.query(
    `INSERT INTO customer_enquiries (division, customer_name, phone, email, location, topic, message, source_page)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING id, division, customer_name, topic, status, created_at`,
    [
      data.division,
      data.customerName,
      data.phone,
      data.email || null,
      data.location || '',
      data.topic,
      data.message,
      data.sourcePage || 'contact',
    ]
  );
  return rows[0];
}

export async function listEnquiries(status?: string) {
  const params: unknown[] = [];
  let where = '';
  if (status && status !== 'all') {
    params.push(status);
    where = `WHERE status = $1`;
  }
  const { rows } = await pool.query(
    `SELECT * FROM customer_enquiries ${where} ORDER BY created_at DESC`,
    params
  );
  return rows;
}

export async function updateEnquiryStatus(
  id: string,
  status: string,
  adminNotes?: string
) {
  const { rows } = await pool.query(
    `UPDATE customer_enquiries
     SET status = $1, admin_notes = COALESCE($2, admin_notes)
     WHERE id = $3
     RETURNING *`,
    [status, adminNotes ?? null, id]
  );
  if (!rows[0]) throw new AppError(404, 'Enquiry not found.');
  return rows[0];
}

export async function deleteEnquiry(id: string) {
  const { rowCount } = await pool.query(`DELETE FROM customer_enquiries WHERE id = $1`, [id]);
  if (!rowCount) throw new AppError(404, 'Enquiry not found.');
}

export async function getBusinessInfo() {
  const { rows } = await pool.query(`SELECT * FROM business_info ORDER BY id ASC`);
  return rows;
}

export async function updateBusinessInfo(
  infoKey: string,
  value: string,
  isPlaceholder: boolean
) {
  const { rows } = await pool.query(
    `UPDATE business_info
     SET info_value = $1, is_placeholder = $2
     WHERE info_key = $3
     RETURNING *`,
    [value, isPlaceholder, infoKey]
  );
  if (!rows[0]) throw new AppError(404, 'Business info key not found.');
  return rows[0];
}

export async function getSocialLinks() {
  const { rows } = await pool.query(
    `SELECT * FROM social_media_links ORDER BY display_order ASC, id ASC`
  );
  return rows;
}

export async function updateSocialLink(
  platform: string,
  url: string,
  placeholderNote: string,
  isActive: boolean
) {
  const isConfigured = url.trim().length > 0;
  const { rows } = await pool.query(
    `UPDATE social_media_links
     SET url = $1, placeholder_note = $2, is_configured = $3, is_active = $4
     WHERE platform = $5
     RETURNING *`,
    [url, placeholderNote, isConfigured, isActive, platform]
  );
  if (!rows[0]) throw new AppError(404, 'Social media platform not found.');
  return rows[0];
}

export async function getDashboardStats() {
  const [products, services, gallery, enquiries, newEnquiries] = await Promise.all([
    pool.query(`SELECT COUNT(*)::int AS count FROM products WHERE is_active = TRUE`),
    pool.query(`SELECT COUNT(*)::int AS count FROM services WHERE is_active = TRUE`),
    pool.query(`SELECT COUNT(*)::int AS count FROM gallery_items WHERE is_active = TRUE`),
    pool.query(`SELECT COUNT(*)::int AS count FROM customer_enquiries`),
    pool.query(`SELECT COUNT(*)::int AS count FROM customer_enquiries WHERE status = 'new'`),
  ]);

  return {
    productsCount: products.rows[0].count,
    servicesCount: services.rows[0].count,
    galleryCount: gallery.rows[0].count,
    enquiriesCount: enquiries.rows[0].count,
    newEnquiriesCount: newEnquiries.rows[0].count,
  };
}
