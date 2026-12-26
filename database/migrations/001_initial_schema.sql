-- =====================================================================
-- K.M BOREWELLS & K.M ENTERPRISES — PostgreSQL Migration 001
-- Initial Schema: Admin Users, Catalog, Services, Gallery, Enquiries,
--                 Business Info & Social Media Links
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Migration tracking table
CREATE TABLE IF NOT EXISTS schema_migrations (
  version     VARCHAR(64) PRIMARY KEY,
  applied_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper trigger for automatic updated_at timestamps
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Admin Users (bcrypt password hashes only — NEVER plain text)
CREATE TABLE IF NOT EXISTS admin_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name     VARCHAR(160) NOT NULL,
  role          VARCHAR(32) NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'editor')),
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_admin_users_updated
  BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 2. Product Categories
CREATE TABLE IF NOT EXISTS product_categories (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(120) NOT NULL UNIQUE,
  slug          VARCHAR(120) NOT NULL UNIQUE,
  description   TEXT NOT NULL DEFAULT '',
  display_order INT NOT NULL DEFAULT 0,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_product_categories_updated
  BEFORE UPDATE ON product_categories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 3. Products (K.M Enterprises catalogue — no invented prices)
CREATE TABLE IF NOT EXISTS products (
  id                  SERIAL PRIMARY KEY,
  category_id         INT NOT NULL REFERENCES product_categories(id) ON DELETE RESTRICT,
  slug                VARCHAR(140) NOT NULL UNIQUE,
  name                VARCHAR(200) NOT NULL,
  model_number        VARCHAR(120) NOT NULL DEFAULT '',
  series              VARCHAR(220) NOT NULL DEFAULT '',
  power_rating        VARCHAR(100) NOT NULL DEFAULT '',
  application_summary VARCHAR(160) NOT NULL DEFAULT '',
  summary             TEXT NOT NULL DEFAULT '',
  image_url           TEXT NOT NULL,
  is_spec_sheet       BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured         BOOLEAN NOT NULL DEFAULT FALSE,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  display_order       INT NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

CREATE TRIGGER trg_products_updated
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 4. Product Specifications (key/value pairs per product)
CREATE TABLE IF NOT EXISTS product_specifications (
  id            SERIAL PRIMARY KEY,
  product_id    INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  spec_label    VARCHAR(120) NOT NULL,
  spec_value    TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_specs_product ON product_specifications(product_id);

-- 5. Services (K.M Borewells & K.M Enterprises)
CREATE TABLE IF NOT EXISTS services (
  id            SERIAL PRIMARY KEY,
  slug          VARCHAR(140) NOT NULL UNIQUE,
  division      VARCHAR(60) NOT NULL CHECK (division IN ('K.M Borewells', 'K.M Enterprises')),
  title         VARCHAR(180) NOT NULL,
  subtitle      VARCHAR(220) NOT NULL DEFAULT '',
  description   TEXT NOT NULL,
  highlights    JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url     TEXT NOT NULL,
  is_featured   BOOLEAN NOT NULL DEFAULT FALSE,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_division ON services(division);

CREATE TRIGGER trg_services_updated
  BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 6. Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(180) NOT NULL,
  category      VARCHAR(80) NOT NULL,
  description   TEXT NOT NULL DEFAULT '',
  image_url     TEXT NOT NULL,
  alt_text      VARCHAR(220) NOT NULL,
  is_spec_sheet BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INT NOT NULL DEFAULT 0,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_category ON gallery_items(category);

CREATE TRIGGER trg_gallery_items_updated
  BEFORE UPDATE ON gallery_items
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 7. Customer Enquiries
CREATE TABLE IF NOT EXISTS customer_enquiries (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  division      VARCHAR(60) NOT NULL DEFAULT 'K.M Borewells',
  customer_name VARCHAR(160) NOT NULL,
  phone         VARCHAR(30) NOT NULL,
  email         VARCHAR(255),
  location      VARCHAR(220) DEFAULT '',
  topic         VARCHAR(220) NOT NULL,
  message       TEXT NOT NULL,
  status        VARCHAR(32) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
  admin_notes   TEXT NOT NULL DEFAULT '',
  source_page   VARCHAR(80) DEFAULT 'contact',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON customer_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created ON customer_enquiries(created_at DESC);

CREATE TRIGGER trg_enquiries_updated
  BEFORE UPDATE ON customer_enquiries
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 8. Business Information (verified key/value store editable via Admin)
CREATE TABLE IF NOT EXISTS business_info (
  id             SERIAL PRIMARY KEY,
  info_key       VARCHAR(100) NOT NULL UNIQUE,
  label          VARCHAR(160) NOT NULL,
  info_value     TEXT NOT NULL,
  section        VARCHAR(80) NOT NULL DEFAULT 'general',
  is_placeholder BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_business_info_updated
  BEFORE UPDATE ON business_info
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 9. Social Media Links
CREATE TABLE IF NOT EXISTS social_media_links (
  id               SERIAL PRIMARY KEY,
  platform         VARCHAR(40) NOT NULL UNIQUE CHECK (platform IN ('whatsapp', 'youtube', 'instagram', 'facebook')),
  display_name     VARCHAR(80) NOT NULL,
  url              TEXT NOT NULL DEFAULT '',
  placeholder_note VARCHAR(255) NOT NULL DEFAULT '',
  is_configured    BOOLEAN NOT NULL DEFAULT FALSE,
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  display_order    INT NOT NULL DEFAULT 0,
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_social_media_links_updated
  BEFORE UPDATE ON social_media_links
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Record migration
INSERT INTO schema_migrations (version)
VALUES ('001_initial_schema')
ON CONFLICT (version) DO NOTHING;
