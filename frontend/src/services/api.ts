import {
  AdminStats,
  AdminUser,
  BusinessInfoItem,
  EnquiryPayload,
  EnquiryRecord,
  GalleryItem,
  Product,
  ProductCategory,
  ServiceItem,
  SocialLink,
} from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

const TOKEN_KEY = 'km_admin_token';

export function getAdminToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage restrictions
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  auth = false
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getAdminToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const payload = await res.json().catch(() => ({
    success: false,
    message: 'Unable to parse server response.',
  }));

  if (!res.ok || payload.success === false) {
    const err = new Error(payload.message || `Request failed (${res.status})`) as Error & {
      status?: number;
      errors?: { field: string; message: string }[];
    };
    err.status = res.status;
    err.errors = payload.errors;
    throw err;
  }

  return payload.data as T;
}

export const api = {
  // Public
  health: () => request<{ database: { connected: boolean; message: string } }>('/health'),
  getCategories: (all = false) =>
    request<ProductCategory[]>(`/categories${all ? '?all=true' : ''}`),
  getProducts: (params?: { category?: string; search?: string; featured?: boolean; all?: boolean }) => {
    const q = new URLSearchParams();
    if (params?.category && params.category !== 'All') q.set('category', params.category);
    if (params?.search) q.set('search', params.search);
    if (params?.featured) q.set('featured', 'true');
    if (params?.all) q.set('all', 'true');
    const qs = q.toString();
    return request<Product[]>(`/products${qs ? `?${qs}` : ''}`);
  },
  getProductBySlug: (slug: string) => request<Product>(`/products/${encodeURIComponent(slug)}`),
  getServices: (division?: string, all = false) => {
    const q = new URLSearchParams();
    if (division) q.set('division', division);
    if (all) q.set('all', 'true');
    const qs = q.toString();
    return request<ServiceItem[]>(`/services${qs ? `?${qs}` : ''}`);
  },
  getGallery: (category?: string, all = false) => {
    const q = new URLSearchParams();
    if (category && category !== 'All') q.set('category', category);
    if (all) q.set('all', 'true');
    const qs = q.toString();
    return request<GalleryItem[]>(`/gallery${qs ? `?${qs}` : ''}`);
  },
  getBusinessInfo: () => request<BusinessInfoItem[]>('/business-info'),
  getSocialLinks: () => request<SocialLink[]>('/social-links'),
  submitEnquiry: (payload: EnquiryPayload) =>
    request<{ id: string; status: string; created_at: string }>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin Auth
  adminLogin: (email: string, password: string) =>
    request<{ token: string; user: AdminUser }>('/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  adminMe: () => request<{ user: AdminUser }>('/admin/auth/me', {}, true),
  adminStats: () => request<AdminStats>('/admin/stats', {}, true),

  // Admin CRUD
  adminGetEnquiries: (status?: string) =>
    request<EnquiryRecord[]>(
      `/admin/enquiries${status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : ''}`,
      {},
      true
    ),
  adminUpdateEnquiry: (id: string, status: string, adminNotes?: string) =>
    request<EnquiryRecord>(
      `/admin/enquiries/${id}`,
      { method: 'PATCH', body: JSON.stringify({ status, adminNotes }) },
      true
    ),
  adminDeleteEnquiry: (id: string) =>
    request<void>(`/admin/enquiries/${id}`, { method: 'DELETE' }, true),

  adminCreateProduct: (body: Record<string, unknown>) =>
    request<Product>('/admin/products', { method: 'POST', body: JSON.stringify(body) }, true),
  adminUpdateProduct: (id: number, body: Record<string, unknown>) =>
    request<Product>(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }, true),
  adminDeleteProduct: (id: number) =>
    request<void>(`/admin/products/${id}`, { method: 'DELETE' }, true),

  adminCreateCategory: (body: Record<string, unknown>) =>
    request<ProductCategory>('/admin/categories', { method: 'POST', body: JSON.stringify(body) }, true),
  adminDeleteCategory: (id: number) =>
    request<void>(`/admin/categories/${id}`, { method: 'DELETE' }, true),

  adminCreateService: (body: Record<string, unknown>) =>
    request<ServiceItem>('/admin/services', { method: 'POST', body: JSON.stringify(body) }, true),
  adminDeleteService: (id: number) =>
    request<void>(`/admin/services/${id}`, { method: 'DELETE' }, true),

  adminCreateGallery: (body: Record<string, unknown>) =>
    request<GalleryItem>('/admin/gallery', { method: 'POST', body: JSON.stringify(body) }, true),
  adminDeleteGallery: (id: number) =>
    request<void>(`/admin/gallery/${id}`, { method: 'DELETE' }, true),

  adminUpdateBusinessInfo: (key: string, value: string, isPlaceholder: boolean) =>
    request<BusinessInfoItem>(
      `/admin/business-info/${encodeURIComponent(key)}`,
      { method: 'PUT', body: JSON.stringify({ value, isPlaceholder }) },
      true
    ),

  adminUpdateSocialLink: (platform: string, url: string, placeholderNote: string, isActive: boolean) =>
    request<SocialLink>(
      `/admin/social-links/${encodeURIComponent(platform)}`,
      { method: 'PUT', body: JSON.stringify({ url, placeholderNote, isActive }) },
      true
    ),

  adminUploadImage: (file: File) => {
    const fd = new FormData();
    fd.append('image', file);
    return request<{ filename: string; imageUrl: string }>('/admin/upload', { method: 'POST', body: fd }, true);
  },
};
