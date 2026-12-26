import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Wrench,
  Image as ImageIcon,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Upload,
  Lock,
  ArrowLeft,
  Save,
  Sun,
  Moon,
} from 'lucide-react';
import { api, getAdminToken, setAdminToken } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import {
  AdminStats,
  AdminUser,
  BusinessInfoItem,
  EnquiryRecord,
  GalleryItem,
  Product,
  ProductCategory,
  ServiceItem,
  SocialLink,
} from '../types';
import { useBusinessData } from '../context/BusinessContext';

type Tab = 'overview' | 'enquiries' | 'products' | 'services' | 'gallery' | 'settings';

export const AdminPage: React.FC = () => {
  const { refreshData } = useBusinessData();
  const { isDark, toggleTheme } = useTheme();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('overview');
  const [notice, setNotice] = useState<string | null>(null);

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [businessInfo, setBusinessInfo] = useState<BusinessInfoItem[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);

  // New Product form
  const [newProd, setNewProd] = useState({
    categoryId: 1,
    slug: '',
    name: '',
    modelNumber: '',
    series: '',
    powerRating: '',
    applicationSummary: '',
    summary: '',
    imageUrl: '',
    isSpecSheet: false,
    isFeatured: false,
  });

  // New Gallery form
  const [newGal, setNewGal] = useState({
    title: '',
    category: 'Borewell Drilling',
    description: '',
    imageUrl: '',
    altText: '',
  });

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 4000);
  };

  const loadAll = async () => {
    const [st, enq, prods, cats, svcs, gal, bInfo, soc] = await Promise.all([
      api.adminStats(),
      api.adminGetEnquiries(),
      api.getProducts({ all: true }),
      api.getCategories(true),
      api.getServices(undefined, true),
      api.getGallery(undefined, true),
      api.getBusinessInfo(),
      api.getSocialLinks(),
    ]);
    setStats(st);
    setEnquiries(enq);
    setProducts(prods);
    setCategories(cats);
    if (cats.length) setNewProd((p) => ({ ...p, categoryId: p.categoryId || cats[0].id }));
    setServices(svcs);
    setGallery(gal);
    setBusinessInfo(bInfo);
    setSocialLinks(soc);
  };

  useEffect(() => {
    const init = async () => {
      if (!getAdminToken()) {
        setAuthChecking(false);
        return;
      }
      try {
        const res = await api.adminMe();
        setUser(res.user);
        await loadAll();
      } catch {
        setAdminToken(null);
      } finally {
        setAuthChecking(false);
      }
    };
    void init();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      const res = await api.adminLogin(loginEmail, loginPassword);
      setAdminToken(res.token);
      setUser(res.user);
      await loadAll();
    } catch (err) {
      setLoginError(
        err instanceof Error
          ? err.message
          : 'Login failed. Verify backend API & PostgreSQL are running.'
      );
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setUser(null);
  };

  const handleImageUpload = async (file: File, onDone: (url: string) => void) => {
    try {
      const res = await api.adminUploadImage(file);
      onDone(res.imageUrl);
      flash('Image uploaded securely.');
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload failed.');
    }
  };

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy text-white">
        Checking admin session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-grad-navy-purple px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 shadow-2xl dark:bg-slate-900 dark:border-slate-700">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 h-16 w-16 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1">
              <img src="/assets/logo/kmbs-logo.jpg" alt="K.M Borewells logo" className="h-full w-full object-contain" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-royal/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-royal dark:bg-cyanbrand/20 dark:text-cyan-200">
              <Lock className="h-3 w-3" /> Protected Admin Portal
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-navy dark:text-white">
              Admin Sign In
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Verified securely against the backend API using bcrypt-hashed credentials.
            </p>
          </div>

          {loginError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-grad-royal-cyan py-3 text-sm font-bold text-white shadow-lg"
            >
              Sign In to Dashboard
            </button>
          </form>

          <Link
            to="/"
            className="mt-6 flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#050f1d] dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-navy text-white">
        <div className="flex w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 py-3">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo/kmbs-logo.jpg"
              alt="Logo"
              className="h-10 w-10 rounded-xl bg-white object-contain p-0.5"
            />
            <div>
              <div className="font-display text-sm font-extrabold">K.M Admin Dashboard</div>
              <div className="text-[11px] text-cyan-300">Signed in as {user.fullName}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Morning/Night theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-amber-300 hover:bg-white/20"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-cyan-200" />}
            </button>
            <Link
              to="/"
              className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
            >
              View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600/90 px-3 py-1.5 text-xs font-semibold hover:bg-red-500"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6">
        {notice && (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            {notice}
          </div>
        )}

        {/* Nav Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
            { id: 'enquiries' as const, label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
            { id: 'products' as const, label: `Products (${products.length})`, icon: Package },
            { id: 'services' as const, label: `Services (${services.length})`, icon: Wrench },
            { id: 'gallery' as const, label: `Gallery (${gallery.length})`, icon: ImageIcon },
            { id: 'settings' as const, label: 'Business & Social', icon: Settings },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-grad-royal-cyan text-white shadow'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && stats && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Active Products', val: stats.productsCount, color: 'text-royal' },
              { label: 'Active Services', val: stats.servicesCount, color: 'text-purplebrand' },
              { label: 'Gallery Items', val: stats.galleryCount, color: 'text-teal-700' },
              { label: 'Total Enquiries', val: stats.enquiriesCount, color: 'text-navy' },
              { label: 'New Enquiries', val: stats.newEnquiriesCount, color: 'text-orangebrand' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{s.label}</div>
                <div className={`mt-2 font-display text-4xl font-extrabold tabular-nums ${s.color}`}>
                  {s.val}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Division / Topic</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((e) => (
                  <tr key={e.id}>
                    <td className="p-4">
                      <div className="font-bold text-navy">{e.customer_name}</div>
                      <div className="text-xs text-slate-600 tabular-nums">{e.phone}</div>
                      {e.location && <div className="text-xs text-slate-400">{e.location}</div>}
                    </td>
                    <td className="p-4">
                      <span className="rounded-full bg-ice px-2 py-0.5 text-[10px] font-bold text-royal">
                        {e.division}
                      </span>
                      <div className="mt-1 text-xs font-semibold text-slate-700">{e.topic}</div>
                    </td>
                    <td className="p-4 max-w-xs text-xs text-slate-600">{e.message}</td>
                    <td className="p-4">
                      <select
                        value={e.status}
                        onChange={async (ev) => {
                          await api.adminUpdateEnquiry(e.id, ev.target.value, e.admin_notes);
                          await loadAll();
                          flash('Enquiry status updated.');
                        }}
                        className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={async () => {
                          await api.adminDeleteEnquiry(e.id);
                          await loadAll();
                          flash('Enquiry deleted.');
                        }}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        aria-label="Delete enquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {!enquiries.length && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-sm text-slate-500">
                      No customer enquiries received yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="space-y-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await api.adminCreateProduct({
                  ...newProd,
                  categoryId: Number(newProd.categoryId),
                  slug:
                    newProd.slug ||
                    newProd.name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/(^-|-$)/g, ''),
                });
                setNewProd({
                  categoryId: categories[0]?.id || 1,
                  slug: '',
                  name: '',
                  modelNumber: '',
                  series: '',
                  powerRating: '',
                  applicationSummary: '',
                  summary: '',
                  imageUrl: '',
                  isSpecSheet: false,
                  isFeatured: false,
                });
                await loadAll();
                await refreshData();
                flash('Product added successfully.');
              }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h2 className="font-display text-lg font-extrabold text-navy flex items-center gap-2">
                <Plus className="h-5 w-5 text-royal" /> Add New Product
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  required
                  placeholder="Product Name *"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={newProd.categoryId}
                  onChange={(e) => setNewProd({ ...newProd, categoryId: Number(e.target.value) })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <input
                  placeholder="Model Number"
                  value={newProd.modelNumber}
                  onChange={(e) => setNewProd({ ...newProd, modelNumber: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Power Rating (e.g. 1.5 HP)"
                  value={newProd.powerRating}
                  onChange={(e) => setNewProd({ ...newProd, powerRating: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Image URL or upload"
                  required
                  value={newProd.imageUrl}
                  onChange={(e) => setNewProd({ ...newProd, imageUrl: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-royal/40 bg-ice px-3 py-2 text-xs font-bold text-royal hover:bg-blue-100">
                  <Upload className="h-4 w-4" /> Upload Image
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleImageUpload(f, (url) => setNewProd({ ...newProd, imageUrl: url }));
                    }}
                  />
                </label>
              </div>
              <textarea
                placeholder="Product description"
                rows={2}
                value={newProd.summary}
                onChange={(e) => setNewProd({ ...newProd, summary: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-grad-royal-cyan px-5 py-2.5 text-xs font-bold text-white shadow"
              >
                Save Product
              </button>
            </form>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold text-sm text-navy">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.category_name} • {p.power_rating}</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await api.adminDeleteProduct(p.id);
                      await loadAll();
                      await refreshData();
                      flash('Product deleted.');
                    }}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label="Delete product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === 'services' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.id} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <span className="rounded-full bg-ice px-2.5 py-0.5 text-[10px] font-bold text-royal">
                    {s.division}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-navy">{s.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{s.description}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await api.adminDeleteService(s.id);
                    await loadAll();
                    await refreshData();
                    flash('Service removed.');
                  }}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete service"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* GALLERY */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await api.adminCreateGallery({
                  ...newGal,
                  altText: newGal.altText || newGal.title,
                });
                setNewGal({
                  title: '',
                  category: 'Borewell Drilling',
                  description: '',
                  imageUrl: '',
                  altText: '',
                });
                await loadAll();
                await refreshData();
                flash('Gallery image added.');
              }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
            >
              <h2 className="font-display text-lg font-extrabold text-navy">Add Gallery Photo</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  required
                  placeholder="Title *"
                  value={newGal.title}
                  onChange={(e) => setNewGal({ ...newGal, title: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Category"
                  value={newGal.category}
                  onChange={(e) => setNewGal({ ...newGal, category: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <div className="flex gap-2">
                  <input
                    required
                    placeholder="Image URL"
                    value={newGal.imageUrl}
                    onChange={(e) => setNewGal({ ...newGal, imageUrl: e.target.value })}
                    className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center rounded-xl border border-dashed border-royal/40 bg-ice px-3 py-2 text-xs font-bold text-royal">
                    <Upload className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleImageUpload(f, (url) => setNewGal({ ...newGal, imageUrl: url }));
                      }}
                    />
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-grad-royal-cyan px-5 py-2.5 text-xs font-bold text-white"
              >
                Add to Gallery
              </button>
            </form>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {gallery.map((g) => (
                <div key={g.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <img src={g.image_url} alt={g.alt_text} className="h-36 w-full object-cover" />
                  <div className="flex items-center justify-between p-3">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-navy">{g.title}</div>
                      <div className="text-[10px] text-slate-500">{g.category}</div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await api.adminDeleteGallery(g.id);
                        await loadAll();
                        await refreshData();
                        flash('Gallery item deleted.');
                      }}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete gallery item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS: BUSINESS INFO & SOCIAL LINKS */}
        {tab === 'settings' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="font-display text-lg font-extrabold text-navy">
                Social Media Links
              </h2>
              <p className="text-xs text-slate-500">
                Add your official YouTube, Instagram, and Facebook URLs below to activate header and
                footer icons automatically.
              </p>
              {socialLinks.map((s) => (
                <div key={s.platform} className="space-y-1.5 rounded-xl border border-slate-200 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-navy">{s.display_name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        s.is_configured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {s.is_configured ? 'Configured' : 'Placeholder'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={s.url}
                      placeholder={`https://... official ${s.display_name} URL`}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSocialLinks((prev) =>
                          prev.map((x) => (x.platform === s.platform ? { ...x, url: val } : x))
                        );
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        await api.adminUpdateSocialLink(
                          s.platform,
                          s.url,
                          s.placeholder_note,
                          s.is_active
                        );
                        await loadAll();
                        await refreshData();
                        flash(`${s.display_name} link saved.`);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-royal px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h2 className="font-display text-lg font-extrabold text-navy">
                Business Information
              </h2>
              {businessInfo.map((b) => (
                <div key={b.info_key} className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">
                    {b.label} {b.is_placeholder && <span className="text-amber-600">(Placeholder)</span>}
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={b.info_value}
                      onChange={(e) => {
                        const val = e.target.value;
                        setBusinessInfo((prev) =>
                          prev.map((x) =>
                            x.info_key === b.info_key ? { ...x, info_value: val } : x
                          )
                        );
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        await api.adminUpdateBusinessInfo(b.info_key, b.info_value, false);
                        await loadAll();
                        await refreshData();
                        flash(`${b.label} updated.`);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
