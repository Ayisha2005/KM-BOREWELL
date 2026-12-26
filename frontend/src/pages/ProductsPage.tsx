import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Filter } from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const { products, categories } = useBusinessData();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const param = searchParams.get('category') || 'all';
    setActiveCategory(param);
  }, [searchParams]);

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch =
        activeCategory === 'all' ||
        p.category_slug.toLowerCase() === activeCategory.toLowerCase() ||
        p.category_name.toLowerCase() === activeCategory.toLowerCase();
      const textMatch =
        !q ||
        `${p.name} ${p.model_number} ${p.series} ${p.category_name} ${p.power_rating} ${p.application_summary} ${p.summary} ${p.specs
          .map((s) => `${s.specLabel} ${s.specValue}`)
          .join(' ')}`
          .toLowerCase()
          .includes(q);
      return catMatch && textMatch;
    });
  }, [products, activeCategory, query]);

  return (
    <div className="min-h-[75vh] bg-slate-50 dark:bg-[#050f1d]">
      {/* Header */}
      <section className="bg-grad-royal-cyan py-12 sm:py-16 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="max-w-4xl">
            <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              K.M Enterprises Catalogue
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
              C.R.I. Pumps, Pipes, Cables &amp; Solar Products
            </h1>
            <p className="mt-3 text-sm sm:text-base text-cyan-50/95">
              Browse all verified product spec sheets. Click any product for full technical details
              or enquire on WhatsApp for latest availability and dealer pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 -mt-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model, HP, category (e.g. GENIE, 1.5 HP, Solar)..."
                aria-label="Search products"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-300">
              <Filter className="h-4 w-4 text-royal dark:text-cyan-300" />
              <span>
                Showing <strong className="text-navy dark:text-white">{filtered.length}</strong> of{' '}
                {products.length} products
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => selectCategory('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeCategory === 'all'
                  ? 'bg-grad-navy-electric text-white shadow'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All Products ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.slug)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeCategory === cat.slug
                    ? 'bg-grad-navy-electric text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-12">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-xl font-bold text-navy dark:text-white">
              No matching products found
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Try another keyword or clear filters to browse all verified C.R.I. products.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                selectCategory('all');
              }}
              className="mt-5 rounded-full bg-royal px-6 py-2.5 text-sm font-bold text-white hover:bg-electric"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
