export interface ProductSpec {
  id?: number;
  specLabel: string;
  specValue: string;
}

export interface Product {
  id: number;
  category_id: number;
  category_name: string;
  category_slug: string;
  slug: string;
  name: string;
  model_number: string;
  series: string;
  power_rating: string;
  application_summary: string;
  summary: string;
  image_url: string;
  is_spec_sheet: boolean;
  is_featured: boolean;
  is_active: boolean;
  display_order: number;
  specs: ProductSpec[];
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  product_count?: number;
  is_active: boolean;
}

export interface ServiceItem {
  id: number;
  slug: string;
  division: 'K.M Borewells' | 'K.M Enterprises';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image_url: string;
  is_featured: boolean;
  is_active: boolean;
  display_order: number;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image_url: string;
  alt_text: string;
  is_spec_sheet: boolean;
  display_order: number;
  is_active: boolean;
}

export interface SocialLink {
  id: number;
  platform: 'whatsapp' | 'youtube' | 'instagram' | 'facebook';
  display_name: string;
  url: string;
  placeholder_note: string;
  is_configured: boolean;
  is_active: boolean;
}

export interface BusinessInfoItem {
  id: number;
  info_key: string;
  label: string;
  info_value: string;
  section: string;
  is_placeholder: boolean;
}

export interface EnquiryPayload {
  division: 'K.M Borewells' | 'K.M Enterprises';
  customerName: string;
  phone: string;
  email?: string;
  location?: string;
  topic: string;
  message: string;
  sourcePage?: string;
}

export interface EnquiryRecord {
  id: string;
  division: string;
  customer_name: string;
  phone: string;
  email: string | null;
  location: string;
  topic: string;
  message: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  admin_notes: string;
  source_page: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export interface AdminStats {
  productsCount: number;
  servicesCount: number;
  galleryCount: number;
  enquiriesCount: number;
  newEnquiriesCount: number;
}
